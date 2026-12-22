/* The collaboration spread attaches to the existing #business node only. */
;(function collaborationSpread(){
  'use strict'
  const main=document.getElementById('main')
  if(!main||window.grumoBusiness24)return
  const site='../../18/格鲁莫世界/',asset=site+'assets/'
  const node=(tag,cl,body='')=>{
    const el=document.createElement(tag)
    if(cl)el.className=cl
    if(body)el.innerHTML=body
    return el
  }
  const n2=i=>String(i).padStart(2,'0')
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  const rule='<svg class="bzRule" aria-hidden="true" viewBox="0 0 287 22"><path d="M3 19 Q81 4 276 4 Q131 1 21 21 M80 19 Q163 7 283 12 M248 16 L267 16"/></svg>'
  let inkReady=null
  function originalDrawing(){
    if(typeof window.drawGeruo==='function')return Promise.resolve(window.drawGeruo)
    if(inkReady)return inkReady
    inkReady=new Promise((resolve,reject)=>{
      const present=document.querySelector('script[src$="/geruo.js"]')
      const script=present||document.createElement('script')
      script.addEventListener('load',()=>window.drawGeruo?resolve(window.drawGeruo):reject(),{once:true})
      script.addEventListener('error',reject,{once:true})
      if(!present){script.src=site+'geruo.js';document.head.append(script)}
    })
    return inkReady
  }
  function picture(root,state){
    const art=root.querySelector('.bzArt')
    const label=root.querySelector('.bzLabel')
    const line=root.querySelector('.bzCall')
    const assist=root.querySelector('.bzTouch')
    const act=root.querySelector('.bzAct')
    const stage=root.querySelector('canvas')
    const hint=root.querySelector('.bzHint')
    const words=[
      ['这幅画，','歪了。','格鲁想帮金吉把画扶正。','帮他扶正','扶一下'],
      ['画正了，','鱼搁浅了。','水摊得太浅，金吉游不动了。','让画歪一点','往回推'],
      ['歪一点，','正好。','水又聚在一角。金吉能游了。','再扶一次','再试试']
    ]
    let ctx=null,end=false,view=true,busy=false,frame=0,down=null,moved=false
    let next=state.phase===1?0:1,angle=next,origin=next,start=0,epoch=performance.now(),last=-200
    function about(step){
      const [a,b,c,d,e]=words[step]
      state.phase=step
      label.innerHTML='<span>'+a+'</span><strong>'+b+rule+'</strong>'
      hint.textContent=c
      assist.textContent=e
      line.textContent=d
      act.setAttribute('aria-label',d)
      art.setAttribute('aria-label',d+'，看看画里的金吉')
      root.dataset.phase=String(step)
    }
    function flip(goal){
      if(!ctx){
        location.hash='frame'
        return
      }
      origin=angle
      next=goal
      start=performance.now()
      busy=true
      sync()
    }
    function finish(){
      angle=next;busy=false;epoch=performance.now()
      about(next?2:1)
    }
    function draw(t){
      if(end||!root.isConnected||!ctx)return
      if(busy){
        let u=Math.max(0,Math.min(1,(t-start)/625))
        angle=origin+(next-origin)*u*u*(3-2*u)
        if(u>=1)finish()
      }
      const time=motion.matches?0:Math.max(0,t-epoch)/1000
      ctx(stage,time,angle)
      root.classList.add('bzReady')
    }
    function paint(t){
      if(end||!view||document.hidden)return
      if(t-last>(busy||moved?38:85)){last=t;draw(t)}
      if(!motion.matches)frame=requestAnimationFrame(paint)
    }
    function sync(){
      cancelAnimationFrame(frame)
      if(end||!ctx)return
      if(motion.matches){
        if(busy)finish()
        draw(performance.now())
        return
      }
      if(view&&!document.hidden)frame=requestAnimationFrame(paint)
    }
    about(state.phase||0)
    act.onclick=()=>flip(1-next)
    art.onclick=e=>{
      if(e.detail>0&&moved){moved=false;return}
      flip(1-next)
    }
    art.onkeydown=e=>{
      if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
        e.preventDefault()
        flip(e.key==='ArrowRight'?0:1)
      }
    }
    art.onpointerdown=e=>{
      if(!ctx||e.button!==0||!e.isPrimary)return
      moved=false
      const area=art.getBoundingClientRect()
      down={x:e.clientX,y:e.clientY,base:angle,who:e.pointerId,side:e.clientX>area.left+area.width*.665?1:-1}
      art.setPointerCapture(e.pointerId)
    }
    art.onpointermove=e=>{
      if(!down||e.pointerId!==down.who)return
      const x=e.clientX-down.x,y=e.clientY-down.y
      const delta=Math.abs(y)>Math.abs(x)&&e.pointerType==='mouse'?y*down.side:x
      if(!moved&&Math.abs(delta)<=10)return
      moved=true;busy=false
      angle=Math.min(1,Math.max(0,down.base-delta/(art.clientWidth*.42)))
      if(motion.matches)draw(performance.now())
    }
    const release=e=>{
      if(!down||e.pointerId!==down.who)return
      if(moved){
        const goal=Math.abs(angle-down.base)>.19?(angle<down.base?0:1):Number(angle>.5)
        flip(goal)
      }
      down=null
    }
    art.onpointerup=release
    art.onpointercancel=e=>{
      if(down&&down.who===e.pointerId){down=null;if(moved)flip(next);moved=false}
    }
    const io='IntersectionObserver' in window?new IntersectionObserver(([s])=>{view=s.isIntersecting;sync()}):null
    if(io)io.observe(art)
    document.addEventListener('visibilitychange',sync)
    motion.addEventListener('change',sync)
    originalDrawing().then(drawGeruo=>{
      if(end||!root.isConnected)return
      ctx=drawGeruo
      draw(performance.now());sync()
    }).catch(()=>{
      if(end)return
      root.classList.add('bzFallback')
      line.textContent='去扶画'
      assist.textContent='去扶画'
    })
    return ()=>{
      end=true
      cancelAnimationFrame(frame)
      if(io)io.disconnect()
      document.removeEventListener('visibilitychange',sync)
      motion.removeEventListener('change',sync)
    }
  }

  function focusPage(section,heading){
    const h=heading||section.querySelector('h2,summary')||section
    h.tabIndex=-1
    h.focus({preventScroll:true})
    section.scrollIntoView({block:'start',behavior:'instant'})
  }
  function build(pitch){
    const source=Array.from(pitch.children)
    const [first,links,toc]=source
    const scenes=source.slice(3,14)
    const [downloads,experience,media,season,check,partnership,closing]=source.slice(14)
    if(!toc?.classList.contains('quickpitch')||!closing?.classList.contains('finish')||!partnership?.querySelector('.calc'))return ()=>{}
    const buttons=[...toc.querySelectorAll('button')]
    const snap=history.state?.biz24 || {}
    const state={phase:[0,1,2].includes(snap.phase)?snap.phase:0,scene:snap.scene||0}
    const intro=node('div','bzIntro',`
      <div class="bzVoice">
        <div class="bzOver"><i>GRUMO</i>　/　合作试映</div>
        <h1 class="bzLabel"></h1>
        <p class="bzPair"><a href="#person/11">格鲁 <i>Geruo</i></a>　和　<a href="#person/35">金吉 <i>Gingie</i></a></p>
        <p class="bzHint" role="status" aria-live="polite"></p>
      </div>
      <div class="bzActions">
        <button type="button" class="bzAct"><span class="bzCall"></span><span aria-hidden="true"> ↗</span></button>
        <a class="bzWatch gMovie" aria-label="看动画《歪一点，正好》，20 秒" href="#watch/geruo"><b aria-hidden="true">▶</b> 看动画 <i>20 秒</i></a>
      </div>
      <button class="bzArt" type="button">
        <span class="bzPaper"><img alt="" src="${asset}geruo.webp"><canvas aria-hidden="true" width="810" height="1440"></canvas></span>
        <span class="bzArrow" aria-hidden="true"><svg viewBox="0 0 143 89"><path d="M138 10Q101 93 10 68L33 58M10 68L26 86M105 51Q133 28 138 5"/></svg><span class="bzTouch"></span></span>
      </button>`)
    const shortcuts=node('div','bzShort')
    const budget=node('button','bzJump','合作与预算　↓')
    const program=node('button','bzJump','<span>看</span>试映<span>方案</span>　↓')
    const pdf=links.querySelector('a[href$="intro.pdf"]')
    const reader=pdf.cloneNode(true)
    reader.className='bzPDF'
    reader.innerHTML='16 页<span>合作</span>读本 <span aria-hidden="true">↗</span>'
    shortcuts.append(program,budget,reader)
    intro.append(shortcuts)
    const universe=node('section','bzMap')
    const mini=node('div','bzBand')
    const stats=[['cinema',media.querySelector('a[href="#cinema"] strong').textContent.split('段')[0].trim(),'段影像'],['cast','35','位居民'],['read','35','篇连载'],['atlas','6','个地方']]
    const portraits=[[11,17,18,19],[1,2,3,4],[5,6,7,8],[35,12,21,29]]
    for(const [j,[href,num,kind]] of stats.entries()){
      const a=node('a','bzNumber','<em>'+num+'</em><span>'+kind+'</span> <small aria-hidden="true">↗</small>')
      if(typeof personImage==='function'){
        const group=node('span','bzGroup',portraits[j].map(i=>personImage(i)).join(''))
        group.setAttribute('aria-hidden','true')
        a.append(group)
      }
      a.href='#'+href
      mini.append(a)
    }
    const header=first.querySelector('h1')
    const title=node('h2','',header.innerHTML)
    header.replaceWith(title)
    const broad=node('div','bzBroad')
    broad.append(first,links)
    universe.append(mini,broad)
    const book=node('section','bzBook')
    const top=node('div','bzBookTop','<div><div class="bzOver">合作选场　 /　现场与纸上</div><h2>一起放一场。</h2></div>')
    const pager=node('div','bzPager','<button type="button" aria-label="上一场">←</button><span aria-live="polite"></span><button type="button" aria-label="下一场">→</button>')
    top.append(pager)
    const nav=node('div','bzSpool')
    const detail=node('div','bzPage')
    const notes=['','','','角色接力','','','','','','纸片剧场','双人接力']
    const posters=['rub','pass','rift','map','wheel','kite','beam','road','oneEye','echoTop','rain']
    const keys=[]
    for(const [i,el] of scenes.entries()){
      const extraClass='bzScene'+i
      el.classList.add('bzScene',extraClass)
      const old=buttons.find(b=>el.matches(b.dataset.pitchgo))
      const b=old||node('button','',notes[i])
      b.type='button';b.classList.add('bzStation')
      el.id='bzStop'+i
      b.setAttribute('aria-controls',el.id)
      const tag=b.textContent
      b.innerHTML='<img alt="" src="'+asset+posters[i]+'.webp"><span>'+tag+'</span>'
      keys.push(b)
      b.onclick=()=>select(i,false)
      nav.append(b);detail.append(el)
    }
    const more=node('div','bzBack','<button type="button">←　上一场</button><button type="button"></button>')
    const center=()=>{
      const count=Math.max(1,Math.round(nav.clientWidth/keys[0].offsetWidth))
      nav.scrollLeft=nav.clientWidth/count*Math.max(0,state.scene-Math.floor(count/2))
    }
    const select=(i,walk)=>{
      const n=(i+keys.length)%keys.length
      state.scene=n
      keys.forEach((b,k)=>{
        scenes[k].hidden=k!==n
        b.setAttribute('aria-pressed',String(n===k))
      })
      pager.querySelector('span').innerHTML='<i>'+n2(n+1)+'</i> / '+keys.length
      more.lastElementChild.textContent='下一场　'+keys[(n+1)%keys.length].textContent+' →'
      center()
      if(walk)focusPage(book,top.querySelector('h2'))
    }
    pager.firstElementChild.onclick=()=>select(state.scene-1,false)
    pager.lastElementChild.onclick=()=>select(state.scene+1,false)
    more.firstElementChild.onclick=()=>select(state.scene-1,true)
    more.lastElementChild.onclick=()=>select(state.scene+1,true)
    nav.onkeydown=e=>{
      const stop=e.target.closest('button')
      if(!stop)return
      if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return
      e.preventDefault()
      const k=keys.indexOf(stop)
      select(e.key==='Home'?0:e.key==='End'?keys.length-1:k+(e.key==='ArrowLeft'?-1:1),false)
      keys[state.scene].focus({preventScroll:true})
    }
    toc.replaceChildren(nav)
    toc.setAttribute('aria-label','选择一场试映')
    book.append(top,toc,detail,more)
    const finance=node('div','bzInvest')
    const jump=node('div','bzConsult')
    const collection=node('div','bzArchive')
    const folders=[]
    function fold(section,key,summary){
      const index=folders.length
      const shell=node('details','bzFold',`<summary><span>${key}</span><b>${summary}</b></summary>`)
      if(snap.opens?.includes(index))shell.open=true
      folders.push(shell)
      shell.append(section)
      collection.append(shell)
      return shell
    }
    const test=fold(check,'首场试映','怎样记录观众的选择？')
    const cycle=fold(experience,'观众体验','从短片走进下一篇故事')
    fold(season,'拟议首季','八周排期与推广样张')
    fold(media,'媒介与场景','从一位角色到一次展览')
    fold(downloads,'纸戏与印本','带走一份离线样张')
    for(const b of buttons.filter(b=>!keys.includes(b))){
      const target=b.dataset.pitchgo==='.experience'?cycle:b.dataset.pitchgo==='.testscreen'?test:partnership
      b.onclick=()=>{
        if(target!==partnership)target.open=true
        focusPage(target)
      }
      jump.append(b)
    }
    const guide=node('div','bzAsk')
    guide.append(closing,jump)
    finance.append(partnership,collection)
    const calc=partnership.querySelector('.calc')
    if(snap.calc)calc.open=true
    const back=node('div','bzReturn','<button type="button">回到格鲁身边　↑</button><a href="../成果总览.html">全部作品　↗</a>')
    back.querySelector('button').onclick=()=>focusPage(intro,intro.querySelector('h1'))
    program.onclick=()=>focusPage(book)
    budget.onclick=()=>focusPage(partnership)
    pitch.classList.add('bz24')
    pitch.replaceChildren(intro,universe,guide,book,finance,back)
    select(state.scene,false)
    const resize=typeof ResizeObserver==='function'?new ResizeObserver(center):null
    if(resize)resize.observe(nav)
    document.title='格鲁莫世界 · 格鲁的合作试映'
    const leave=picture(intro,state)
    const store=()=>{
      const next={...state,y:scrollY,opens:folders.flatMap((s,i)=>s.open?[i]:[]),calc:calc.open}
      try{history.replaceState({...history.state,biz24:next},'')}catch{}
    }
    pitch.addEventListener('click',e=>{
      const a=e.target.closest('a')
      if(a&&!a.target&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey)store()
    })
    if(snap.y>0)requestAnimationFrame(()=>{
      if(pitch.isConnected)window.scrollTo({top:snap.y,behavior:'instant'})
    })
    return ()=>{if(resize)resize.disconnect();leave()}
  }
  let current=null,release=()=>{}
  function update(){
    const pitch=main.dataset.page==='business'?main.querySelector(':scope > .pitch'):null
    if(current===pitch)return
    release();release=()=>{}
    current=pitch
    if(current)release=build(current)
  }
  window.grumoBusiness24={update}
  new MutationObserver(update).observe(main,{childList:true})
  update()
})()
