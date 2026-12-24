(()=>{
'use strict'
const G=window.GR,I=G.inkIntro,{E,zig,rng,ring,fill}=I.BeamInk,{min,max,abs,cos,sin,PI}=Math
function edge(c,pts,width,col,k,grain=.12){
 c.save();c.globalAlpha=.89;zig(c,pts,width,col,k,grain);c.restore()
}
function surface(node,fn){
 const can=node.querySelector('.ink33'),w=node.offsetWidth,h=node.offsetHeight
 let z=min(1.65,window.devicePixelRatio||1,1850/max(w,h))
 can.width=w*z;can.height=h*z;let c=can.getContext('2d')
 c.scale(z,z);c.lineCap=c.lineJoin='round';fn(c,w,h)
}
const head=(node,cls,txt,fn)=>{let b=G.button(txt,fn,cls);node.append(b);return b}
function nav(node,k,label,fn){
 const b=head(node,'under33 '+k,'',fn);b.setAttribute('aria-label',label);b.innerHTML=G.icon(k);return b
}
// A painted reed grows out of one bank. It is an occluder, never opacity on the face.
let lastStraight35=-Infinity
function frond35(c,x,y,d,side,t,bright=false){
 const rand=rng(side<0?512:1482)
 c.save();c.translate(x,y);c.scale(side*d,d)
 for(let j=0;j<8;j++){
  const a=.21+rand()*.63,b=.09+rand()*.1,m=.065+rand()*.21
  const u0=.016*j,v=.015*rand(),stretch=1+.16*t
  const px=k=>u0+(a*k*k*.65+b*k+.12*k*t),py=k=>v+stretch*k*(a+.12+v)
  const meet=(k,off)=>[px(k)+m*off*Math.sin(PI*k)*.23,-py(k)+m*off*Math.sin(PI*k)*.062]
  const shape=[]
  for(let j=0;j<=14;j++)shape.push(...meet(j/14,-.98))
  for(let j=14;j>=0;j--)shape.push(...meet(j/14,.9))
  c.beginPath();for(let i=0;i<shape.length;i+=2)c.lineTo(shape[i],shape[i+1]);c.closePath()
  c.fillStyle=['#0d263b','#103d46','#0b4553','#115761'][j%4];c.fill()
  c.save();c.clip()
  for(let i=0;i<60;i++){
    const k=rand(),off=(rand()-.6)*2
    c.globalAlpha=rand()*.65+.21
    edge(c,[...meet(k,off),...meet(k+.031,off*.97),...meet(k+.054,off+.05)],(.25+rand())/d,i%14===0?'#e3c287':i%3===0?'#0c293f':'#3c826d',j*33+i,.09)
  }
  c.restore()
  edge(c,[...meet(.04,-.25),...meet(.26,-.25),...meet(.45,-.23),...meet(.78,-.2),...meet(.96,-.22)],1.1/d,bright&&j%3===1?'#e3ba6f':'#2d7769',j,.08)
 }
 c.restore()
}
function events(node,key,swipe){
 const ac=new AbortController(),s={signal:ac.signal}
 document.addEventListener('keydown',e=>{if(document.querySelector('dialog[open]')||e.defaultPrevented||e.isComposing||e.altKey||e.ctrlKey||e.metaKey)return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();key(e.key==='ArrowLeft'?-1:1)}},s)
 let start,suppress=0
 node.addEventListener('click',e=>{if(performance.now()<suppress){suppress=0;e.stopImmediatePropagation()}},{capture:true,signal:ac.signal})
 if(swipe){
 node.addEventListener('pointerdown',e=>{start=e.isPrimary&&e.button===0?[e.clientX,e.clientY]:null},s)
 node.addEventListener('pointercancel',()=>start=null,s)
 node.addEventListener('pointerup',e=>{if(start&&abs(e.clientX-start[0])>60&&abs(e.clientY-start[1])<45){key(e.clientX<start[0]?1:-1);suppress=performance.now()+310}start=null;},s)
 }
 return ()=>ac.abort()
}
G.rooms.cast=(node,param,G)=>{
 const {cove,rushes}=G.bank34
 node.innerHTML='<canvas aria-hidden="true" class="ink33"></canvas><canvas class="living33" aria-hidden="true"></canvas><canvas class="paw34" aria-hidden="true"></canvas>'
 const order=I.queue,ger=I.Sock20.make(),paw=node.querySelector('.paw34'),pc=paw.getContext('2d')
 let nudge=-1e6,portraitWidth=0,autoStraight=false
 let id=G.cast[+param-1]?.id||11,sign=0,zone=0,entered=0,poked=-1e6,clock=0,lastAim=-1e6,mx=0,my=0
 let flourish=true
 let x=0,y=0,dim=0,sz=1,W=0,H=0,tw=0,th=0,tY=0,dir=1,active=true
 const hit=head(node,'see33','',poke)
 const note=G.el('div','tag33');note.setAttribute('aria-live','polite');node.append(note)
 const name=G.button('',()=>G.detail(id));note.append(name)
 const caption=G.el('div','aside34');node.append(caption)
 const quote=G.el('p'),story=G.button('',()=>G.go('shelf/'+id),'story34'),movie=G.button('',()=>G.returnFilm(),'film34')
 caption.append(quote,story,movie)
 const roll=head(node,'index33','居民簿',()=>G.directory('居民',id))
 const prev=nav(node,'prev','前一位',()=>bind(-1)),next=nav(node,'next','后一位',()=>bind(1))
 const set=(k,v)=>node.style.setProperty('--'+k+'34',v+'px')
 const move=e=>{mx=e.clientX;my=e.clientY;lastAim=performance.now()}
 node.addEventListener('pointermove',move)
 function poke(){
  const t=performance.now()
  if(t-poked>2100&&t-poked<12500){G.detail(id);return}
  if(t-poked<470)return
  if(id===11&&t-entered>2480&&t-lastStraight35>90000&&!G.reduced){nudge=t;lastStraight35=t}
  poked=t
  G.tone(id===11?'paper':['wood','bell','step','clock','paper','tap','water'][id%7],.73+(id*3%13)*.05,.76)
  showCue()
 }
 function showCue(){
  quote.classList.add('said34')
  clearTimeout(clock);clock=setTimeout(()=>{if(active)quote.classList.remove('said34')},2450)
 }
 function resize(){
   const w=node.clientWidth,h=node.clientHeight
   if(!w||!h)return
   const side=w>h*1.25&&h<625,headRoom=Math.max(63,Math.min(h*.12,98))
   node.classList.toggle('side34',side)
   x=w*(side?.315:.5)
   dim=side?Math.min(h*.59,w*.36):Math.min(w*.746,h*.49,(h-212)/1.3)
   if(dim<155)dim=Math.max(Math.min(w*.59,h*.54),140)
   const ambient=side?0:Math.max(0,h-dim-285)
   y=side?h*.772:Math.round(headRoom+dim+ambient*.234)
   y=Math.min(y,h-(side?59:192))
   tw=Math.round(Math.max(149,Math.min(dim*.61,251)));th=Math.round(Math.max(48,Math.min(dim*.188,71)))
   tY=y+.027*dim
   set('x',x);set('y',y);set('dim',dim);set('tw',tw);set('th',th);set('tag',tY)
   set('text',side?h*.48:Math.round(y+dim*.045+th+Math.min(22,h*.026)))
   set('nav',y-dim*.51-23)
   const dx=side?Math.max(135,x-40):Math.min(w*.5-25,dim*.81)
   set('dx',dx)
   portraitWidth=Math.min(dim,Math.max(148,dx*2-51))
   Object.assign(hit.style,{left:(x-dim*.515)+'px',top:(y-dim*1.015)+'px',width:dim*1.03+'px',height:dim*1.02+'px'})
   if(W===w&&H===h&&dir===zone)return
   W=w;H=h;dir=zone
   sz=min(window.devicePixelRatio||1,2,2100/max(w,h))
   paw.width=Math.round(w*sz);paw.height=Math.round(h*sz)
   pc.setTransform(sz,0,0,sz,0,0)
   surface(node,(c,w,h)=>{
     const tones=[['#102850','#14417c','#fff0cc'],['#102d41','#105357','#ffdb8b'],['#1b214a','#423161','#ffca8c'],['#121d4b','#2c4d8a','#ffedbe'],['#102e44','#155065','#f5dd9c'],['#11254a','#274984','#ffdf92']][max(0,zone)]
     const radius=Math.min(w*.406,dim*.597),cy=y-dim*.476
     let R=rng(77)
     const moonX=x-.074*dim,moonY=cy-dim*.03
     cove(c,w,h,moonX,moonY,radius*.97,0,[['#f7bc59','#f5b963','#ffbd76','#e8b87e','#ffb854','#ffc86f'][max(0,zone)],'#cc7744','#ffe5a3'],tones)
     // The clearing has a gap on the left where Geruo put the lantern.
     // Keep it fixed when a lighter resident comes into the same seat.
     const l=rng(317)
     for(let j=0;j<2;j++){
        const side=j?1:-1
        for(let k=0;k<125;k++){
          const u=l(),p=(.074+u*.63)*dim
          const start=x+side*p,d=dim*(.074+u*.26+l()*.044),tilt=side*d*.53
          const xx=start+tilt, yy=y-d
          edge(c,[start,y-4,start+tilt*.31,y-d*.47,xx,yy],dim*(.017+l()*.035),['#163955','#19475a','#15344e','#0c3544'][k%4],k,.09)
          edge(c,[xx,yy,xx-tilt*.25,yy+d*.168],.7+l()*1.8,k%7?'#247264':'#81a477',k,.12)
        }
     }
     // The sweet patch of ground at the foot of each moon.
     const ground='M-8 '+(y-14)+'Q'+x+' '+(y-33)+' '+(w+15)+' '+(y-16)+'V'+(h+6)+'H-10Z'
     c.fillStyle='#0a2a3a';c.fill(new Path2D(ground))
     c.save()
     for(let j=0;j<w*(h-y)/106;j++){
      const a=w*R()-44,r=R()*51+4,b=y+R()*(h-y)
      c.globalAlpha=.17*R()+.07;c.strokeStyle=['#32696a','#062136','#11384c','#37777b'][j%4];c.lineWidth=R()*6+1
      c.beginPath();c.moveTo(a,b);c.lineTo(a+r,b-r*.23);c.stroke()
      c.strokeStyle='#9ab693';c.lineWidth=.8;c.beginPath();c.moveTo(a,b);c.lineTo(a+R()*8,b-1.5);c.stroke()
     }
     c.restore()
     for(let j=0;j<95;j++){
       let r=R()*dim*.57,off=R()*dim*.103
       edge(c,[x-r,y+off-dim*.036,x+r*.36,y+off-dim*.042,x+r,y+off-dim*.045],R()*3+.75,['#d18e43','#ffbe5c','#ffe09b','#be7c32'][j%4],j,.165)
     }
     rushes(c,w,h,.264)
     const spread=dim*.645
     frond35(c,x-spread,y+dim*.011,dim*.38,1,0,true)
     frond35(c,x+spread,y+dim*.011,dim*.35,-1,0,true)
   })
 }
 function bind(delta=0){
   id=order[(order.indexOf(id)+delta+order.length)%order.length]
   const resident=G.cast[id-1],{cn,en,place}=resident,film=G.originFilm?.(id)
   const at=performance.now()
   flourish=!delta||at-entered>430
   autoStraight=!delta&&id===11&&at-lastStraight35>90000&&!G.reduced
   nudge=-1e6;sign=delta;zone=G.zones.findIndex(z=>z[0]===place)
   entered=performance.now();poked=-1e6;lastAim=-1e6
   hit.setAttribute('aria-label','碰一碰'+cn)
   name.innerHTML='<b>'+cn+'</b><i>'+en+'</i>'+G.icon('next')
   name.setAttribute('aria-label',cn+' '+en+' 的档案')
   quote.textContent=I.cues[id];quote.classList.remove('said34')
   story.innerHTML='读'+cn+'的故事'+G.icon('next')
   movie.hidden=!film
   movie.textContent=film?'回看《'+film.title+'》':''
   prev.setAttribute('aria-label','上一位，'+G.cast[order[(order.indexOf(id)-1+order.length)%order.length]-1].cn)
   next.setAttribute('aria-label','下一位，'+G.cast[order[(order.indexOf(id)+1)%order.length]-1].cn)
   if(delta&&!G.reduced&&flourish)caption.animate([{transform:'translateX(calc(-50% + '+(delta*9)+'px))'},{transform:'translateX(-50%)'}],{duration:240,easing:'ease-out'})
   G.set('cast/'+id);if(delta)G.tone('wind',.86+id%7*.045)
   resize()
 }
 const mix=(a,b,k)=>a+(b-a)*k
 function ticket(c,t,clk,age,ms,gaze,blink){
   // The two motions share the same pivot. The free arm follows the rotating
   // paper corner, and lets go only after a tiny second correction.
   const u=G.reduced?6000:ms<3200?ms:autoStraight?age:6000
   if(autoStraight&&age>1770){lastStraight35=t;if(age>2460)autoStraight=false}
   const stamp=ms<3200
   const e=(a,b)=>E(u,a,b)
   const notice=e(310,434)-e(2010,2330)
   const reach=e(595,1100)-e(1770,2140),lean=e(520,940)-e(1840,2360)
   const force=1-e(1120,1480)-.131*(e(1280,1490)-e(1520,1700))+.034*(e(1810,1930)-e(1930,2080))
   const slip=e(1900,2190),lift=stamp?e(130,405):1
   const push=-dim*.058*(lift-slip)
   const tilt=(stamp?e(0,190):1)*force*(-.191)
   name.style.transform='translateY('+push+'px) rotate('+tilt+'rad)'
   const pivotY=tY+th/2+push
   const a=Math.cos(tilt),b=Math.sin(tilt)
   const contactX=x+tw*.37*a+th*.47*b,contactY=pivotY+tw*.37*b-th*.47*a
   const xx=mix(x+dim*.268,contactX,reach)
   const yy=mix(y-dim*.293,contactY-.028*dim,reach)-.034*dim*Math.sin(PI*reach)
   const aim=G.look(contactX-x-dim*.091,contactY-y+dim*.51)
   const focus=[mix(gaze[0],aim[0],notice),mix(gaze[1],aim[1],notice)]
   const opt={gaze:focus,blink,low:lean*.99,lean:.128*lean,far:[x-.312*dim,y-dim*(.322-.035*lean)],near:[xx,yy],swing:.065*(e(520,880)-e(880,1230))-.043*(e(1870,2160)-e(2160,2490))}
   ger.draw(c,x,y,dim,clk,opt)
   if(reach>.78){
     pc.save()
     pc.translate(xx,yy);pc.beginPath();pc.ellipse(0,0,.063*dim,.065*dim,0,0,2*PI);pc.clip()
     pc.drawImage(c.canvas,0,0,c.canvas.width,c.canvas.height,-xx,-yy,W,H)
     pc.restore()
   }
 }
 const exit=events(node,bind,true),ro=new ResizeObserver(resize)
 bind();ro.observe(node)
 G.ambient('night')
 const clean=G.nursery(node,(c,w,h,t,sec)=>{
   if(!dim)return
   const ms=t-poked,age=t-entered,dt=t-lastAim,clk=G.reduced?0:sec
   const jump=G.reduced||!flourish?1:E(age,0,345),blink=G.reduced?0:max(0,1-abs(age%5280-3380)*.0096)
   let gaze=dt<3100?G.look(mx-x,my-y+dim*.65):[.21,.24]
   if(id===11&&dt>=3100)gaze=[-.51,.6]
   pc.clearRect(0,0,w,h)
   c.save()
   if(sign&&jump<1)c.translate(sign*(1-jump)*dim*.163,0)
   for(let i=0;i<5;i++)edge(c,[x-dim*.22+i,y+i-2,x+dim*.03,y+i,x+dim*(.26+.032*sin(i)),y-1+i*.39],2.25,'#111d2f',36+i,.13)
   if(id===11)ticket(c,t,clk,age,t-nudge,gaze,blink)
   else{
     name.style.transform='rotate('+(sign*.012-.02)+'rad)'
     const motion=ms<2850?ms:!G.reduced&&dt>3100&&age>4900&&age<7430?age-4900:-1
     G.actorDraw(c,id,x,y,portraitWidth,dim,clk,G.reduced?(ms<2800?570:-1):motion,motion>=0?null:gaze,blink)
   }
   c.restore()
   if(sign&&jump<1){
     const u=(1-jump)
     frond35(c,x+sign*dim*(.645+.12*u),y+dim*.011,dim*(.36+.38*u),-sign,u,false)
   }
 },24)
 return ()=>{active=false;paw.width=paw.height=1;exit();clean();ro.disconnect();clearTimeout(clock);node.removeEventListener('pointermove',move)}
}
})()