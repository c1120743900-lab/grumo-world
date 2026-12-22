/* #atlas remains the existing six-stop guide. The moon opens the same
   district in the new game. Map route IDs are not district ordinals. */
;(() => {
  'use strict'
  const host = document.getElementById('main')
  if (!host) return
  const make = (tag, cls, html='') => {
    const node = document.createElement(tag)
    node.className = cls
    if (html) node.innerHTML = html
    return node
  }
  const route = ix => '月亮.html#'+ix
  const svg = (size,body) => '<svg aria-hidden="true" focusable="false" viewBox="0 0 '+size+'" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">'+body+'</svg>'
  const moon = svg('118 113',
    '<path fill="#ffe49b" stroke="#5a3416" stroke-width="2.9" d="M58 15Q93 15 101 49C110 83 73 104 48 98C21 95 9 68 18 43Q27 17 58 15Z"/>'+
    '<path fill="#ffbd36" stroke="#cc7216" stroke-width="1.6" d="M71 18Q53 27 57 46C59 63 74 75 96 72Q80 102 46 94C22 88 11 61 24 40Q40 12 71 18Z"/>'+
    '<g stroke="#fdf1bb" stroke-width="3.3"><path d="M31 43L48 25M25 56L53 27M23 66L53 37M31 67L52 46M38 82L61 61M52 88L67 70M62 90L77 76M74 88L85 76" opacity=".38"/>'+
    '<path d="M45 24Q22 33 21 60M28 46L35 35"/><path d="M40 88Q52 95 62 92M93 41Q87 29 79 27" stroke-width="2"/></g>'+
    '<path stroke="#202e42" stroke-width="3.1" d="M36 54L35 58M48 53L47 57M17 47C28 10 73 4 95 36M73 94Q92 86 101 65"/>'+
    '<g stroke="#a3351a" stroke-width="3.1"><path d="M15 26L8 18M33 15L27 4M88 14L94 4M103 26L113 17M11 74L3 78M105 75L115 79"/></g>')
  const arrow = svg('44 25','<path d="M3 13Q13 11 40 13L30 3M40 13L28 22" stroke-width="3"/>')
  const trace = svg('175 20','<path stroke-width="2.8" d="M4 15Q90 2 169 10L78 9M31 17L92 12"/>')
  const attachMoon = (map,ix) => {
    const spots=[...map.querySelectorAll('.amStop')]
    const light=make('div','m26Glow')
    light.setAttribute('aria-hidden','true')
    map.querySelector('img').after(light)
    const portal=make('a','m26Moon',
      '<span class="m26Orb">'+moon+'</span><span class="m26Play"><b>月亮，借我一下</b>'+arrow+'</span>')
    portal.draggable=false
    const label=portal.querySelector('b')
    const orbit=portal.querySelector('.m26Orb')
    map.append(portal)
    const illuminate=(x,y)=>{
      map.style.setProperty('--m26-x',x+'%')
      map.style.setProperty('--m26-y',y+'%')
    }
    const pointAt=i=>illuminate(districts[i][2],districts[i][3])
    pointAt(ix)
    for (const [i,pin] of spots.entries()){
      pin.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!hold)pointAt(i)})
      pin.addEventListener('pointerleave',()=>{if(!hold)pointAt(ix)})
      pin.addEventListener('focus',()=>pointAt(i))
      pin.addEventListener('blur',()=>pointAt(ix))
    }
    // Let the moon stop just outside each printed place name on arrival.
    const docks=[[.165,.463],[.48,.321],[.835,.452],[.861,.507],[.655,.82],[.127,.565]]
    let hold=null, dragged=false, target=-1
    function setRoute(i) {
      portal.setAttribute('href',route(i))
      portal.setAttribute('aria-label','玩《月亮，借我一下》，去'+districts[i][0]+'找朋友')
    }
    function choose(i){
      if(target===i)return
      if(target>=0)spots[target].classList.remove('m26Chosen')
      target=i
      portal.classList.toggle('m26Landed',i>=0)
      if(i>=0)spots[i].classList.add('m26Chosen')
      label.textContent=i<0?'拖到地名上':'去'+districts[i][0]
      setRoute(i<0?ix:i)
    }
    function clear(){
      hold=null
      if(target>=0)spots[target].classList.remove('m26Chosen')
      target=-1
      portal.classList.remove('m26Held','m26Landed')
      orbit.style.removeProperty('transform')
      label.textContent='月亮，借我一下'
      setRoute(ix)
      pointAt(ix)
    }
    clear()
    function carry(e) {
      if(!hold||hold.pointer!==e.pointerId)return
      const dx=e.clientX-hold.x,dy=e.clientY-hold.y
      if(!dragged && Math.hypot(dx,dy)<7)return
      if(!dragged) {
        dragged=true
        portal.classList.add('m26Held')
        label.textContent='拖到地名上'
      }
      const x=(e.clientX-hold.map.left)/hold.map.width
      const y=(e.clientY-hold.map.top)/hold.map.height
      const limit=(v,l,h)=>Math.max(l,Math.min(h,v))
      let near=-1, score=Infinity
      for(const [j,r] of hold.targets.entries()){
        const distance=((e.clientX-r.cx)/r.rx)**2+((e.clientY-r.cy)/r.ry)**2
        if(distance<1 && distance<score){near=j;score=distance}
      }
      choose(near)
      const [px,py]=docks[near]||[limit(x,.053,.947),limit(y,.1,.91)]
      const tx=px*hold.map.width-hold.orb.x
      const ty=py*hold.map.height-hold.orb.y
      orbit.style.transform='translate('+tx+'px,'+ty+'px)'
      illuminate(px*100,py*100)
    }
    portal.addEventListener('pointerdown',e=>{
      if(!e.isPrimary||e.button!==0||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return
      const box=map.getBoundingClientRect(),disc=orbit.getBoundingClientRect()
      hold={pointer:e.pointerId,x:e.clientX,y:e.clientY,map:box,
        orb:{x:disc.x+disc.width/2-box.x,y:disc.y+disc.height/2-box.y},
        targets:spots.map(pin=>{
          const r=pin.getBoundingClientRect()
          return {cx:r.x+r.width/2,cy:r.y+r.height/2,rx:Math.max(r.width*.69,box.width*.15),ry:Math.max(33,box.height*.165)}
        })}
      dragged=false
      portal.setPointerCapture(e.pointerId)
    })
    portal.addEventListener('pointermove',carry)
    portal.addEventListener('pointerup',e=>{
      if(!hold||hold.pointer!==e.pointerId)return
      if(dragged){
        carry(e)
        if(target>=0)portal.click()
      }
      clear()
    })
    portal.addEventListener('lostpointercapture',()=>{if(hold)clear()})
    portal.addEventListener('pointercancel',clear)
    portal.addEventListener('touchmove',e=>{if(e.cancelable&&e.touches.length===1)e.preventDefault()},{passive:false})
    portal.addEventListener('dragstart',e=>e.preventDefault())
    portal.addEventListener('keydown',e=>{
      if(e.key==='Escape'&&hold){dragged=true;clear()}
    })
    portal.addEventListener('click',e=>{
      if(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)return
      if(dragged&&e.detail){e.preventDefault();return}
      try{
        history.replaceState({...history.state,amScroll:{page:location.hash,y:scrollY}},'')
      }catch{}
    })
  }
  function enrich(root){
    const ix=Number(root.dataset.station)
    const map=root.querySelector('.map')
    const head=root.querySelector('.amHead')
    const panel=root.querySelector('.location')
    if(!map||!panel||!head||!districts[ix]||root.dataset.tour)return
    root.dataset.tour='26'
    root.classList.add('m26')
    const heading=panel.querySelector('.amHeading h2')
    // Preserve the text of the original headings for searching and copying.
    const name=heading.textContent
    const key=[2,2,0,2,1,1][ix]
    heading.innerHTML=Array.from(name,(ch,i)=>'<span'+(i===key?' class="m26Hot"':'')+'>'+ch+(i===key?trace:'')+'</span>').join('')
    root.querySelector('.amSheet').prepend(head)
    head.querySelector('.amDirection').innerHTML='<span>点地名换站</span><span>拖月亮找人</span>'
    const dot=map.querySelector('.amDot')
    const aside=panel.querySelector('.amAside')
    aside.append(dot)
    panel.querySelector('.amRead').firstChild.textContent='读这一站'
    const faces=panel.querySelector('.amFolks')
    const caption=faces.querySelector('h3')
    const normal=caption.textContent
    for(const who of faces.querySelectorAll('.amGuest')){
      const id=Number(who.hash.split('/')[1])
      const c=get(id)
      const hint=()=>{caption.innerHTML=c.name+' <i>'+PublicNames[id-1].en+'</i>　《'+c.title+'》'}
      const reset=()=>{caption.textContent=normal}
      who.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hint()})
      who.addEventListener('pointerleave',reset)
      who.addEventListener('focus',hint)
      who.addEventListener('blur',reset)
      who.setAttribute('aria-label','认识'+c.name+' '+PublicNames[id-1].en)
    }
    attachMoon(map,ix)
  }
  const mount=()=>{
    if(host.dataset.page!=='atlas')return
    const root=host.querySelector('.amAtlas:not([data-tour])')
    if(root)enrich(root)
  }
  new MutationObserver(mount).observe(host,{childList:true})
  mount()
})()
