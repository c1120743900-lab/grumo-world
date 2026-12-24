

;
/* The projectionist's booth & the post left on the doorstep. */
;(()=>{
'use strict'
const rooms=window.GR.rooms
const clip=(v,a,b)=>Math.min(b,Math.max(a,v))
const mod=(v,n)=>((v%n)+n)%n
const saved=(k,otherwise)=>{try{const v=JSON.parse(localStorage.getItem('gr.cabinet.'+k));return v==null?otherwise:v}catch{return otherwise}}
const keep=(k,v)=>{try{localStorage.setItem('gr.cabinet.'+k,JSON.stringify(v))}catch{}}
const time=t=>Math.floor(Math.round(t)/60)+':'+String(Math.round(t)%60).padStart(2,'0')
const still=id=>'work/18/格鲁莫世界/assets/dusk/'+id+'.webp'
const poster=(id,tiny=false)=>'art/'+(tiny?'quick/':'')+'f-'+id+'.webp'
const path=(a)=>new Path2D(a)
const pi=Math.PI
const sin=Math.sin,cos=Math.cos
const seed=n=>()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)
const cssSize=(c,w,h,upper=1700)=>{
 const d=Math.min(devicePixelRatio||1,upper/Math.max(w,h),2)
 c.width=Math.max(1,Math.round(w*d));c.height=Math.max(1,Math.round(h*d))
 const x=c.getContext('2d')
 x.scale(c.width/w,c.height/h);x.lineCap=x.lineJoin='round'
 return x
}
function tools(c,key){
 const r=seed(key)
 const fill=(p,color)=>{c.fillStyle=color;c.fill(typeof p=='string'?path(p):p)}
 const line=(x,y,X,Y,color,w=1)=>{c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}
 const ink=(p,col,w=1.5)=>{
  p=typeof p=='string'?path(p):p
  c.save();c.strokeStyle=col;c.lineWidth=w;c.stroke(p)
  c.translate(w*.36,-w*.55);c.setLineDash([w*4,w*2,w*1.3,w*2.8]);c.lineWidth=Math.max(w*.66,.3);c.stroke(p);c.restore()
 }
 const oval=(x,y,rx,ry,col,a=0)=>{const p=new Path2D();p.ellipse(x,y,rx,ry,a,0,2*pi);if(col)fill(p,col);return p}
 const star=(x,y,s,col,angle=0,wide=1)=>{
  let p=new Path2D()
  for(let i=0;i<10;i++){let a=i*.2*pi+angle-pi/2,d=s*(i%2?.41:1);p[i?'lineTo':'moveTo'](x+cos(a)*d*wide,y+sin(a)*d)}
  p.closePath();fill(p,col);return p
 }
 // Lay the colour along the fabric, not over the finished picture.
 const paint=(p,x,y,w,h,base,col,dark,a,size=1)=>{
  p=typeof p=='string'?path(p):p
  c.save();fill(p,base);c.clip(p)
  const n=Math.ceil(w*h/(size*size)*.0048)
  const u=cos(a),v=sin(a)
  for(let j=0;j<n*.17;j++){
   const l=(16+r()*64)*size,xx=x+w*r(),yy=y+r()*h
   c.globalAlpha=.06+.15*r()
   line(xx-u*l,yy-v*l,xx+u*l,yy+v*l+(r()-.5)*7*size,r()>.48?dark:col,2+r()*9*size)
  }
  for(let j=0;j<n;j++){
   let xx=x+r()*w,yy=y+r()*h
   const k=r(),tone=k<.06?'#ffe2ac':k<.48?dark:col
   c.globalAlpha=k<.06?.29+r()*.42:.2+.39*r()
   let count=1+Math.floor(r()*2.6)
   for(let z=0;z<count;z++){
    const l=(1.2+r()*r()*15)*size,du=u+(r()-.5)*.21,dv=v+(r()-.5)*.21
    line(xx,yy,xx+l*du,yy+l*dv,tone,(.35+1.18*r())*size)
    xx+=du*l+u*size*2;yy+=dv*l+v*size*2
   }
  }
  c.restore()
 }
 return {r,fill,ink,line,oval,star,paint}
}
function projectHouse(canvas){
 const W=canvas.clientWidth,H=canvas.clientHeight;if(W<2||H<2)return
 const c=cssSize(canvas,W,H),{r,fill,line,ink,oval,star,paint}=tools(c,417)
 const isTall=H/W>1.12
 const s=clip(Math.min(H/780,W/720),.62,1.65)
 const drape=isTall?W*.15:Math.min(W*.263,(W-H*.56)*.48)
 const d=Math.max(24,drape)
 const y0=H*(isTall?.71:.745)
 paint('M0 0 H'+W+'V'+H+'H0Z',0,0,W,H,'#0f2241','#36506a','#07122b',-1.04,Math.max(.96,s))
 // A crooked, rubbed spot of light behind the paper.
 const halo=oval(W*.5,y0*.68,Math.min(W*.43,H*.52),H*.52,null,.17)
 c.save();c.globalAlpha=.35;paint(halo,0,0,W,y0,'#174461','#467887','#12294f',-.8,1.45*s);c.restore()
 for(let j=0;j<(isTall?25:60);j++){
  const x=r()*W,y=H*(.04+.63*r());if(Math.abs(x-W/2)<H*.17)continue
  c.globalAlpha=.3+r()*.62
  if(j%6===0)star(x,y,(3+9*r())*s,'#eac275',r(),.78)
  else oval(x,y,(.6+r())*s,(.7+r())*s,'#ffe6ae')
 }
 c.globalAlpha=1
 // Wood stage with sawn edges and receding joints.
 paint('M0 '+y0+'Q'+W*.43+' '+(y0+H*.012)+' '+W+' '+(y0-H*.007)+'V'+H+'H0Z',0,y0-10,W,H-y0+10,'#694033','#c57c41','#242031',-.074,1.2*s)
 for(let j=0;j<19;j++){
  const x=(j-1)*W/16+r()*W*.025
  line(x,y0,x+(x-W/2)*.57,H,'#291f2bc7',s*(1+1.3*r()))
 }
 c.globalAlpha=.44
 for(let j=0;j<32;j++){
  let t=r(),x=W*(.16+.67*r()),y=y0+H*(.003+r()*.09)
  line(x,y,x+(r()-.55)*H*.43,y-2*s,'#f8bb6e',1+r()*3*s)
 }
 c.globalAlpha=1
 // Side wings and gold ropes. Different lengths on either side.
 for(let edge=0;edge<2;edge++){
  c.save();if(edge){c.translate(W,0);c.scale(-1,1)}
  c.scale(d/320,y0/580)
  const drop=edge?28:0
  const shape='M-32 -12 H335 Q292 139 209 '+(252+drop)+' Q154 344 94 '+(376+drop)+' Q159 503 185 570 Q141 567 115 584 Q85 567 56 586 Q5 575 -45 583Z'
  paint(shape,-12,-8,349,600,'#8f3034','#e5693d','#411d32',1.86,1.45)
  c.save();c.clip(path(shape))
  for(let j=0;j<7;j++){
   let x=20+j*53
   let tie=x*.34-23
   let p='M'+x+' -28Q'+(x*.9)+' 208 '+tie+' 386Q'+(tie+23)+' 532 '+(x*.65)+' 624L'+(x*.65-38)+' 624Q'+(tie-13)+' 500 '+(tie-11)+' 382 Q'+(x*.6)+' 201 '+(x-38)+' -28Z'
   paint(p,x*.15-45,-14,x*.95+75,620,j%2?'#5c1f30':'#6b2630','#ab3e36','#36192b',1.86,1.29)
   ink('M'+(x+3)+' 2Q'+(x*.96)+' 202 '+(tie+6)+' 378','#c95532',5+r()*8)
   ink('M'+tie+' 375 Q'+(tie+31)+' 508 '+(x*.72)+' 594','#bc4836',4+r()*6)
  }
  ink('M326 7 Q280 164 198 243Q155 330 92 382Q141 482 172 567','#ffbd60',3)
  c.restore()
  ink(shape,'#191b2e',4)
  ink('M-18 414Q47 394 95 '+(375+drop),'#161626',30)
  ink('M-18 413Q47 393 95 '+(373+drop),'#c4792c',20)
  ink('M-18 409Q47 390 95 '+(369+drop),'#ffda7d',6)
  ink('M90 '+(375+drop)+'Q140 377 145 468','#dc9c38',6)
  fill('M145 449 L169 493 Q139 504 125 496Z','#edab42')
  ink('M145 449 L169 493 Q139 504 125 496Z','#47262a',3)
  c.restore()
 }
 // Proscenium. Upper red cloth is separate from the hanging stars.
 c.save();c.scale(W/1100,Math.min(H*.107,W*.16)/85)
 let top='M-24 -17H1122V79Q926 118 794 40Q647 85 535 43Q448 87 297 36Q128 128 -23 79Z'
 paint(top,-20,-10,1140,116,'#742335','#d54e33','#391629',1.3,1.3)
 ink(top,'#1d1b2e',8)
 ink('M1122 73Q926 112 794 34Q647 79 535 37Q448 81 297 30Q128 122 -23 73','#df8d3d',6)
 ink('M1122 70Q926 108 794 30Q647 75 535 32Q448 77 297 26Q128 118 -23 69','#ffd174',1.9)
 c.restore()
 if(!isTall)for(let i=0;i<4;i++){
  const x=W/2+(i<2?-1:1)*(W*.17+(i%2)*W*.057)
  const y=H*(i%2?.23:.163)+(i===3?41:0)
  ink('M'+(x+4)+' 0L'+x+' '+y,'#c49251',.93*s)
  const q=star(x,y,(i%2?19:11)*s,'#f0b75b',.41*i,.94)
  ink(q,'#151c27',1.6*s)
 }
 // Upholstery seen from a back row.
 const sw=Math.max(W/(isTall?4:8),H*.128),count=Math.ceil(W/sw)+3
 for(let j=0;j<2;j++){
  for(let i=-1;i<count;i++){
   const x=(i-.18-j*.47)*sw,y=H*(.863+j*.09)+r()*H*.035
   c.save();c.translate(x,y);c.scale(sw/132,H*.21/150)
   let a='M0 154L2 30Q4 5 36 4Q117 -10 126 30L132 154Z'
   paint(a,0,0,139,150,j?'#0b162a':'#291e30',j?'#1e2940':'#57293a','#060d22',1.52,1.05)
   ink(a,'#08142a',5)
   ink('M9 147L12 34Q15 11 46 11Q112 4 115 31L120 145',j?'#182944':'#6e3437',2)
   c.restore()
  }
 }
}
function life(el,G){
 let on=true
 const events=new AbortController(),timers=new Set(),watches=[]
 const $=s=>el.querySelector(s)
 const listen=(n,k,f,opts={})=>n.addEventListener(k,f,{...opts,signal:events.signal})
 const later=(f,t)=>{let id=setTimeout(()=>{timers.delete(id);if(on)f()},t);timers.add(id);return id}
 const watch=(canvas,draw)=>{
   let h=0,w=0,repaint
   const job=()=>{
    if(!on||!canvas.isConnected||w===canvas.clientWidth&&h===canvas.clientHeight)return
    w=canvas.clientWidth;h=canvas.clientHeight
    if(w&&h)draw(canvas)
   }
   job()
   if('ResizeObserver' in window){
     const ro=new ResizeObserver(()=>{clearTimeout(repaint);repaint=later(job,100)})
     ro.observe(canvas);watches.push(ro)
   }else listen(window,'resize',job)
 }
 const reduce=()=>el.classList.toggle('ca-still',G.reduced)
 reduce();listen(window,'gr-settings',reduce)
 const release=()=>{on=false;events.abort();for(const i of timers)clearTimeout(i);for(const x of watches)x.disconnect()
  el.querySelectorAll('dialog[open]').forEach(d=>d.close())
  el.replaceChildren()
 }
 return {$,listen,later,watch,release,active:()=>on}
}
function swipe(node,move,bag,drag,tap){
 let p=null
 const {listen,later}=bag
 const init=(x,y,b)=>{p={x,y,b,started:performance.now()}}
 let blocked=false
 const finish=(x,y,event)=>{
   if(!p)return
   let dx=x-p.x,dy=y-p.y,b=p.b,t=performance.now()-p.started;p=null
   drag?.(0)
   if(tap&&b&&event?.pointerType==='touch'&&Math.hypot(dx,dy)<14&&t<860){
    // Chromium can consume the first compatibility click after a touch drag.
    // Commit a clean tap on release, suppress only the duplicate click below.
    blocked=true;tap(b);later(()=>blocked=false,405);return
   }
   if(Math.abs(dx)>Math.max(46,Math.abs(dy)*1.42)&&t<1500){
    blocked=true;move(dx<0?1:-1)
    later(()=>blocked=false,400)
   }else if(tap&&(Math.hypot(dx,dy)>=14||t>=860)){blocked=true;later(()=>blocked=false,400)}
 }
 if('PointerEvent' in window){
  listen(node,'pointerdown',e=>{if(e.isPrimary&&e.button===0){init(e.clientX,e.clientY,e.target.closest('button'));blocked=false}else p=null})
  if(drag)listen(node,'pointermove',e=>{
    if(!p||!e.isPrimary)return
    const dx=e.clientX-p.x,dy=e.clientY-p.y
    if(Math.abs(dx)>Math.max(6,Math.abs(dy)))drag(dx)
  },{passive:true})
  listen(document,'pointerup',e=>{if(e.isPrimary)finish(e.clientX,e.clientY,e)})
  listen(document,'pointercancel',()=>{p=null;drag?.(0)})
 }else{
  listen(node,'touchstart',e=>{if(e.touches.length===1){init(e.touches[0].clientX,e.touches[0].clientY);blocked=false}else p=null},{passive:true})
  listen(node,'touchend',e=>{if(e.changedTouches.length===1)finish(e.changedTouches[0].clientX,e.changedTouches[0].clientY)},{passive:true})
 }
 listen(node,'click',e=>{if(blocked){e.preventDefault();e.stopImmediatePropagation()}},{capture:true})
}
function indexDrawer(el,G,bag,book,getId,choose){
 const {$,listen}=bag
 const d=document.createElement('dialog')
 d.className='ca-drawer'
 const label=book?'故事架':'放映节目单'
 d.setAttribute('aria-label',label)
 d.innerHTML='<div class="ca-paper"><header><h2>'+label+'</h2><button type="button" aria-label="收好'+label+'">'+G.icon('close')+'</button></header><div class="ca-list"></div></div>'
 el.append(d)
 const area=d.querySelector('.ca-list')
 d.querySelector('header button').onclick=()=>d.close()
 let overflow
 const restore=()=>{if(overflow!==undefined){document.documentElement.style.overflow=overflow;overflow=undefined}}
 d.onclose=()=>{restore();if(bag.active())G.tone('paper',.85,.36)}
 d.onclick=e=>{if(e.target===d)d.close()}
 $('.ca-ticket').onclick=()=>{
  G.tone('paper',1.15,.55)
  const items=book?G.books.slice(1):G.films
  const record=book?saved('read',[]):[]
  const marked=Array.isArray(record)?record:[]
  const recent=book?saved('page',null):G.lastFilm()
  const here=getId()
  area.replaceChildren()
  for(const [i,x] of items.entries()){
    const b=document.createElement('button')
    b.type='button'
    if(here===x.id)b.setAttribute('aria-current','true')
    const note=x.id===recent?(book?'上次读到':'上次看过'):marked.includes(x.id)?'读过':''
    b.innerHTML='<img loading="lazy" decoding="async" alt="" src="'+(book?still(x.id):poster(x.id,true))+'"><span>'+x.title+'<small>'+(book?x.cn+'　'+x.place:time(x.duration))+'</small></span>'+(note?'<i>'+note+'</i>':'')
    b.onclick=()=>{d.close();choose(book?x.id:i)}
    area.append(b)
  }
  overflow=document.documentElement.style.overflow
  document.documentElement.style.overflow='hidden'
  d.showModal()
  const row=area.querySelector('[aria-current]')
  if(row)area.scrollTop=Math.max(0,row.offsetTop-64)
 }
 const close=()=>{if(d.open){d.close();return true}return false}
 return {close,restore}
}
function change(el,frames,duration,G){
 if(!G.reduced&&el.animate){return el.animate(frames,{easing:'cubic-bezier(.22,.72,.28,1)',duration})}
}
rooms.shows=(el,param,G)=>{
 const life1=life(el,G),{$,listen,watch,later}=life1
 const films=G.films
 let pos=Math.max(0,films.findIndex(f=>f.id===param))
 const play=G.icon('play')
 el.innerHTML='<canvas class="ca-scenery" aria-hidden="true"></canvas>'+
 '<div class="ca-dust" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="ca-wall"><div class="ca-reel">'+
 '<button class="ca-side ca-before"><img alt="" draggable="false"><i>'+G.icon('prev')+'</i></button>'+
 '<button class="ca-side ca-after"><img alt="" draggable="false"><i>'+G.icon('next')+'</i></button>'+
 '<button class="ca-film"><img draggable="false" alt="" fetchpriority="high"><i>'+play+'</i></button>'+
 '</div><div class="ca-caption" aria-live="polite"><h1></h1><span></span></div></div>'+
 '<div aria-hidden="true" class="ca-balcony"><i></i><i></i></div>'+
 '<button class="ca-ticket" aria-label="全部片单">'+G.icon('list')+'片单</button>'
 const audience=$('.ca-balcony')
 listen(el,'pointermove',e=>{
  if(!G.reduced&&e.isPrimary&&e.pointerType!=='touch'){
   audience.style.setProperty('--ca-look-x',(e.clientX/innerWidth-.36)*51+'%')
   audience.style.setProperty('--ca-look-y',(e.clientY/innerHeight-.3)*61+'%')
  }
 },{passive:true})
 listen(el,'pointerleave',()=>{audience.style.removeProperty('--ca-look-x');audience.style.removeProperty('--ca-look-y')})
 const reel=$('.ca-reel'),main=$('.ca-film'),prev=$('.ca-before'),next=$('.ca-after')
 const display=(where,dir)=>{
  if(dir){for(let cell of [main,prev,next,$('.ca-caption')])cell.getAnimations?.().forEach(a=>a.cancel())}
  pos=mod(where,films.length)
  let selected=films[pos]
  function paper(node,offset){
   const f=films[mod(pos+offset,films.length)],img=node.querySelector('img')
   const url=poster(f.id,offset!==0)
   node.setAttribute('aria-label',(offset?(offset<0?'上一部':'下一部'):'播放')+'《'+f.title+'》')
   if(node.dataset.sheet!==f.id){
     node.dataset.sheet=f.id;node.dataset.print=f.title
     img.style.visibility='hidden'
     img.onload=()=>{if(node.dataset.sheet===f.id){node.removeAttribute('data-print');img.style.visibility=''}}
     img.onerror=()=>{
       if(node.dataset.sheet!==f.id)return
       if(img.getAttribute('src')===url)img.src=poster(f.id,offset===0)
       else img.style.visibility='hidden'
     }
     img.src=url
   }
  }
  paper(main,0);paper(prev,-1);paper(next,1)
  $('.ca-caption h1').textContent=selected.title
  $('.ca-caption span').textContent=time(selected.duration)
  const stub=$('.ca-ticket')
  stub.setAttribute('aria-label','全部片单，第'+(pos+1)+'部，共'+films.length+'部')
  stub.dataset.slot=String(pos+1).padStart(2,'0')+' / '+films.length
  el.classList.toggle('lastFilm34',selected.id===G.lastFilm())
  if(dir){
   G.set('shows/'+selected.id)
   G.tone('paper',dir>0?1.17:.94,.74)
   const a=dir>0?1:-1
   change(main,[{transform:'translateX('+(a*26)+'%) rotate('+(a*8)+'deg)',clipPath:'polygon(0% 0%,100% 0%,100% 100%,0% 100%)'},{transform:'translateX('+(-a*1.2)+'%) rotate('+(-a*1.1)+'deg)',offset:.78},{transform:'rotate(-.7deg)'}],530,G)
   change(a>0?prev:next,[{transform:'rotate('+(a*1.8)+'deg) translateX('+(a*32)+'%)'},{transform:'rotate('+(-a*7)+'deg)'}],460,G)
   change($('.ca-caption'),[{transform:'rotate(-2deg) translateY(8px)',opacity:.3},{transform:'none',opacity:1}],360,G)
   change($('.ca-balcony'),[{transform:'translateY(0)'},{transform:'translateY(-6px)'},{transform:'translateY(0)'}],800,G)
  }
 }
 listen(document.querySelector('#panel'),'close',()=>el.classList.toggle('lastFilm34',films[pos].id===G.lastFilm()))
 const step=d=>display(pos+d,d)
 // Keep the programme and URL aligned when the viewer selects the next film.
 listen(window,'grumo-project',e=>{
   const i=films.findIndex(f=>f.id===e.detail)
   if(i<0)return
   if(i!==pos)display(i,0)
   G.set('shows/'+films[i].id)
 })
 prev.onclick=()=>step(-1);next.onclick=()=>step(1)
 main.onclick=()=>G.play(films[pos])
 main.addEventListener('pointerdown',()=>{main.classList.add('tug35')})
 for(const evt of ['pointercancel','pointerup','pointerleave'])main.addEventListener(evt,()=>main.classList.remove('tug35'))

 swipe(reel,step,life1,dx=>{if(!G.reduced){const d=clip(dx*.62,-110,110);main.style.transform=dx?'translateX('+d+'px) rotate('+(d*.056-.7)+'deg)':''}},b=>{if(b===main)G.play(films[pos]);else if(b===prev||b===next)step(b===next?1:-1)})
 listen(reel,'dragstart',e=>e.preventDefault())
 display(pos,0);G.ambient('stage')
 const directory=indexDrawer(el,G,life1,false,()=>films[pos].id,i=>display(i,1))
 G.localBack=directory.close
 listen(document,'keydown',e=>{
  if(document.querySelector('dialog[open]')||e.metaKey||e.altKey||e.ctrlKey||e.defaultPrevented)return
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}
 })
 watch($('.ca-scenery'),projectHouse)
 return ()=>{directory.restore();life1.release()}
}
const palettes={
 '幕布林':['#11394a','#276060','#061d31','#7e4425','stage'],
 '倒着长的邮局':['#3b4948','#876443','#222d35','#96352a','paper'],
 '半拍码头':['#1a334d','#3c637a','#0b1f40','#23476c','river'],
 '白纸河':['#12505a','#45807c','#12313e','#1b5c68','river'],
 '没睡的山':['#202d49','#514663','#0b1531','#6f3848','night'],
 '失物坡':['#663f31','#97503a','#2b2636','#95372a','wood']
}
function desk(canvas,place,n,closed){
 const w=canvas.clientWidth,h=canvas.clientHeight
 if(!w||!h)return
 const c=cssSize(canvas,w,h,1500)
 const {ink,fill,paint,r,line,oval,star}=tools(c,1278+n)
 const [ground,light,dark]=palettes[place]||palettes.幕布林
 const s=clip(Math.min(h/750,w/720),.74,1.65)
 const river=place==='半拍码头'||place==='白纸河',twilight=place==='没睡的山'
 paint('M0 0H'+w+'V'+h+'H0Z',0,0,w,h,ground,light,dark,river?-.11:twilight?-1:-.45,Math.max(1.12,s))
 for(let j=0;j<(twilight?95:54);j++){
  let x=r()*w,y=r()*h
  c.globalAlpha=.2+r()*.6
  if(river){
    let l=13+r()*92
    ink('M'+x+' '+y+'q'+(l*.66)+' '+(-7*r())+' '+l+' -1',r()>.41?light:'#d2c19d',(.6+r()*2)*s)
  }else if(j%4===0||twilight){
    star(x,y,(2+r()*(j%4===0?12:4))*s,'#f0c06d',r(),.75)
  }else oval(x,y,r()*2*s,1*s,'#e39858')
 }
 c.globalAlpha=1
 // A row of letters hung up to dry.
 const wire=(u)=>h*(.033+.18*(1-u)*u+.007*sin(15*u))
 for(let j=0;j<80;j++)line(j*w/80,wire(j/80),(j+1)*w/80,wire((j+1)/80),'#d6ae75',s*(1+r()*1.1))
 if(closed)for(const [ix,u] of [.173,.255,.72,.797].entries()){
  let x=u*w,y=wire(u)
  c.save();c.translate(x,y);c.rotate((ix%2?.13:-.21)+r()*.12)
  let k=clip(w/1120,.47,1.2)
  c.scale(k,k)
  let card='M-33 4L31 2L33 49L-34 47Z'
  paint(card,-35,2,70,48,ix===1?'#bd5841':'#e6c891','#ffefca','#764735',-1,1.05)
  ink(card,'#181d25',1.9);ink('M-32 5L0 28L31 3M-32 45L-9 23M32 47L9 22','#714132',1.43)
  fill('M-6 -6L6 -7L4 12L-5 11Z','#ad723a')
  ink('M-3 -3L-2 8','#ebb056',2.6)
  c.restore()
 }
 if(!closed)return
 // Post on the table. Paper layers are clipped separately, with crossed flap seams.
 for(const [i,[x,y,a]] of [[-.01,.5,-.29],[1.017,.28,.29],[.89,1.06,-.28],[.05,.92,.19]].entries()){
  let sc=clip(w/1100,.39,1.65)
  c.save();c.translate(x*w,y*h);c.rotate(a);c.scale(sc,sc)
  const b='M-151 -106 L161 -101L156 111L-154 108Z'
  c.globalAlpha=.52
  paint(b,-154,-110,318,227,i%2?'#b7946c':'#91a59a','#ffeab8','#3c2f30',-.65,1.22)
  ink(b,'#0a1e25',3.26);ink('M-151 -106L9 20L157 -102M-151 105L-22 -4M155 109L40 -6','#593f34',2)
  oval(9,22,14,12,'#8e372c')
  c.restore()
 }
}
function seal(canvas){
 const c=cssSize(canvas,208,215,450)
 const {fill,paint,r,ink,line,oval,star}=tools(c,521)
 const p='M79 15Q124 -4 147 19 Q176 17 182 49Q206 66 197 97Q214 126 194 150 Q190 189 157 186 Q127 213 92 199 Q44 210 31 172 Q7 160 16 128 Q-3 106 17 79 Q6 43 52 37 Q54 16 79 15Z'
 paint(p,1,4,205,204,'#c63c24','#ff8c42','#762024',-1,1.13)
 ink(p,'#6e2321',3)
 ink(oval(106,104,71,76,'#972b24',.21),'#f89250',4.1)
 ink(oval(106,105,65,69,null,.15),'#6c1920',2.9)
 const col='#ffdb8a',b='#702222'
 // Two tiny horns in the sealing wax.
 const horns='M62 113 Q60 73 84 54 Q77 83 89 106 M113 104 Q116 72 146 53 Q131 84 138 115'
 fill(horns,col);ink(horns,col,3.1)
 ink('M62 84l16 -3M68 71l11 -2M116 86l17 -2M124 73l13 -2',b,2.2)
 for(let j=0;j<30;j++){
  let a=j/30*pi*2
  line(104+cos(a)*44,128+sin(a)*26,106+cos(a)*(47+8*r()),128+sin(a)*(28+7*r()),col,3+r()*2)
 }
 oval(104,127,45,29,col);oval(89,122,10,12,b,.06);oval(114,121,10,12,b,-.17)
 oval(93,125,4.8,5.1,col);oval(117,125,4.8,5.1,col)
 ink('M94 139Q105 151 110 138',b,3)
}
function stamp(canvas,n){
 const c=cssSize(canvas,440,244,900)
 const {ink,fill,r,line,oval,star}=tools(c,431+n)
 c.save();c.translate(309,122);c.rotate(-.21)
 c.globalAlpha=.84
 const red='#9c3327'
 for(let i=0;i<154;i++){
   const a=i*2*pi/154
   if(r()>.13)line(cos(a)*105,sin(a)*105,cos(a+.048)*105,sin(a+.048)*105,red,3+r()*3)
 }
 ink(oval(0,0,94,94,null),red,3)
 ink('M-87 -21Q-31 -71 87 -29 M-85 30Q-8 76 86 26',red,2.2)
 star(-54,-54,11,red,-.5);star(55,-54,11,red,.5);star(0,73,10,red)
 c.fillStyle=red;c.textAlign='center';c.font='bold 24px Georgia,serif';c.fillText('GRUMO',0,-50)
 c.font='italic bold 33px Georgia,serif';c.fillText('Nº '+String(n).padStart(2,'0'),-2,12)
 c.restore()
 for(let j=0;j<4;j++)ink('M7 '+(71+26*j)+' q56 32 113 9 t108 -2',red,2+r()*2)
}
function corners(canvas){
 const c=cssSize(canvas,820,532,1500),{ink,fill,paint,oval,r,line}=tools(c,1921)
 const p='M5 7 L810 2 L816 525 L6 527Z'
 c.save();c.clip(path(p))
 c.globalAlpha=.48;paint(p,2,3,815,524,'#e7cd92','#fff7cd','#af743e',-.53,1.6)
 c.globalAlpha=1
 for(let y of [9,510])for(let i=-1;i<20;i++){
  const x=i*46
  const pt='M'+x+' '+y+'l19 0 12 11 -19 0Z'
  paint(pt,x,y,34,11,i%2?'#a73b27':'#1e5071','#efd5a7','#3b372c',.9,.89)
 }
 for(let x of [8,798])for(let i=0;i<12;i++){
  const y=17+i*46
  const pt='M'+x+' '+y+'l12 14 0 17 -12 -12Z'
  paint(pt,x,y,13,37,i%2?'#a73b27':'#1e5071','#e5be88','#3b372c',.9,.89)
 }
 const bottom='M18 511 Q230 266 409 220 Q600 272 797 509Z'
 fill(bottom,'#f4dba6');ink('M18 511 Q230 266 409 220 Q600 272 797 509','#9f7653',2.3)
 c.restore();ink(p,'#342529',2.4)
}
function paperFold(canvas){
 const c=cssSize(canvas,820,261,1550),{ink,paint,fill,r}=tools(c,298)
 const p='M14 12 L805 10 Q603 150 437 238 Q414 255 379 242 Q186 143 14 12Z'
 c.globalAlpha=.58;fill('M11 21 L809 22 Q599 157 441 249 Q401 268 376 253 Q140 130 11 21Z','#6c3728')
 c.globalAlpha=.96
 paint(p,12,10,794,242,'#ffebbd','#fff6da','#dba569',-.41,1.29)
 ink(p,'#8a5934',2.5)
 ink('M27 13Q232 160 382 228 Q423 245 449 223Q587 147 791 13','#ddb274',3.7)
}
rooms.shelf=(el,param,G)=>{
 const bag=life(el,G),{$,watch,listen,later}=bag
 const seq=G.books, count=seq.length-1
 const val=Number(param)
 let id=Number.isInteger(val)&&val>=1&&val<=count?val:clip(Number(saved('page',11))||11,1,count)
 let opened=!!seq[val]&&val>0,turning=false
 let font=clip(Number(saved('size',0))||0,-1,3)
 const fixed='<canvas class="ca-desk" aria-hidden="true"></canvas><button class="ca-ticket" aria-label="故事架">'+G.icon('book')+'故事架</button>'
 el.innerHTML=fixed+'<div class="ca-reading"></div>'
 const page=$('.ca-reading')
 const current=()=>seq[id]
 let readSince=0,seenHere=false,sun=null
 function dismissSizes(restore=false){
   const toggle=$('.ca-font35')
   if(!toggle||toggle.getAttribute('aria-expanded')!=='true')return false
   toggle.setAttribute('aria-expanded','false')
   toggle.closest('header').classList.remove('setting35')
   $('.ca-scale35').hidden=true
   if(restore)toggle.focus({preventScroll:true})
   return true
 }
 listen(document,'pointerdown',e=>{if(!e.target.closest('.ca-typeset'))dismissSizes()},{capture:true})
 listen(document,'focusin',e=>{if(!e.target.closest('.ca-typeset'))dismissSizes()})
 // Move only the paper projection. The original print, tape, ink and characters stay fixed.
 function solarPrint(pic,print){
   const image=print.querySelector('img')
   const disk=document.createElement('canvas')
   disk.className='ca-sun35';disk.width=disk.height=416;disk.setAttribute('aria-hidden','true')
   image.after(disk)
   const c=disk.getContext('2d'),ease=x=>{x=clip(x,0,1);return x*x*(3-2*x)}
   let frame=0,t0=0,done=false,invited=false,running=false
   function paint(t){
    if(!bag.active()||!image.isConnected){return}
    if(document.hidden||pic.getAttribute('aria-pressed')==='true'||document.querySelector('dialog[open]')){c.clearRect(0,0,416,416);running=false;t0=0;return}
    if(!t0)t0=t
    const u=clip((t-t0)/2050,0,1)
    const v=ease((u-.18)/.65)
    const x=323-226*v-12*ease(u/.26)*(1-v),y=246+125*ease(v/.47)-15*ease((v-.82)/.18)
    c.clearRect(0,0,416,416)
    c.save()
    c.beginPath();c.ellipse(323,246,43,44,-.015,0,2*pi);c.clip()
    c.drawImage(image,217,160,55,88,280,202,86,88)
    c.restore()
    // The projected disk turns the corner onto the planks, beyond the lamp.
    c.save()
    // Let the trail turn onto the deck, in front of the lantern's base.
    // The lamp's square silhouette is always complete, even while crossing the floor.
    c.beginPath();c.rect(0,0,416,416);c.rect(145,280,56,77);c.clip('evenodd')
    c.translate(x,y);c.scale(1-.033*ease(u/.3),1-.63*ease((v-.16)/.3));c.rotate(-.26*v)
    const {ink,r,line}=tools(c,202)
    const shape='M17 -27 C-3 -39 -34 -24 -32 2 C-29 33 4 40 25 20 Q33 8 31 -7 C19 -1 7 -14 17 -27Z'
    c.globalAlpha=.55
    ink(shape,'#f3bc47',9)
    for(let j=0;j<85;j++){
      let a=j*pi*2/85,rr=33+r()
      if(a>5.2&&a<6.1)continue
      line(cos(a)*rr,sin(a)*rr,cos(a)*(rr+1+r()*6),sin(a)*(rr+2+r()*5),'#f8c450',1.2)
    }
    // Use the actual print for the bite and pigment. Opacity belongs only to projected light.
    c.save();c.clip(path(shape));c.globalAlpha=1-.26*v
    c.drawImage(image,281,204,84,84,-42,-42,84,84)
    c.restore();c.restore()
    if(u<1)frame=requestAnimationFrame(paint);else{done=true;running=false}
   }
   function check(){
    if(done||running||!image.isConnected||!image.naturalWidth||!bag.active()||document.hidden||G.reduced)return
    const last=$('.ca-lines p:last-child'),p=page.getBoundingClientRect(),r=print.getBoundingClientRect()
    if(!last)return
    if(last.getBoundingClientRect().bottom<=p.bottom+9&&performance.now()-readSince>800)invited=true
    if(!invited||r.bottom-p.top<r.height*.63||r.top>p.bottom||pic.getAttribute('aria-pressed')==='true')return
    running=true;frame=requestAnimationFrame(paint)
   }
   return {check,clear(){cancelAnimationFrame(frame);running=false}}
 }
 const seen=()=>{
  if(!seenHere){seenHere=true;G.returnLetter35=id}
  const old=saved('read',[])
  if(Array.isArray(old)&&!old.includes(id))keep('read',[...old,id])
 }
 const progress=()=>{
  if(opened&&!turning&&page.querySelector('.ca-letter')){
   const tail=page.querySelector('.ca-lines').getBoundingClientRect().bottom
   if(tail<page.getBoundingClientRect().bottom+3&&(performance.now()-readSince>=2600||page.scrollTop>35))seen()
   keep('offset'+id,Math.round(page.scrollTop))
   sun?.check()
  }
 }
 let hold
 listen(page,'scroll',()=>{clearTimeout(hold);hold=setTimeout(progress,160)},{passive:true})
 function deskNow(){desk($('.ca-desk'),opened?current().place:'倒着长的邮局',id,!opened)}
 function appear(){
  el.classList.remove("ca-inked")
  const who=current()
  page.innerHTML='<button class="ca-envelope" aria-label="拆信，读《'+who.title+'》">'+
   '<span class="ca-under"></span><canvas class="ca-wrap" aria-hidden="true"></canvas>'+
   '<span class="ca-postview"><img src="'+still(id)+'" alt=""></span>'+
   '<canvas class="ca-fold" aria-hidden="true"></canvas><canvas class="ca-postmark" aria-hidden="true"></canvas>'+
   '<span class="ca-flap"><canvas aria-hidden="true"></canvas></span>'+
   '<span class="ca-salutation">给　还没睡的那位</span>'+
   '<span class="ca-return">'+who.cn+'　寄</span></button>'+
   '<button class="ca-unfold" aria-label="拆开这封信">'+(saved('page',null)?'接着读':'拆　信')+'</button>'
  corners($('.ca-wrap'));paperFold($('.ca-fold'));seal($('.ca-flap canvas'));stamp($('.ca-postmark'),id)
  G.ambient('paper')
  const open=()=>{
   if(turning||opened)return
   G.tone('paper',1.18,.66)
   if(G.reduced){read(id,0,true);return}
   turning=true
   page.classList.add('ca-open')
   later(()=>G.tone('paper',.81,.58),380)
   later(()=>{turning=false;read(id,0,true)},840)
  }
  $('.ca-envelope').onclick=open
  $('.ca-unfold').onclick=open
 }
 function fontSize(){
  page.style.setProperty('--ca-size',font*2+'px')
  $('.ca-size35').textContent=Math.round(parseFloat(getComputedStyle($('.ca-lines')).fontSize))+' px'
  for(const k of [-1,1])$('.ca-f'+(k===1?'up':'down')).disabled=k===1?font===3:font===-1
 }
 function read(newId,dir=1,update=true,restore=false){
  if(turning)return
  const old=opened
  if(old)progress()
  seenHere=false;sun?.clear();sun=null
  readSince=performance.now()
  id=mod(newId-1,count)+1;opened=true
  const v=current()
  if(update)G.set('shelf/'+id)
  page.classList.remove('ca-open');el.classList.add('ca-inked')
  const [bg,accent,night,post,sound]=palettes[v.place]||palettes.幕布林
  el.style.setProperty('--ca-ink',post)
  el.style.setProperty('--ca-background',bg)
  G.ambient(sound)
  if(dir)G.tone('paper',dir===1?.94:1.13,.6)
  const i=G.zones.findIndex(([label])=>label===v.place)
  page.innerHTML='<article class="ca-letter" aria-label="'+v.title+'">'+
   '<div class="ca-front"><button class="ca-pic" aria-label="翻到背面，看看'+v.cn+'的习惯" aria-pressed="false">'+
   '<span class="ca-print"><span class="ca-plate35"><img draggable="false" src="'+still(id)+'" alt="'+v.cn+' · '+v.title+'"></span></span>'+
   '<span class="ca-verso"><canvas aria-hidden="true"></canvas><span>'+v.habit+'</span><i>'+v.cn+'　'+v.en+'</i></span><i class="ca-curl" aria-hidden="true">'+G.icon('fold')+'</i></button>'+
   '<div class="ca-origin"><button class="ca-by">'+v.cn+' <i>'+v.en+'</i></button>'+
   '<button class="ca-locale">'+v.place+'</button></div></div>'+
   '<div class="ca-story"><header><h1 tabindex="-1">'+v.title+'</h1>'+
   '<div class="ca-typeset"><button type="button" class="ca-font35" aria-expanded="false" aria-controls="sizes35">字号</button><div id="sizes35" class="ca-scale35" hidden><button class="ca-fdown" aria-label="缩小字号">'+G.icon('minus')+'</button><span class="ca-size35" aria-live="polite"></span><button class="ca-fup" aria-label="放大字号">'+G.icon('plus')+'</button></div></div></header>'+
   '<div class="ca-lines"></div>'+
   '<div class="ca-letters"><a href="work/27/格鲁莫世界/index.html#ticket/'+v.id+'">写回信</a>'+
   '<button class="ca-send" aria-label="分享《'+v.title+'》">'+G.icon('share')+'</button></div></div>'+
   '<footer><button class="ca-prev" aria-label="上一篇">'+G.icon('prev')+'上一篇</button><span>'+String(id).padStart(2,'0')+' / '+count+'</span>'+
   '<button class="ca-next" aria-label="下一篇">下一篇'+G.icon('next')+'</button></footer></article>'
  $('.ca-lines').replaceChildren(...v.story.split('\n').map(s=>{const p=document.createElement('p');p.textContent=s;return p}))
  const actions=$('.ca-letters'),film=G.originFilm(v.id)
  const more=G.films.find(t=>t.actors.includes(v.id))
  $('.ca-send').append('分享故事')
  const end=document.createElement('div');end.className='last34'
  if(film){
   const resume=G.button('',()=>G.returnFilm(),'resume34')
   resume.innerHTML=G.icon('play')+'回到《'+film.title+'》'
   end.append(resume)
   $('.ca-letter').classList.add('ca-film35')
   actions.before(end)
  }else if(more)actions.append(G.link('看《'+more.title+'》','#shows/'+more.id,'ca-more35'))
  const pic=$('.ca-pic')
  if(v.id===11){sun=solarPrint(pic,$('.ca-print'));later(()=>sun?.check(),1860)}
  $('.ca-font35').onclick=()=>{
    if(!dismissSizes()){
      $('.ca-scale35').hidden=false
      $('.ca-font35').setAttribute('aria-expanded','true')
      $('.ca-font35').closest('header').classList.add('setting35')
    }
  }
  stamp($('.ca-verso canvas'),v.id)
  pic.onclick=()=>{
   const flipping=pic.getAttribute('aria-pressed')!=='true'
   pic.setAttribute('aria-pressed',String(flipping))
   pic.setAttribute('aria-label',flipping?v.habit+'  翻回插画':'翻到背面，看看'+v.cn+'的习惯')
   G.tone('paper',flipping?1.32:.86,.53)
   if(!flipping)later(()=>sun?.check(),560)
  }
  $('.ca-by').onclick=()=>G.detail(v.id)
  $('.ca-locale').onclick=()=>G.go('map/'+(i+1))
  $('.ca-send').onclick=()=>G.share('shelf/'+v.id,v.title)
  const resize=d=>{
   const y=page.getBoundingClientRect().top+14
   const all=[...page.querySelectorAll('.ca-lines p')]
   const item=all.find(p=>p.getBoundingClientRect().bottom>y)||all.at(-1)
   const b=item.getBoundingClientRect()
   const fraction=Math.min(1,Math.max(0,(y-b.top)/b.height)),old=page.scrollTop
   font=clip(font+d,-1,3);fontSize();keep('size',font)
   if(old>0&&b.top<=y){const now=item.getBoundingClientRect();page.scrollTop+=now.top-b.top+fraction*(now.height-b.height)}
   progress()
  }
  $('.ca-fup').onclick=()=>resize(1)
  $('.ca-fdown').onclick=()=>resize(-1)
  $('.ca-prev').onclick=()=>read(id-1,-1)
  $('.ca-next').onclick=()=>read(id+1)
  fontSize()
  if(update)deskNow()
  const y=restore||(!dir&&!old)?Number(saved('offset'+id,0))||0:0
  keep('page',id)
  const article=$('.ca-letter')
  // The page turns around the binding. The text remains whole and selectable.
  if(dir!==0){
   article.style.transformOrigin=dir>0?'7% 53%':'93% 53%'
   change(article,[{transform:'rotate('+dir*2.25+'deg) translateX('+dir*10+'%)',clipPath:'inset(0 '+(dir>0?'0 0 20%':'20% 0 0')+')'},{transform:'rotate(0) translateX(0)',clipPath:'inset(0 0 0 0)'}],465,G)
  }else if(!old)change(article,[{transform:'translateY(9%) rotate(3deg)'},{transform:'translateY(0) rotate(0)'}],505,G)
  page.scrollTo(0,y)
  later(()=>{if(article.isConnected){if(y)page.scrollTo(0,y);progress()}},150)
  later(()=>{if(article.isConnected&&!document.hidden)progress()},3000)
 }
 const index=indexDrawer(el,G,bag,true,()=>id,n=>read(n,1))
 G.localBack=()=>index.close()||dismissSizes(true)
 if(opened)read(id,0,false,true);else appear()
 watch($('.ca-desk'),deskNow)
 listen(document,'visibilitychange',()=>{if(!document.hidden)sun?.check()})
 listen(window,'resize',()=>{if(opened&&$('.ca-lines'))fontSize()})
 swipe(page,d=>{if(opened)read(id+d,d)},bag)
 listen(document,'keydown',e=>{
  if(document.querySelector('dialog[open]')||e.isComposing||e.altKey||e.metaKey||e.ctrlKey||e.defaultPrevented)return
  if($('.ca-font35[aria-expanded=true]'))return
  if(opened&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){
   const d=e.key==='ArrowRight'?1:-1;e.preventDefault();read(id+d,d)
  }
 })
 return ()=>{clearTimeout(hold);progress();sun?.clear();sun=null;index.restore();bag.release()}
}
})()

