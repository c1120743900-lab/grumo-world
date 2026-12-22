/* 格鲁莫 · 互动剧场。先保留原目录及其离线链接，等四幅现场插画就绪后再布置纸页。 */
;(()=>{
  'use strict'
  const root=document.getElementById('main')
  if(!root||window.grumoPlay21)return
  const el=(tag,cls,content)=>{
    const x=document.createElement(tag)
    if(cls)x.className=cls
    if(content)x.innerHTML=content
    return x
  }
  const pencil=(d,box,cls='')=>'<svg class="ppInk '+cls+'" viewBox="0 0 '+box+'" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" focusable="false" aria-hidden="true"><path d="'+d+'"/></svg>'
  const arrow=pencil('M3 10Q17 9 37 11M27 3L38 11 27 19','41 22','ppArrow')
  const scribble=pencil('M3 17Q50 4 146 7Q85 2 11 13 M19 18Q81 8 151 11','157 22','ppScratch')
  const loop=pencil('M2 57C70 89 150 24 116 13C88 6 90 84 219 23M202 20L221 21 214 37','226 80','ppLoop')
  const sparks=pencil('M5 34L14 3 M23 41L48 15 M31 58L60 49','64 63','ppSpark')
  const peg='<svg aria-hidden="true" class="ppPin" viewBox="0 0 36 68"><path d="M3 4L13 2 16 22 21 3 31 4 28 59 23 63 9 61Z" fill="#e5a248" stroke="#533820" stroke-width="2"/><path d="M10 7L13 43M22 26L20 55" fill="none" stroke="#fbd289" stroke-width="4"/><path d="M7 22L28 21M8 26L27 25M8 54L14 43" stroke="#694729" stroke-width="2.7"/><circle cx="18" cy="24" r="4" fill="#29384c"/></svg>'
  const small=n=>String(n).padStart(2,'0')
  const groups=[
    ['两个人',[2,1,3,6,10]],
    ['画一笔',[4,12,5,8,17,13]],
    ['听一听',[20,11,15,14,16]],
    ['去串门',[19,18,9,7,21,22]]
  ]
  const state={group:0,open:2}
  const take=(dest,src)=>{for(const k of ['href','target','rel'])if(src.hasAttribute(k))dest.setAttribute(k,src.getAttribute(k));return dest}
  const turn=(target)=>{
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'start',behavior:'instant'})
  }
  function lead(tiles,host){
    const deck=host.querySelector('.pChoices')
    const h=host.querySelector('.heading')
    const H=el('div','ppByline','<span>互动剧场</span><i></i><span>还没落地</span>')
    const art=el('span','ppPicture')
    const big=tiles[0].querySelector('.pGame'),poster=big.querySelector('img')
    const cut=el('span','ppCut')
    cut.append(poster)
    const air=el('span','ppAir',pencil('M6 41Q43 29 65 34T116 24M35 54Q74 46 93 48M19 29Q32 24 44 24','120 62','ppGust')+pencil('M14 31L3 24M33 18L29 3M61 16L70 5M82 36L97 30M76 78L88 92M20 82L10 92','100 100','ppGlimmer'))
    cut.append(air)
    art.append(cut)
    art.insertAdjacentHTML('beforeend',sparks+loop+pencil('M2 34Q51 10 98 18C143 23 167 16 162 6C160 1 144 11 154 20M31 38C55 30 72 31 91 33M45 44Q56 41 67 42','170 48','ppWind'))
    const intro=el('div','ppWords')
    intro.append(H)
    intro.insertAdjacentHTML('beforeend','<h1>借我<br>一阵<em>风</em>！</h1><span class="ppSub">趁泡泡还没落地，<br>点一下，托住它。</span><span class="ppGo">我来吹风'+arrow+'</span>')
    big.setAttribute('aria-label','玩《还没落地》，点一下，把泡泡吹回天上去')
    big.replaceChildren(intro,art)
    tiles[0].classList.add('ppLead')
    const line=el('div','ppRope',pencil('M3 4Q191 85 392 4M8 8Q184 86 388 8','395 49'))
    const side=el('div','ppSide')
    side.append(line)
    for(let i=1;i<3;i++){
      const a=tiles[i].querySelector('.pGame'), pic=a.querySelector('img')
      const grip=el('span','ppSlip',peg+(i===2?'<i class="ppTape" aria-hidden="true"></i>':''))
      grip.append(pic)
      const label=i===1?'河对面':'把掌声放轻'
      const verb=i===1?'朝水里挥挥手':'按住星星，别吵醒鸭子'
      const story=el('span','ppMini','<strong>'+label+arrow+'</strong><span>'+verb+'</span>')
      a.replaceChildren(grip,story)
      a.setAttribute('aria-label','玩《'+label+'》，'+verb)
      side.append(tiles[i])
    }
    deck.append(side)
    h.remove()
  }
  function catalogue(host,items){
    const shelf=host.querySelector('.pyShelf'),last=shelf.querySelector('.pyLast')
    const heading=el('div','ppIndex','<h2>还想玩什么？'+scribble+'</h2>')
    const filters=el('div','ppFilter'),book=el('div','ppBook')
    const page=el('div','ppList')
    const up=el('button','ppUp','回到泡泡那儿 ↑')
    const down=el('button','ppDown','<i>↓</i> 还有 '+items.length+' 场，往下翻')
    for(const item of items){
      const hint=item.querySelector('.pySheet .eyebrow')
      if(hint)hint.textContent=hint.textContent.replace(/^\s*\d+\s*\/\s*/,'')
    }
    heading.tabIndex=-1
    filters.setAttribute('role','group')
    filters.setAttribute('aria-label','按玩法选故事')
    page.setAttribute('aria-label','互动目录')
    page.setAttribute('role','list')
    heading.append(filters)
    host.querySelector('.pOthers').replaceWith(down,heading,book)
    const first=host.querySelector('.pChoices')
    first.tabIndex=-1
    down.onclick=()=>turn(heading)
    up.onclick=()=>{first.focus({preventScroll:true});scrollTo({top:0,behavior:'instant'})}
    book.append(page,shelf)
    host.append(last,up)
    shelf.tabIndex=-1
    shelf.setAttribute('role','region')
    const bar=el('div','ppTabBar')
    const btn=(title,label,fn)=>{
      const b=el('button','',title)
      b.setAttribute('aria-label',label)
      b.onclick=fn
      return b
    }
    const memo=el('span','ppPageNo')
    memo.setAttribute('aria-live','polite')
    const step=d=>{
      const ids=groups[state.group][1]
      show(ids[(ids.indexOf(state.open)+d+ids.length)%ids.length])
    }
    bar.append(btn('←','上一幕',()=>step(-1)),memo,btn('→','下一幕',()=>step(1)))
    shelf.append(bar)
    const sceneName=idx=>items[idx-1].querySelector('h2').textContent.trim()
    const show=idx=>{
      state.open=idx
      for(const [i,item] of items.entries())item.hidden=i+1!==idx
      for(const row of page.children){
        const on=+row.dataset.scene===idx
        row.classList.toggle('ppChosen',on)
        row.querySelector('button').setAttribute('aria-pressed',String(on))
      }
      shelf.setAttribute('aria-label',sceneName(idx)+'的玩法')
      const ids=groups[state.group][1]
      memo.textContent=small(ids.indexOf(idx)+1)+'  /  '+small(ids.length)
    }
    function group(g,initial=false){
      state.group=g
      ;[...filters.children].forEach((f,i)=>f.setAttribute('aria-pressed',String(i===g)))
      const ids=groups[g][1]
      page.replaceChildren(...ids.map((n,i)=>{
        const item=items[n-1],name=sceneName(n)
        const row=el('div','ppLine')
        row.dataset.scene=n
        row.setAttribute('role','listitem')
        const select=btn('<i>'+small(i+1)+'</i><span>'+name+'</span>', '查看《'+name+'》的玩法',()=>{
          show(n)
          if(matchMedia('(max-width:780px)').matches)turn(shelf)
        })
        const go=take(el('a','ppDirect',arrow),item.querySelector('.pyScene'))
        go.setAttribute('aria-label','直接玩《'+name+'》')
        go.title='直接玩《'+name+'》'
        row.append(select,go)
        return row
      }))
      show(initial&&ids.includes(state.open)?state.open:ids[0])
    }
    for(const [i,[label]] of groups.entries()){
      const pick=btn(label+scribble,label,()=>group(i))
      filters.append(pick)
    }
    group(state.group,true)
    host.addEventListener('click',e=>{
      const a=e.target.closest('a')
      if(!a||a.target||!a.hash||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return
      const n=Number(a.closest('[data-scene]')?.dataset.scene)||state.open
      if(location.hash==='#play'){
        try{
          history.replaceState({...history.state,ppReturn:{group:state.group,open:n,y:scrollY}},'')
        }catch{}
      }
    })
  }
  function mount(){
    if(root.dataset.page!=='play')return
    const host=root.querySelector('.pyHouse:not(.pp21)')
    if(!host)return
    const tiles=[...host.querySelectorAll('.pChoices>article')]
    const items=[...host.querySelectorAll('.pyShelf>article')]
    if(tiles.length!==3||items.length!==22||!host.querySelector('.pyLast')||!host.querySelector('.pOthers'))return
    if(!items.every(i=>i.querySelector('h2')&&i.querySelector('.pyScene'))||!tiles.every(i=>i.querySelector('.pGame img')))return
    const back=history.state?.ppReturn
    const returning=Number.isInteger(back?.group)&&groups[back.group]?.[1].includes(back.open)&&Number.isFinite(back.y)
    if(returning){state.group=back.group;state.open=back.open}
    lead(tiles,host)
    catalogue(host,items)
    host.classList.add('pp21')
    document.title='互动剧场 · 格鲁莫世界'
    if(returning)requestAnimationFrame(()=>{
      if(host.isConnected&&location.hash==='#play')scrollTo({top:back.y,behavior:'instant'})
    })
  }
  window.grumoPlay21={mount}
  new MutationObserver(mount).observe(root,{childList:true})
  mount()
})()
