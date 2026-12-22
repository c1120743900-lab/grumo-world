/* A loose theatre ticket, passed from one neighbour to the next.
   Runs after the original reader so the catalogue, history and links stay intact. */
;(() => {
  'use strict'
  const host = document.querySelector('#main')
  const pad = n => String(n).padStart(2,'0')
  const noMotion = matchMedia('(prefers-reduced-motion: reduce)')
  const turn = n => parts[(n+parts.length)%parts.length]
  const image = id => asset('dusk/'+id)
  const quietScroll = el => el.scrollIntoView({block:'start',behavior:noMotion.matches?'instant':'smooth'})
  const marks = ['','打','五','雨','票','轻','手','气','嚓','回','下','左','开','高','亮','红','坐','掌','花','两','软','眨','间','领','半','信','眼','轻','调','眼','回','逗','船','坐','潮','钩']
  const svg = (view,body,cls='') => '<svg focusable="false" aria-hidden="true" class="'+cls+'" viewBox="0 0 '+view+'" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">'+body+'</svg>'
  const arrow = svg('74 29','<path d="M3 16Q25 11 67 14M50 4Q58 10 70 14L52 26M14 17L34 15M58 21L71 14"/>','rArrow')
  const ring = svg('94 38','<path d="M73 6C59 1 11 3 5 17S39 36 65 32Q94 29 89 15T52 4M8 26Q20 34 43 34"/>','rRing')
  const flip = svg('35 27','<path d="M7 17C-4 1 33 0 32 13Q31 23 10 21L17 15M10 21L19 25"/>','rFlip')
  const flare = svg('43 41','<path d="M6 22Q11 9 10 4M17 26L29 8M26 33L39 27"/>','rFlare')
  const signs = [
    flare,
    svg('57 39','<path d="M3 28Q15 25 22 32T41 30L52 25M6 14Q17 8 25 15T40 17L49 12"/>','rFlare'),
    svg('54 41','<path d="M51 10Q28 8 5 24L18 4M6 25L30 34M13 23L23 30"/>','rFlare'),
    svg('47 42','<path d="M2 31Q14 1 40 9Q35 37 2 31ZM18 13Q11 24 21 26Q33 24 31 10M7 15L4 9M19 7L18 2M31 6L32 2"/>','rFlare'),
    svg('47 42','<path d="M4 17Q18 8 25 23T40 30M10 9Q22 1 31 18T45 24"/>','rFlare'),
    svg('48 43','<path d="M7 33Q16 23 10 16T5 9M23 33Q20 18 29 11M31 34Q38 25 43 28"/><path d="M31 4l1-1M26 9l2-2"/>','rFlare')
  ]
  const ticket = svg('176 68','<path fill="currentColor" stroke="none" d="M1 5L176 2 175 23Q162 31 175 39L173 65 2 66 3 44Q15 35 1 26Z"/><path d="M141 7L142 60" stroke="#ffeac1" stroke-width="1.8" stroke-dasharray="2 5"/><path d="M6 10L137 6M28 62L126 60M146 6L167 5" opacity=".56" stroke="#f6af6b" stroke-width="1.1"/>','rTicket')
  const act = el => {
    el.classList.remove('solid','arrow')
    el.classList.add('rPass')
    el.insertAdjacentHTML('beforeend',arrow)
  }
  function dance(str,focus,symbol=flare){
    return Array.from(str,(ch,i)=>'<span style="--pos:'+i+'"'+(ch===focus?' class="rRed"':'')+'>'+ch+(ch===focus?symbol:'')+'</span>').join('')
  }
  function bindSwipe(surface,onTurn){
    let down=null,skip=false
    surface.addEventListener('pointerdown',e=>{
      skip=false
      if(!e.isPrimary||e.button!==0)return
      down=[e.clientX,e.clientY]
    })
    surface.addEventListener('pointercancel',()=>{down=null})
    surface.addEventListener('pointerup',e=>{
      if(!down||!e.isPrimary)return
      const dx=e.clientX-down[0],dy=e.clientY-down[1]
      down=null
      if(Math.abs(dx)>54&&Math.abs(dx)>Math.abs(dy)*1.6){skip=true;onTurn(dx<0?1:-1)}
    })
    surface.addEventListener('click',e=>{if(skip&&e.detail){e.preventDefault();e.stopImmediatePropagation();skip=false}},true)
    surface.addEventListener('dragstart',e=>e.preventDefault())
  }
  function cover(root) {
    const info=root.querySelector('.sub'),continueLink=info.querySelector('a'),pdf=info.querySelector('a[target]'),count=info.querySelector('small')
    const contents=root.querySelector('.contents'),intro=root.querySelector('.heading p')
    const heading=root.querySelector('.heading')
    const active=parts.findIndex(c=>c.id===Number(continueLink.hash.split('/')[1]))
    let n=readers.length?Math.max(0,active):parts.findIndex(c=>c.id===11)
    root.classList.add('rBook','rVolume')
    heading.outerHTML=`<div class="rOpening">
      <div class="rIntro"><div class="rKicker">格鲁莫世界　/　第一卷</div>
      <h1 aria-label="多出来的那张票"><button class="rHeadline" type="button" aria-label="多出来的那张票，换一张插画"><span>${dance('多出来的','')}</span><span>${dance('那张票','票')}</span></button></h1></div>
      <div class="rSelect"><div class="rOpenLinks"><a class="rStart" href="#read/1">从头读</a><button type="button" class="rIndex">目录${ring}</button></div></div>
      <div class="rLoose"><div class="rStack"></div><div class="rPick">
        <button type="button" class="rBack" aria-label="上一张插画">${arrow}</button>
        <a class="rLabel" aria-live="polite" aria-atomic="true"></a>
        <button type="button" class="rAhead" aria-label="下一张插画">${arrow}</button>
      </div></div></div>`
    const stack=root.querySelector('.rStack'),label=root.querySelector('.rLabel'),open=root.querySelector('.rOpenLinks')
    root.querySelector('.rSelect').prepend(intro)
    continueLink.className='rFirst'
    const resume=readers.length?continueLink.cloneNode(true):null
    if(resume)resume.className='rResume'
    continueLink.innerHTML=ticket+'<span>读这一篇</span><i aria-hidden="true">→</i>'
    open.prepend(continueLink)
    const show = offset=>{
      n=(n+offset+parts.length)%parts.length
      const c=turn(n)
      continueLink.href='#read/'+c.id
      continueLink.setAttribute('aria-label','读这一篇《'+c.title+'》')
      stack.innerHTML=[1,-1,0].map(i=>{
        const who=turn(n+i)
        const art='<img draggable="false" src="'+image(who.id)+'" alt="'+(i?'':'翻开《'+who.title+'》')+'">'
        return i?'<button type="button" tabindex="-1" class="rBehind" data-jump="'+i+'" aria-label="翻到《'+who.title+'》">'+art+'</button>':'<a href="#read/'+who.id+'" class="rInHand">'+art+'</a>'
      }).join('')
      label.href='#read/'+c.id
      label.innerHTML='<i>'+pad(n+1)+'</i>　'+c.name+'<b>《'+c.title+'》</b>'
      stack.dataset.step=offset<0?'back':'next'
    }
    show(0)
    stack.onclick=e=>{
      const side=e.target.closest('[data-jump]')
      if(side)show(+side.dataset.jump)
    }
    root.querySelector('.rBack').onclick=()=>show(-1)
    root.querySelector('.rAhead').onclick=root.querySelector('.rHeadline').onclick=()=>show(1)
    bindSwipe(stack,show)
    root.addEventListener('keydown',e=>{
      if(!e.target.closest('.rOpening')||e.ctrlKey||e.altKey||e.metaKey)return
      if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return
      e.preventDefault()
      const focus=e.target.closest('.rInHand')
      show(e.key==='ArrowRight'?1:-1)
      if(focus)stack.querySelector('.rInHand').focus({preventScroll:true})
    })
    info.className='rBookMarks'
    info.innerHTML='<h2 tabindex="-1">沿着纸片读</h2>'
    if(resume)info.append(resume)
    info.append(count,pdf)
    root.querySelector('.rIndex').onclick=()=>{info.querySelector('h2').focus({preventScroll:true});quietScroll(info)}
    const jumps=document.createElement('div')
    jumps.className='rJumps'
    info.after(jumps)
    Array.from(contents.children).forEach((section,j)=>{
      const title=section.querySelector('h3 a'),rows=Array.from(section.querySelectorAll('a.entry'))
      const first=Number(rows[0].hash.slice(6))
      title.classList.remove('arrow')
      title.innerHTML=title.textContent+arrow
      title.setAttribute('aria-label',districts[j][0]+'，打开地图')
      const jump=document.createElement('button')
      jump.textContent=districts[j][0];jump.type='button'
      jumps.append(jump)
      jump.onclick=()=>{title.focus({preventScroll:true});quietScroll(section)}
      const scene=document.createElement('a')
      scene.href=rows[0].hash;scene.className='rScene'
      scene.innerHTML='<img loading="lazy" alt="读《'+get(first).title+'》" src="'+image(first)+'">'
      section.prepend(scene)
      scene.insertAdjacentHTML('afterend','<button type="button" class="rToIndex">回目录 ↑</button>')
      section.querySelector('button').onclick=root.querySelector('.rIndex').onclick
      for(const row of rows){
        const id=Number(row.hash.slice(6))
        const preview=()=>{
          scene.href=row.hash
          const art=scene.firstElementChild
          art.alt='读《'+get(id).title+'》'
          art.src=image(id)
        }
        row.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')preview()})
        row.addEventListener('focus',preview)
      }
    })
  }
  function chapter(root,c){
    root.classList.add('rBook','rChapter')
    const i=idx(c),direction=root.querySelector('.spread'),h=root.querySelector('h1'),art=root.querySelector('.piece')
    root.dataset.place=districts.findIndex(d=>d[0]===c.place)
    root.dataset.len=c.title.length
    root.style.setProperty('--letters',c.title.length)
    root.style.setProperty('--slant',(i%3===2?1.25:-1.05)+'deg')
    const caption=art.querySelector('.caption'),name=caption.querySelector('a'),portrait=art.querySelector('.readerface')
    if(portrait){name.prepend(portrait);caption.querySelector('small').remove()}
    else art.querySelector('img').remove()
    const lamp=NightLetters[c.id-1]
    art.insertAdjacentHTML('afterbegin',`<div class="rSheet">
      <button type="button" class="rPage" aria-pressed="false" aria-label="翻看格鲁的夜访手记"><img draggable="false" alt="《${c.title}》插画" src="${illust[c.id]?asset(illust[c.id]):image(c.id)}"></button>
      <div class="rNote" hidden><small>格鲁的夜访簿　 /　${c.place}</small><p>${lamp.lines.join('<br>')}</p><a href="#lamp/${c.id}">去看夜访卡${arrow}</a></div>
    </div>`)
    const sheet=art.querySelector('.rSheet'),page=art.querySelector('.rPage'),note=art.querySelector('.rNote')
    caption.insertAdjacentHTML('beforeend','<button class="rTurn" type="button">'+flip+'<span>翻看格鲁的手记</span></button>')
    const turnBtn=caption.querySelector('.rTurn')
    const flipPage=()=>{
      const back=note.hidden
      note.hidden=!back
      page.setAttribute('aria-pressed',String(back))
      page.setAttribute('aria-label',back?'翻回插画':'翻看格鲁的夜访手记')
      h.querySelector('button').setAttribute('aria-label',c.title+(back?'，翻回插画':'，翻看格鲁的夜访手记'))
      turnBtn.querySelector('span').textContent=back?'翻回插画':'翻看格鲁的手记'
      sheet.classList.toggle('rInkBack',back)
      if(!noMotion.matches)sheet.animate([{transform:'perspective(1300px) rotateY('+(back?14:-14)+'deg) scale(.98)'},{transform:'perspective(1300px) rotateY(0deg)'}],{duration:340,easing:'ease-out'})
    }
    page.onclick=turnBtn.onclick=flipPage
    const sign=c.id===11?2:[26,29,21,2].includes(c.id)?3:[30,28,17].includes(c.id)?4:[3,12,19].includes(c.id)?5:[10,32,35,34].includes(c.id)?1:0
    h.dataset.sign=sign
    h.innerHTML='<button class="rSpelling" type="button" aria-label="'+c.title+'，翻看格鲁的手记">'+dance(c.title,marks[c.id],signs[sign])+'</button>'
    h.querySelector('button').onclick=flipPage
    bindSwipe(sheet,offset=>{location.hash='read/'+turn(i+offset).id})
    root.addEventListener('keydown',e=>{
      if(!e.target.closest('button')||e.ctrlKey||e.metaKey||e.altKey)return
      if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
        e.preventDefault()
        location.hash='read/'+turn(i+(e.key==='ArrowRight'?1:-1)).id
      }
    })
    const next=root.querySelector('article .actions a:first-child')
    act(next)
    const titleLink=root.querySelector('.sub a')
    titleLink.classList.add('rBookBack')
    titleLink.insertAdjacentHTML('afterbegin',arrow)
    const top=root.querySelector('.sub')
    top.querySelector('small').innerHTML='<span>'+c.place+'</span> '+pad(i+1)+' / 35'
    top.insertAdjacentHTML('beforeend',`<div class="rEdges">
      <a class="rBack" aria-label="上一篇，${turn(i-1).title}" href="#read/${turn(i-1).id}">${arrow}</a>
      <a class="rAhead" aria-label="下一篇，${turn(i+1).title}" href="#read/${turn(i+1).id}">${arrow}</a></div>`)
    root.querySelector('.tail').classList.add('rTail')
    direction.classList.add('rSpread')
  }
  function mount(){
    if(host.dataset.page!=='read')return
    const root=host.firstElementChild
    if(!root||root.classList.contains('rBook'))return
    if(root.matches('.reading'))chapter(root,get(location.hash.split('/')[1])||get(1))
    else if(root.querySelector('.contents'))cover(root)
  }
  new MutationObserver(mount).observe(host,{childList:true})
  mount()
})()
