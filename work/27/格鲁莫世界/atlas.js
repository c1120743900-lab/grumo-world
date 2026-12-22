/* 格鲁莫六地旅行。原画留在纸上，票根沿画里的红虚线走。 */
;(()=>{
  'use strict'
  const main=document.getElementById('main')
  if(!main||window.grumoAtlas22)return
  const reduce=matchMedia('(prefers-reduced-motion: reduce)')
  const make=(tag,cls,html='')=>{
    const n=document.createElement(tag)
    if(cls)n.className=cls
    if(html)n.innerHTML=html
    return n
  }
  const link=(href,label,cls)=>{
    const a=make('a',cls,label)
    a.setAttribute('href',href)
    return a
  }
  const num=n=>String(n).padStart(2,'0')
  const ink=(d,box,cls='')=>'<svg class="amInk '+cls+'" viewBox="0 0 '+box+'" stroke="currentColor" stroke-width="2.6" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="'+d+'"/></svg>'
  const arrow=ink('M3 12Q26 9 49 13M37 3L51 13 36 22','55 25','amArrow')
  const underline=ink('M4 16Q80 3 169 8L147 7Q49 4 3 18M15 19Q81 10 142 12','175 22','amUnder')
  const marker=ink('M3 10Q6 4 14 3M15 14Q25 14 30 12M5 20L15 27','33 30','amBurst')
  const stampPaths=[
    'M27 40L33 39 42 65 64 61 64 65 44 70 39 68Z M31 43L30 30 52 27 55 42 34 47M42 69L39 81M60 67L64 79 M65 28L63 36M74 33L69 40M79 43L72 46',
    'M23 49L64 36 74 61 33 76Z M26 50L54 58 64 37M45 56L33 73M61 49L73 60M28 37L44 31M21 31L35 26M19 42L26 39',
    'M44 48L25 78 30 80 37 72 46 76 49 71 43 66 48 60 54 64 58 58 51 54 54 49C78 56 88 23 64 23C45 20 37 35 44 48Z M58 29C47 33 49 45 60 44C74 43 71 25 58 29 M22 45L30 47 M24 33L34 39',
    'M17 69L40 31 50 44 63 23 83 67Z M31 55Q41 44 52 55Q43 65 31 55 M41 52L42 57 M56 47Q65 35 74 45Q63 54 56 47 M65 43L65 47 M23 27L31 27 M27 21L27 32',
    'M19 55L78 51 61 68 37 68Z M49 51L50 22 69 45 50 44 M22 77Q27 71 33 76T46 75 60 75 77 74 M23 42L34 43 M26 34L39 36',
    'M18 49L32 39 34 48Q54 23 79 50Q57 74 34 55L23 66Z M50 37Q56 26 65 29L63 37 M66 49L68 49 M36 73Q41 68 47 73T59 72 71 72 M20 28Q24 23 30 28T42 28'
  ]
  const stamp=i=>ink('M52 6C20 5 4 25 6 54C8 77 26 97 54 94C82 92 96 70 94 46C93 24 74 5 52 6M34 13C42 9 67 9 81 26M18 28C5 49 13 74 32 84M49 90Q78 90 88 65 M87 31Q94 43 89 58 '+stampPaths[i],'100 100','amSeal')
  const ticket='<svg class="amPaper" viewBox="0 0 82 62" aria-hidden="true" focusable="false" fill="none" stroke="#2c3439" stroke-linejoin="round" stroke-linecap="round"><path d="M6 12L73 9 75 21Q64 29 76 34L77 48 7 52 6 39Q14 33 6 28Z" fill="#ffd16a" stroke-width="4"/><path d="M55 15L57 44" stroke-width="2.4" stroke-dasharray="3 5"/><path d="M29 19C13 23 18 45 32 43C45 42 51 28 42 25C36 33 30 27 36 20Z" fill="#b23a22" stroke="none"/><path d="M14 15L28 14M28 47L48 46M63 15L64 23" stroke="#fff7cd" stroke-width="3"/></svg>'
  // The original map measures 1536 × 1024. Each path ends at the next station.
  const points=[[484,338],[954,305],[1139,423],[1005,781],[409,805],[278,597]]
  const trail=[
    'Q561 294 600 244T715 247Q781 262 870 254Q950 265 954 305',
    'Q954 341 1030 357Q1055 360 1082 402T1139 423',
    'Q1244 420 1248 491C1228 564 1179 587 1230 630Q1125 685 1005 781',
    'Q971 850 906 810T755 827Q656 884 574 844T501 839Q439 878 409 805',
    'Q390 752 308 744Q155 707 237 661Q302 638 278 597',
    'C250 555 132 557 191 508Q198 498 246 483Q262 444 352 428Q442 409 484 338'
  ]
  let last=null,anim=0,restore=null
  function walk(map,from,to){
    cancelAnimationFrame(anim)
    const dest=points[to]
    let route
    if(from===null)route='M766 441 Q'+(dest[0]+68)+' '+(dest[1]-54)+' '+dest.join(' ')
    else if(from===to)route='M'+dest.join(' ')+' q-11 -45 0 0'
    else{
      const reverse=(to-from+6)%6>3
      let i=reverse?to:from
      route='M'+points[i].join(' ')
      while(i!==(reverse?from:to)){route+=trail[i];i=(i+1)%6}
    }
    const path=document.createElementNS('http://www.w3.org/2000/svg','path')
    path.setAttribute('d',route)
    const total=path.getTotalLength()
    const travel=from===null?780:from===to?380:Math.min(1260,570+total*.47)
    const backward=from!==null&&(to-from+6)%6>3
    const clip=map.querySelector('.amTicket')
    function pose(x,y,a){
      clip.style.left=(x/15.36)+'%'
      clip.style.top=(y/10.24)+'%'
      clip.style.transform='translate(-50%,-50%) rotate('+a+'deg)'
    }
    const end=()=>pose(dest[0],dest[1],to%2?14:-17)
    if(reduce.matches){end();return}
    const zero=performance.now()
    function hop(now){
      if(!map.isConnected)return
      if(reduce.matches||now-zero>=travel){end();return}
      const u=Math.max(0,(now-zero)/travel),v=u*u*(3-2*u),arc=Math.sin(Math.PI*u)
      const at=path.getPointAtLength(total*(backward?1-v:v))
      pose(at.x,at.y-arc*(26+17*Math.sin(14*u)),(to%2?14:-17)+arc*Math.sin(13*u)*34)
      anim=requestAnimationFrame(hop)
    }
    hop(zero)
  }
  const extras={23:['#lost','去值晚班'],30:['#cove','去接小鱼'],35:['#camera','去拍照']}
  function mount(){
    if(main.dataset.page!=='atlas'){
      cancelAnimationFrame(anim);last=null;restore=null;return
    }
    const world=main.querySelector('.mapLayout:not(.am22)')
    if(!world||typeof districts==='undefined'||typeof parts==='undefined'||typeof personImage!=='function')return
    const shell=world.parentElement,heading=shell.querySelector('.heading')
    const map=world.querySelector('.map'),visit=world.querySelector('.location'),dot=map?.querySelector('.gDot')
    const movies=[...world.querySelectorAll('.maptag')]
    if(!visit||!dot||!heading||movies.length!==6||districts.length!==6)return
    const ix=Math.max(0,districts.findIndex(d=>d[1]===Number(location.hash.split('/')[1])))
    const [place,id,,,rule,story]=districts[ix]
    const crowd=parts.filter(c=>c.place===place)
    const next=districts[(ix+1)%6],previous=districts[(ix+5)%6]
    const original=visit.querySelector('.actions')
    const read=original.querySelector('a[href^="#read/"]')
    const nextLink=original.querySelector('a[href^="#atlas/"]')
    if(!read||!nextLink||!crowd.length)return
    const mapTitle=make('h1','amName','跟着纸片<i>走</i>'+underline)
    const titleBar=make('div','amHead')
    titleBar.append(mapTitle)
    const info=make('div','amDirection','点地名，去串门。')
    titleBar.append(info)
    const marks=make('div','amStops')
    marks.setAttribute('role','group');marks.setAttribute('aria-label','六个地方')
    const actions=make('div','amActions')
    const movie=movies[ix],other=make('div','amAside')
    movies.forEach((a,i)=>{
      const [name,key,x,y]=districts[i]
      const spot=link('#atlas/'+key,'<span>'+name+'</span>','amStop')
      spot.setAttribute('aria-label','去'+name)
      spot.style.cssText='left:'+x+'%;top:'+y+'%;--am-tilt:'+[-5,3,-4,4,-3,5][i]+'deg'
      if(i===ix){
        spot.setAttribute('aria-current','location')
        spot.insertAdjacentHTML('beforeend',marker)
        spot.addEventListener('click',()=>walk(map,ix,ix))
      }
      marks.append(spot)
      const nameFilm=a.title.replace(/^播放/,'')
      a.style.cssText=''
      a.className='amShow gMovie'
      a.innerHTML='<i aria-hidden="true">▶</i> 看'+nameFilm
      a.hidden=i!==ix
      actions.append(a)
    })
    read.className='amRead'
    read.innerHTML='读故事'+arrow
    read.setAttribute('aria-label','读'+place+'的故事《'+crowd[0].title+'》')
    actions.append(read)
    for(const link of original.querySelectorAll('a[href^="#watch/"]')){
      if(link.hash!==movie.hash)other.append(link)
    }
    if(extras[id])other.append(link(...extras[id],'amGame'))
    dot.className='amDot'
    dot.innerHTML=ink('M12 25L1 16M34 10L30 1M78 17L88 7M87 46L98 44M67 78L76 89M28 77L18 90M12 56L2 62','100 92','amRays')+'<span>从第一篇读起'+arrow+'</span>'
    dot.title='读《多打一张》'
    const token=make('div','amTicket',ticket)
    token.setAttribute('aria-hidden','true')
    map.prepend(marks)
    map.append(token)
    const sheet=make('div','amSheet')
    sheet.append(map)
    const nav=make('div','amRoute')
    const back=link('#atlas/'+previous[1],arrow+'上一站','amPrev')
    back.setAttribute('aria-label','上一站，'+previous[0])
    nextLink.className='amNext'
    nextLink.innerHTML='下一站 · '+next[0]+arrow
    nav.append(back,nextLink)
    sheet.append(nav)
    const portrait=make('div','amHeading')
    const where=make('div','amNumber','<i>'+num(ix+1)+'</i><span> / 06</span>　格鲁莫旅行记')
    const name=make('h2',place.length>4?'amLong':'',place)
    portrait.append(where,name)
    portrait.insertAdjacentHTML('beforeend',stamp(ix))
    const para=make('div','amStory')
    para.append(make('h3','',rule),make('p','',story))
    const faces=make('div','amFolks')
    const row=make('div','amFaces')
    for(const [j,c] of crowd.entries()){
      const person=link('#person/'+c.id,personImage(c.id)+'<b>'+c.name+'</b>','amGuest')
      person.style.setProperty('--am-spin',[-6,4,-3,6,-5,4][j]+'deg')
      person.setAttribute('aria-label','去看'+c.name)
      row.append(person)
    }
    faces.append(make('h3','','敲谁的门？'),row)
    visit.replaceChildren(portrait,para,actions,other,faces)
    visit.setAttribute('aria-label',place)
    world.replaceChildren(sheet,visit)
    heading.replaceWith(titleBar)
    world.classList.add('am22')
    shell.classList.add('amAtlas')
    shell.dataset.station=String(ix)
    document.title=place+' · 格鲁莫地图'
    walk(map,last,ix)
    last=ix
    const focus=restore;restore=null
    if(focus)world.querySelector(focus)?.focus({preventScroll:true})
    const old=history.state?.amScroll
    if(old&&old.page===location.hash&&Number.isFinite(old.y)&&old.y>0){
      requestAnimationFrame(()=>{
        if(world.isConnected)window.scrollTo({top:old.y,behavior:'instant'})
      })
    }
    world.addEventListener('click',e=>{
      const a=e.target.closest('a[href^="#"]')
      if(!a||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey||a.hash===location.hash)return
      if(!a.hash.startsWith('#atlas/')){
        try{history.replaceState({...history.state,amScroll:{page:location.hash,y:window.scrollY}},'')}catch{}
        return
      }
      if(e.detail!==0)return
      restore=a===nextLink?'.amNext':a===back?'.amPrev':'.amStop[aria-current]'
    })
    marks.addEventListener('keydown',e=>{
      const spot=e.target.closest('.amStop')
      if(!spot||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return
      const j=[...marks.children].indexOf(spot)
      const step=({ArrowRight:1,ArrowLeft:-1})[e.key]
      if(!step)return
      e.preventDefault()
      const goal=marks.children[(j+step+6)%6]
      goal.focus({preventScroll:true})
      goal.click()
    })
  }
  window.grumoAtlas22={mount}
  new MutationObserver(mount).observe(main,{childList:true})
  mount()
})()
