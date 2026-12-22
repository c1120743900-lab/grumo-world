/* The original playhouse owns the 22-scene book, its selection and return state. */
;(()=>{
 'use strict'
 const root=document.querySelector('#main')
 if(!root||window.grumoDoor24)return
 const ink=(name,box,path)=>'<svg aria-hidden="true" focusable="false" viewBox="0 0 '+box+'" class="'+name+'" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg>'
 const arrow=ink('d24Arrow','56 28','M3 17Q23 15 51 12M37 4L52 12 40 24M7 19L34 16')
 const hit=ink('d24Hit','69 65','M7 23L13 4M21 36L47 11M30 50L62 42M62 39L56 40')
 const scratch=ink('d24Scratch','185 20','M5 14Q68 2 177 10M23 8Q118 4 164 9M48 16Q102 10 125 12')
 const sound=ink('d24Sound','72 54','M8 34L11 16M20 39L25 5M33 46L38 12M48 34L51 18M61 30L63 23')
 const roll=target=>{target.focus({preventScroll:true});target.scrollIntoView({block:'start',behavior:'instant'})}
 const make=(tag,cls,html)=>{
  const node=document.createElement(tag)
  node.className=cls
  if(html)node.innerHTML=html
  if(tag==='button')node.type='button'
  return node
 }
 function present(host,deck){
  const head=make('a','d24Head')
  head.href='别打拍子.html'
  head.setAttribute('aria-label','玩《格鲁，别打拍子！》，上台敲一敲')
  head.innerHTML=`
   <div class="d24Copy">
    <div class="d24Byline">互动剧场${sound}九位居民同台</div>
    <h1 aria-label="格鲁，别打拍子！"><span><i>格</i><i>鲁</i>，</span><span><i>别</i><i>打</i><i>拍</i><i>子</i>！${scratch}</span></h1>
   </div>
   <span class="d24Art"><img src="./tap24.webp" width="1200" height="900" alt="格鲁和八位朋友的合奏" decoding="sync" fetchpriority="high">${hit}</span>
   <span class="d24Invite">
    <span class="d24How"><span>点谁，谁就出声。</span><span>划过大家，连成曲子。</span></span>
    <span class="d24Go">上台敲一敲${arrow}</span>
   </span>`
  host.prepend(head)
  const browse=make('button','d24Browse','往下翻，还有 25 场'+ink('d24Down','30 39','M16 3Q13 13 14 33M5 22L15 34 26 22'))
  browse.onclick=()=>roll(deck)
  const album=make('a','listen24','♪　听九张小唱片　↗')
  album.href='各响各的.html'
  const queue=make('div','two24')
  queue.append(album,browse)
  head.after(queue)
  const letters=[...head.querySelectorAll('h1 i')]
  const reduced=matchMedia('(prefers-reduced-motion:reduce)')
  let last=-1
  const note=i=>{
   if(last===i||reduced.matches)return
   last=i
   const letter=letters[i]
   if(!letter?.animate)return
   for(const a of letter.getAnimations())a.cancel()
   letter.animate([{translate:'0 0'},{translate:'0 -.115em',offset:.31},{translate:'0 .026em',offset:.72},{translate:'0 0'}],{easing:'ease-in-out',duration:335})
  }
  head.addEventListener('pointermove',ev=>{
   if(ev.pointerType!=='mouse')return
   const rect=head.getBoundingClientRect()
   note(Math.max(0,Math.min(5,Math.floor((ev.clientX-rect.left)*6/rect.width))))
  })
  head.addEventListener('pointerleave',()=>{last=-1})
  head.addEventListener('focus',()=>{if(head.matches(':focus-visible'))note(4)})
  return head
 }
 function trio(deck,tiles){
  const work=[
   ['还没落地','点一下，把泡泡吹回天上。'],
   ['河对面','朝水里的朋友挥挥手。'],
   ['把掌声放轻','按住星星，别吵醒鸭子。']
  ]
  deck.classList.add('d24Trio')
  const intro=make('div','d24Next','<h2>再陪格鲁玩一会儿。'+scratch+'</h2>')
  intro.append(deck.parentElement.querySelector('.ppDown'))
  const row=make('div','d24Row')
  for(const [i,tile] of tiles.entries()){
   const a=tile.querySelector('.pGame'),im=a.querySelector('img')
   const [title,action]=work[i]
   const cut=make('span','d24Print')
   cut.append(im)
   const word=make('span','d24Title','<strong>'+title+arrow+'</strong><span>'+action+'</span>')
   a.replaceChildren(cut,word)
   a.setAttribute('aria-label','玩《'+title+'》，'+action)
   tile.classList.remove('ppLead')
   tile.classList.add('d24Film')
   row.append(tile)
  }
  deck.replaceChildren(intro,row)
  deck.tabIndex=-1
  deck.setAttribute('role','region')
  deck.setAttribute('aria-label','格鲁和朋友的三场互动')
 }
 function catalogue(host,items,head){
  const q=s=>host.querySelector(s),list=q('.ppList'),shelf=q('.pyShelf'),filters=q('.ppFilter')
  const index=q('.ppIndex'),down=q('.ppDown'),up=q('.ppUp')
  down.innerHTML='还有 22 场'+arrow
  const tag=q('.ppIndex h2')
  tag.innerHTML='这回，想怎么玩？'+scratch
  const tip=make('p','d24Tip','点片名看玩法，点右边直接玩。')
  index.after(tip)
  list.setAttribute('aria-label','点标题看玩法，或选择右侧的玩字直接进入')
  const reset=make('button','d24Back','← 换一场')
  reset.onclick=()=>roll(index)
  q('.ppTabBar').prepend(reset)
  const caption=items.map(el=>el.querySelector('.eyebrow')?.textContent.trim()||'')
  const decorate=()=>{
   for(const row of list.querySelectorAll('.ppLine:not(.d24Line)')){
    const n=+row.dataset.scene
    if(!items[n-1])continue
    row.classList.add('d24Line')
    const btn=row.querySelector('button'),direct=row.querySelector('.ppDirect')
    const name=btn.querySelector('span')
    if(name&&caption[n-1]){
     const txt=make('small','',caption[n-1])
     name.append(txt)
    }
    if(direct)direct.insertAdjacentHTML('afterbegin','<b>玩</b>')
   }
  }
  decorate()
  new MutationObserver(decorate).observe(list,{childList:true})
  // Arrow keys are local to the control that already has focus.
  function step(box,children,key,vertical=false){
   const all=[...box.querySelectorAll(children)]
   const now=all.indexOf(document.activeElement)
   if(now<0)return null
   const pos={Home:0,End:all.length-1}
   pos[vertical?'ArrowUp':'ArrowLeft']=(now+all.length-1)%all.length
   pos[vertical?'ArrowDown':'ArrowRight']=(now+1)%all.length
   return all[pos[key]]||null
  }
  filters.addEventListener('keydown',ev=>{
   if(ev.metaKey||ev.altKey||ev.ctrlKey||ev.shiftKey)return
   const next=step(filters,'button',ev.key)
   if(!next)return
   ev.preventDefault();next.focus();next.click()
  })
  list.addEventListener('keydown',ev=>{
   if(ev.metaKey||ev.altKey||ev.ctrlKey||ev.shiftKey)return
   const next=step(list,ev.target.closest('a')?'a.ppDirect':'button',ev.key,true)
   if(next){ev.preventDefault();next.focus()}
  })
  shelf.addEventListener('keydown',ev=>{
   if(ev.key==='Escape'){
    const pick=list.querySelector('.ppChosen button')
    if(pick){ev.preventDefault();pick.focus();pick.scrollIntoView({block:'center'})}
   }
  })
  up.textContent='回到格鲁的乐队 ↑'
  up.onclick=()=>{head.focus({preventScroll:true});scrollTo({top:0,behavior:'instant'})}
  const duo=make('div','d24Return')
  const back=make('button','d24Back','回到泡泡那儿 ↑')
  back.onclick=()=>roll(q('.d24Trio'))
  up.replaceWith(duo);duo.append(back,up)
  // Preserve the original book bookmark on ordinary same-tab file links too.
  host.addEventListener('click',ev=>{
   const a=ev.target.closest('a')
   if(!a||a.target||a.hash||a.hasAttribute('download')||ev.defaultPrevented||ev.ctrlKey||ev.shiftKey||ev.metaKey||ev.altKey)return
   if(location.hash!=='#play')return
   const group=[...filters.children].findIndex(f=>f.getAttribute('aria-pressed')==='true')
   const open=+(list.querySelector('.ppChosen')?.dataset.scene||0)
   if(group>=0&&open)try{history.replaceState({...history.state,ppReturn:{group,open,y:scrollY}},'')}catch(_){}
  })
 }
 function mount(){
  if(root.dataset.page!=='play')return
  const host=root.querySelector('.pyHouse.pp21:not(.door24)')
  if(!host)return
  const deck=host.querySelector('.pChoices'),tiles=deck?[...deck.querySelectorAll('article')]:[],items=[...host.querySelectorAll('.pyShelf>article')]
  if(tiles.length!==3||items.length!==22||!tiles.every(tile=>tile.querySelector('.pGame img')))return
  if(!['.ppBook','.ppList','.ppTabBar','.ppIndex h2','.ppFilter','.ppDown','.ppUp'].every(s=>host.querySelector(s)))return
  host.classList.add('door24')
  const head=present(host,deck)
  trio(deck,tiles)
  catalogue(host,items,head)
  document.title='互动剧场 · 格鲁，别打拍子！'
 }
 window.grumoDoor24={mount}
 new MutationObserver(mount).observe(root,{childList:true})
 mount()
})()
