(()=>{
'use strict'
const G=window.GR,I=G.inkIntro,{E,zig,rng,ring,fill}=I.BeamInk,{min,max,abs,cos,sin,PI}=Math
function edge(c,pts,width,col,k,grain=.12){
 c.save();c.globalAlpha=.89;zig(c,pts,width,col,k,grain);c.restore()
}
function point(c,x,y,r,tone,seed){
 let d=new Path2D()
 for(let i=0;i<10;i++){
   let a=i*.2*PI-1.22,r2=r*(i%2?.42:1);d[i?'lineTo':'moveTo'](x+r2*cos(a),y+r2*sin(a))
 }
 d.closePath();fill(c,d,tone,[x-r,y-r,2*r,2*r],-.9,seed,1.5)
}
// A small library of dry strokes. All immobile pigment is painted just once per change of view.
function surface(node,fn){
 const can=node.querySelector('.ink33'),w=node.offsetWidth,h=node.offsetHeight
 let z=min(1.65,window.devicePixelRatio||1,1850/max(w,h))
 can.width=w*z;can.height=h*z;let c=can.getContext('2d')
 c.scale(z,z);c.lineCap=c.lineJoin='round';fn(c,w,h)
}
function plains(c,w,h,color,light,seed,amount=1){
 c.fillStyle=color;c.fillRect(0,0,w,h)
 let r=rng(seed)
 c.save()
 for(let i=0;i<w*h/190*amount;i++){
   let x=r()*(w+150)-150,y=r()*(h+115),d=10+r()*153
   c.strokeStyle=light[i%light.length];c.lineWidth=r()*6+.5;c.globalAlpha=.016+r()*.088
   c.beginPath();c.moveTo(x,y);c.lineTo(x+d,y-d*.68+r()*10);c.stroke()
   c.lineWidth=.8;c.globalAlpha=.14;c.beginPath();c.moveTo(x,y);c.lineTo(x+r()*8,y-r()*6);c.stroke()
 }
 c.restore()
}
function grass(c,w,h,deep=0){
 let R=rng(2786),n=w/5
 c.save()
 for(let j of [-1,1]){
  c.save();c.translate(j===1?0:w,h);c.scale(j,1)
  for(let i=0;i<n*.38;i++){
   const x=w*.35*R(),p=(1-x/w*2.5),y=-h*(.135+R()*.285)*p
   const colors=deep?['#081d34','#0b323e','#07243c','#235051']:['#c04727','#9b3124','#dc5232','#b33923']
   const a=x+R()*65-30
   edge(c,[x,16,a,y*.64,a+R()*54-27,y],R()*17+7,colors[i%4],i,.08)
   if(i%2===1)edge(c,[x,14,a,y*.66],2,deep?'#3b7974':'#f5863a',i,.25)
  }
  c.restore()
 }
 c.restore()
}
const head=(node,cls,txt,fn)=>{let b=G.button(txt,fn,cls);node.append(b);return b}
function nav(node,k,label,fn){
 const b=head(node,'under33 '+k,'',fn);b.setAttribute('aria-label',label);b.innerHTML=G.icon(k);return b
}
function events(node,key,swipe){
 const ac=new AbortController(),s={signal:ac.signal}
 document.addEventListener('keydown',e=>{if(e.isComposing||e.keyCode===229||e.altKey||e.metaKey||e.ctrlKey||document.querySelector('dialog[open]')||e.defaultPrevented)return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();key(e.key==='ArrowLeft'?-1:1)}},s)
 let start,suppress=0
 node.addEventListener('click',e=>{if(performance.now()<suppress){suppress=0;e.stopImmediatePropagation()}},{capture:true,signal:ac.signal})
 if(swipe){
 node.addEventListener('pointerdown',e=>{start=[e.clientX,e.clientY]},s)
 node.addEventListener('pointerup',e=>{if(start&&abs(e.clientX-start[0])>60&&abs(e.clientY-start[1])<45){key(e.clientX<start[0]?1:-1);start=null;suppress=performance.now()+130}},s)
 }
 return ()=>ac.abort()
}
// The lower branch runs between the upper hooks. It never hangs off a painted object.
function row35(c,w,h,step,dim,rail){
 const left=w/2-step*.5,right=w/2+step*.5
 for(let x of [left,right]){
   const y=rail(x)-1,t=h*.377
   edge(c,[x,y,x+1,y*.37+t*.63,x,t],4,'#0d1b2c',76+x)
   edge(c,[x,y,x+.5,y*.37+t*.63,x,t],1.7,'#957d68',78+x)
   edge(c,[x-3,t-4,x+3,t,x-2,t+3],4,'#e1b369',87+x)
 }
 let pts=[]
 for(let i=0;i<35;i++){
  let u=i/34-.5,x=w*.5+u*(2*step+.86*dim),y=h*(.381-.022*(2*u)**2)
  pts.push(x,y)
 }
 edge(c,pts,6,'#14192b',620);edge(c,pts,3,'#a57349',621);edge(c,pts,1.1,'#ebbb6d',622)
}
function toyMoment35(i,c,k,still){
 c.clearRect(0,0,300,300)
 const p=(a,b)=>{let z=Math.max(0,Math.min(1,(k-a)/(b-a)));return z*z*(3-2*z)}
 const spring=(a,b,d,f)=>p(a,b)-p(d,f)
 const stroke=(xs,w,col,n=101)=>edge(c,xs,w,col,n,.074)
 const hit=still?0:spring(.024,.128,.205,.466)
 const pat=(x,y,r,color)=>{c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,2*PI);c.fill()}
 if(i===0){
  const moon=still?1:spring(0,.24,1.14,1.5)
  if(moon<=0)return
  // Nomi peeks through the gap in the moon.
  c.save();c.translate(206,155+21*(1-moon));c.globalAlpha=moon
  let ghost=new Path2D('M-44 39 Q-47 -51 -4 -57 Q42 -66 46 39 Q37 49 26 38 Q16 50 4 38 Q-4 48 -17 39 Q-26 50 -44 39Z')
  fill(c,ghost,['#f9d778','#f8da83','#ffeeb0'],[-47,-60,96,112],-1.26,715,1.85,.26)
  c.strokeStyle='#22263b';c.lineWidth=4;c.stroke(ghost)
  for(let x of [-21,0,21]){pat(x,-18,10,'#102641');pat(x,-18,7,'#fff1cd');if(x===-21)pat(x-3,-16,4,'#131c28');else stroke([x-4,-18,x,-14,x+4,-18],2.7,'#171d2a')}
  c.restore()
 }
 if(i===1&&hit>.002){
  // The right-hand brush stroke of 正 slips off, revealing its dry printed guide.
  c.save();c.beginPath();c.moveTo(150,104);c.lineTo(213,87);c.lineTo(228,115);c.lineTo(153,145);c.closePath();c.clip()
  stroke([156,124,190,111,222,99],51,'#ffebc6')
  stroke([155,124,187,110,204,104],4,'#b37851');c.restore()
  stroke([151+15*hit,123-16*hit,187+20*hit,111-6*hit,198+28*hit,106-23*hit],24,'#ac2515')
  stroke([151+15*hit,120-16*hit,187+20*hit,108-6*hit,198+28*hit,103-23*hit],14,'#d43720')
 }
 if(i===2&&k>=.025&&k<=.466&&!still){
  // Replace only the skin, leaving the old drum shell and rim intact.
  c.save()
  c.fillStyle='#fff0d4'
  const d=12*hit
  c.beginPath();c.ellipse(148,116,102,30,0,0,2*PI);c.fill()
  for(let x=0;x<15;x++)stroke([69+x*8,111,84+x*8,107],1.7,'#f2d8b4',461+x)
  const m=25*spring(0,.078,.096,.17),n=28*spring(.12,.2,.23,.35)
  for(let [x,y,a,b] of [[92,126+d-m,251,19],[197,122+d-n,33,19]]){
   stroke([x,y,a,b],15,'#3e1e19');stroke([x,y,a,b],7,'#c9611b')
   pat(x,y,14,'#2d2021');pat(x,y,9,'#db8532')
  }
  stroke([53,124,111,146+d,167,151+d*.52,235,135],4,'#58312c');c.restore()
 }
 if(i===3){
  const arm=still?1:spring(0,.226,1,.144+1.22)
  if(arm<=0)return
  const x=267,y=49,endX=268-56*arm,endY=183-9*arm
  stroke([x,y,256-17*arm,131,endX,endY],20,'#151723');stroke([x,y,256-17*arm,131,endX,endY],10,'#edb858')
  pat(x,y,22,'#1e1c29');pat(x,y,15,'#ffc969');pat(x,y,8,'#713626')
  stroke([endX-5,endY-6,endX-16,endY+9],29,'#3a2124');stroke([endX-5,endY-6,endX-16,endY+9],20,'#c83920')
 }
 if(i===5){
  c.fillStyle='#211926';c.beginPath();c.ellipse(148,172,64,63,0,0,PI*2);c.fill()
  const blink=still?0:spring(.105,.165,.276,.362)
  G.eyes(c,148,168,24,[-.42,.29],blink)
  if(blink>.74)for(let x of [122,174])stroke([x-17,166,x-4,174,x+7,173,x+17,166],6,'#ffedcc',x)
 }
}


G.rooms.play=(node,param,G)=>{
 node.innerHTML='<canvas class="ink33" aria-hidden="true"></canvas><canvas class="living33" aria-hidden="true"></canvas><div class="toybox33" role="group" aria-label="六件游乐场挂饰"></div><div class="go33"></div><div class="pick34">挑一件玩玩</div>'
 const painting=new Image()
 const from35=G.drum35
 const entry35=from35&&!G.reduced&&performance.now()-from35.stamp<1200?performance.now():-1e6
 G.drum35=null;let leaving35=false,delay35,peekAt=-1e4,visibleMask=-1
 const masks=[],prefetched=new Set()
 const warm=i=>{
   if(prefetched.has(i)||location.protocol==='file:'||navigator.connection?.saveData)return
   prefetched.add(i)
   const a=document.createElement('link');a.rel='prefetch';a.href=G.games[i][2];a.as='document';node.append(a)
 }
 node.classList.add('waiting34')
 painting.onload=()=>node.classList.remove('waiting34')
 painting.onerror=()=>node.classList.add('plain34')
 painting.src=new URL('art/river/toys.webp',document.baseURI).href
 const holder=node.querySelector('.toybox33'),launch=node.querySelector('.go33'),hint=node.querySelector('.pick34')
 const names=['月亮，借我一下','字跑了！','格鲁，别打拍子！','各响各的','还没落地','别眨眼！']
 const notes=['bell','paper','wood','clock','water','tap'],positions=[],targets=[],g=G.games
 const ix0=+param>=1&&+param<=6&&Number.isInteger(+param)?+param-1:-1
 let ix=ix0,peek=-1,touched=-1,drag={},hit=-1e4,pending,armed=-1,mask,stage,offered=-2
 const go=G.link('','#','punch33'),help=G.button('',()=>{let i=inspect();if(i>-1)G.share('play/'+(i+1),names[i])},'share33')
 help.innerHTML=G.icon('share');help.setAttribute('aria-label','分享这个游戏')
 launch.append(go,help)
 const clamp=(x,l=0,r=1)=>max(l,min(r,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)}
 const stop=()=>{clearTimeout(pending);armed=-1}
 const inspect=()=>peek>=0?peek:ix
 function ticket(i){
   if(offered===i)return
   offered=i;launch.hidden=i<0;hint.hidden=i>=0;help.hidden=i<0
   if(i<0)return
   go.setAttribute('aria-label','开玩 '+names[i]);go.innerHTML=names[i]+G.icon('play');go.href=g[i][2];if(positions[i])locate35(i,positions[i].x,positions[i].y,positions[i].d,0)
 }
 function locate35(i,u,v,d,ang){
   const tw=launch.offsetWidth,th=launch.offsetHeight,tx=clamp(u,tw/2+5,stage.w-tw/2-5)
   const above=stage.tall&&i>=3,pad=(.50+abs(sin(ang))*.15)*d+4
   const ty=above?v-pad-th:v+pad
   launch.dataset.above=String(above)
   launch.style.setProperty('--tip',Math.round(u-tx+tw*.5)+'px')
   launch.style.transform='translate('+Math.round(tx-tw/2)+'px,'+Math.round(ty)+'px) rotate('+((i%2?1:-1)*1.4)+'deg)'
 }
 function choose(i,play=false){
   const immediate=drag.quick&&drag.i===i
   stop();leaving35=true;ix=i;peek=-1;ticket(i);help.hidden=false
   G.set('play/'+(i+1));targets.forEach((b,j)=>b.setAttribute('aria-pressed',j===i?'true':'false'))
   if(!play)return
   G.tone(notes[i],[.75,1,1.15,1.22,1.48,1.73][i])
   warm(i)
   const open=()=>{stop();if(!node.isConnected||document.hidden||document.querySelector('dialog[open]'))return
    if(i===2){const rect=targets[i].getBoundingClientRect();try{sessionStorage.setItem('gr35.fromDrum',JSON.stringify({x:rect.left+rect.width/2,y:rect.top+rect.height/2,d:rect.width,stamp:Date.now()}))}catch{}}
    location.assign(g[i][2])
   }
   if(G.reduced||immediate){open();return}
   armed=i;pending=setTimeout(open,Math.max(40,470-(performance.now()-hit)))
 }
 function preview(i){
   clearTimeout(delay35)
   if(i!==peek){peek=i;peekAt=performance.now();ticket(inspect())}
 }
 function resize(){
   surface(node,(c,w,h)=>{
     const tall=w/h<1.05,row=tall?3:6,low=h<490
     const dim=max(44,min(w*(tall?.812:.824)/row,h*(tall?.138:low?.205:.226))),step=min(w*.93/row,dim*1.73)
     const rail=x=>h*((low?.125:.069)+sin(x/w*PI)*.044)
     const deck=x=>h*((tall?.838:.827)+.041*(x/w-.5)**2)
     stage={w,h,tall,low,deck,rail,dim}
     plains(c,w,h,'#153250',['#020e2b','#7ab7c7','#bed3d3'],342,.88)
     for(let j=0;j<2;j++){
       const pts=[],R=rng(21+j)
       for(let i=0;i<=50;i++){
        const x=w*i/50;pts.push(x,(j?deck:rail)(x)+R()*1.3)
       }
       const p='M-4 '+(j?h+3:-3)+' L'+pts.join(' ')+'H'+(w+4)+' V'+(j?h+3:-3)+'Z'
       fill(c,p,j?['#a22f27','#772132','#c3442d']:['#0f203a','#081b3d','#173a52'],[-4,j?h*.79:-3,w+8,h*.23],j?-1.34:-1.03,121+j,2,.19)
       edge(c,pts,6,'#331c2b',232+j);edge(c,pts,3,'#e9a655',236+j)
       if(j===1){
        for(let x=-8;x<w;x+=32+R()*25){
         const y=deck(x);edge(c,[x,y+7,x-3,y+h*.17],4+R()*4,'#802433',319+x)
         edge(c,[x+6,y+6,x+1,y+h*(.05+R()*.065)],1.8,'#cc5337',418+x)
        }
       }else for(let i=0;i<7;i++){let x=w*(i+1)/8;point(c,x,rail(x)-min(h*.028,19),4+R()*4,'gold',72+i)}
     }
     hint.style.top=deck(w/2)+max(9,h*.031)+'px'
     if(tall)row35(c,w,h,step,dim,rail)
     const R=rng(36)
     for(let j=0;j<w*.054;j++){
      let x=R()*w,y=(.166+.594*R())*h
      if(j%7===0)point(c,x,y,max(3.5,dim*.034),'chalk',j)
      else edge(c,[x,y,x+2,y+2],1.2+R()*2,'#cfbba8',j)
     }
     for(let i=0;i<6;i++){
      const x=w*.5+((i%row)-(row-1)/2)*step
      const y=h*(tall?(.234+Math.floor(i/row)*.263+(i%3===1?-.007:.006)):(low?.302:.319)+[.022,-.018,.014,.003,-.025,.031][i])
      const z=tall&&i>=3?h*(.381-.022*(2*(x-w*.5)/(2*step+.86*dim))**2):rail(x)
      positions[i]={x,y,z,d:dim}
      Object.assign(targets[i].style,{left:x-dim/2+'px',top:y-dim/2+'px',width:dim+'px',height:dim+'px'})
      {edge(c,[x-2,z-3,x+3,z,x,z+4],6,'#2b1c25',37+i);edge(c,[x-2,z-1,x+1,z+1],3,'#ffd480',67+i)}
     }
   })
 }
 for(let i=0;i<6;i++){
   const b=G.button('',null,'toy33')
   b.setAttribute('aria-label',names[i]);b.setAttribute('aria-pressed','false');targets.push(b)
   const sprite=G.el('i');sprite.style.backgroundPosition=(i%3)*50+'% '+Math.floor(i/3)*100+'%';b.append(sprite)
   const fallback=G.el('span','paper34',['借月亮','扶正字','敲小鼓','听唱片','吹泡泡','大合影'][i]);fallback.setAttribute('aria-hidden','true');b.append(fallback)
   if(i!==4){let lens=G.el('canvas');lens.width=lens.height=300;lens.setAttribute('aria-hidden','true');masks[i]=lens.getContext('2d');masks[i].lineCap=masks[i].lineJoin='round';b.append(lens)}
   holder.append(b)
   b.onpointerenter=e=>{if(e.pointerType==='mouse'&&touched<0&&armed<0)preview(i)}
   b.onpointerleave=e=>{if(e.pointerType==='mouse'&&touched<0&&armed<0&&peek===i&&!launch.contains(e.relatedTarget))delay35=setTimeout(()=>preview(-1),168)}
   b.onfocus=()=>{if(touched<0&&armed<0)preview(i)}
   b.onblur=e=>{if(touched<0&&armed<0&&peek===i&&!launch.contains(e.relatedTarget))preview(-1)}
   b.onpointerdown=e=>{
     if(touched!==-1||!e.isPrimary||e.button!==0)return
     const quick=armed===i;stop();warm(i)
     touched=i;hit=performance.now();preview(i)
     drag={quick,i,id:e.pointerId,x:e.clientX,y:e.clientY,v:0,distance:0}
     b.setPointerCapture(e.pointerId)
   }
   b.onpointermove=e=>{
     if(touched!==i||drag.id!==e.pointerId)return
     const d=e.clientX-drag.x
     drag.v=clamp(d/positions[i].d,-.72,.72)
     drag.distance=max(drag.distance,abs(d),abs(e.clientY-drag.y))
   }
   b.onpointerup=e=>{if(touched!==i||drag.id!==e.pointerId)return;touched=-1;choose(i,drag.distance<11)}
   b.onpointercancel=b.onlostpointercapture=()=>{if(touched===i){touched=-1;drag={};preview(-1);hit=-1e4}}
   b.onclick=e=>{if(e.detail===0&&!e.pointerType){drag={};hit=performance.now();choose(i,true)}}
 }
 if(ix>=0){choose(ix);if(matchMedia('(pointer:coarse)').matches)targets[ix].dataset.restore35='';targets[ix].focus({preventScroll:true})}else ticket(-1)
 if(entry35>0)node.classList.add('incoming35')
 const another=d=>{hit=performance.now();drag={};choose(inspect()<0?(d<0?5:0):(inspect()+d+6)%6);targets[ix].focus({preventScroll:true})}
 const clear=events(node,another,false),ro=new ResizeObserver(resize)
 const upDown=e=>{if(e.altKey||e.metaKey||e.ctrlKey||e.keyCode===229)return;targets.forEach(b=>delete b.dataset.restore35);if(e.defaultPrevented||document.querySelector('dialog[open]')||e.isComposing||!['ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();another((stage.tall?3:1)*(e.key==='ArrowDown'?1:-1))}
 document.addEventListener('keydown',upDown)
 resize();ro.observe(node);G.ambient('wood')
 head(node,'index33','游戏列表',()=>{stop();G.sheet('arcade');let view=document.querySelector('#view');view.append(G.el('h2','','游乐场'))
 for(let [t,,h] of g)view.append(G.link(t,h,'entry'))
 for(let [t,h] of [['林间乐团',G.wrap+'格鲁莫 · 林间乐团.html'],['倒片机',G.home+'cut'],['全部旧作',G.home+'play']])view.append(G.link(t,h,'entry'))
 })
 go.onclick=e=>{if(!e.ctrlKey&&!e.metaKey&&!e.altKey){e.preventDefault();hit=performance.now();choose(inspect(),true)}}
 launch.onpointerenter=()=>clearTimeout(delay35)
 launch.onfocusin=()=>clearTimeout(delay35)
 launch.onfocusout=launch.onpointerleave=e=>{if(touched<0&&armed<0&&!launch.contains(e.relatedTarget)&&!holder.contains(e.relatedTarget))delay35=setTimeout(()=>preview(-1),164)}
 function interrupt(e){if(!holder.contains(e.target)){stop();if(launch.contains(e.target)&&peek>=0)choose(peek)}}
 const back=()=>{stop();clearTimeout(delay35);drag={};touched=-1;peek=-1;hit=-1e4;ticket(ix)}
 const escape=e=>{if(armed>=0&&['Enter',' ','Tab'].includes(e.key)&&!holder.contains(e.target)&&!launch.contains(e.target))stop();if(e.key==='Escape'&&armed>=0){e.preventDefault();e.stopImmediatePropagation();back()}}
 document.addEventListener('pointerdown',interrupt,true);document.addEventListener('keydown',escape,true)
 window.addEventListener('pagehide',back);document.addEventListener('visibilitychange',back)
 const l=I.BeamLight.make()
 const clean=G.nursery(node,(c,w,h,t,sec)=>{
   if(w!==stage.w||h!==stage.h)resize()
   const {tall,low,deck,rail}=stage,tm=G.reduced?0:sec,dt=G.reduced?99:max(0,t-hit)*.001
   const beat=(a,b,p,q)=>ease((dt-a)/(b-a))-ease((dt-p)/(q-p))
   const sel=inspect(),acting=touched>=0?touched:ix,reveal=sel===acting
   const lift=beat(0,.19,.31,.58),shrug=beat(0,.087,.16,.39),pulse=beat(.08,.18,.23,.44)
   const straighten=acting===1?beat(.075,.278,.344,.531):0
   const reach=acting===1?beat(0,.077,.352,.528):0
   const age35=G.reduced||leaving35?1:clamp((t-entry35)/650),rest35=ease(age35/.635)
   if(age35===1&&node.classList.contains('incoming35'))node.classList.remove('incoming35')
   if(visibleMask!==sel){masks[visibleMask]?.clearRect(0,0,300,300);visibleMask=sel}
   const frame=[]
   for(let i=0;i<6;i++){
     const {x,y,d,z}=positions[i],on=sel===i,same=acting===i&&on
     const since=G.reduced?100:peek===i?Math.max(0,t-peekAt)*.001:same?dt:100
     const jig=on?sin(since*14)*Math.exp(-since*3.4):0
     const sway=G.reduced?0:same&&touched===i?drag.v:on?.32*jig:0
     let dx=clamp(sway*d*.35,d*.52-x,w-d*.52-x),dy=on?d*(.024+(i===4?.183:.046)*jig):0
     if(i===2&&age35<1){dx=(from35.x-x)*(1-rest35);dy=(from35.y-y)*(1-rest35)-sin(PI*Math.min(age35/.635,1))*h*.039}
     else if(i!==2&&age35<1)dy-=(1-ease((age35-.645-i*.018)/.265))*(y-z)*.71
     let u=x+dx,v=y+dy
     const ang=-sway*(i===1?.072:.28)+(i===1?-.075+.145*straighten:i===3&&same?.48*lift:0)
     const ctx=targets[i].style
     if(age35<1||ctx.opacity){ctx.opacity=i===2||age35===1?'':String(ease((age35-.645-i*.018)/.17))}
     const scale35=i===2&&age35<1?rest35+(1-rest35)*from35.d/d:1
     ctx.transform='translate('+dx+'px,'+dy+'px) rotate('+ang+'rad) scale('+scale35+')'
     let start=z
     const ay=[.435,.417,.221,.45,.45,.356][i]*d*scale35
     const ax=i===0?-.04*d:0
     let ex=u+ax*cos(ang)+ay*sin(ang),ey=v+ax*sin(ang)-ay*cos(ang)
     const pts=[x,start,x+(ex-x)*.4+.7,start*.5+ey*.5,ex,ey]
     c.save();if(i!==2&&age35<1)c.globalAlpha=ease((age35-.645-i*.018)/.17)
     if(i===2&&age35<1){pts[0]=u;pts[2]=u;pts[1]=Math.min(rail(u),ey-11);pts[3]=(pts[1]+ey)/2}
     if(ey>start||i===2){edge(c,pts,4,'#111b2f',117+i);edge(c,pts,2.1,on?'#ffcc5f':'#efcb94',17+i)
      edge(c,[ex-3,ey-1,ex,ey-5,ex+3,ey-2,ex+2,ey+4],3,'#dcad61',521+i)}
     c.restore()
     if(on){
       for(let j=0;j<9;j++){
        const a=j*PI/4.5+.21,r=d*.538
        if(abs(sin(a))>.78)continue
        edge(c,[u+cos(a)*r,v+sin(a)*r,u+cos(a)*(r+6+pulse*5),v+sin(a)*(r+6+pulse*5)],2.6,'#ffda77',37+j)
       }
       locate35(i,u,v,d,ang)
     }
     if(i===2)targets[i].classList.toggle('hit35',on&&!G.reduced&&since>=.025&&since<=.466)
     if(on&&masks[i]&&!node.classList.contains('waiting34'))toyMoment35(i,masks[i],since,G.reduced)
     frame.push({u,v,d})
   }
   const floor=deck(w/2)-3,size=min(tall?h*.231:low?h*.236:h*.284,w*.48),x=w/2,y=floor
   const act=reveal?acting:-1,catching=act===4?lift:0,snap=act===5?beat(0,.078,.365,.529):0,bang=act===2?shrug:0
   const rocking=act===3?sin(dt*11)*Math.exp(-dt*1.86):0
   const pull=act===1?straighten:0,sky=act===0?lift:0
   const look=sel>=0?G.look(frame[sel].u-x,frame[sel].v-y+size*.53):[.03,-.36]
   const lean=-.037+rocking*.129+snap*.037+bang*.052-sky*.052
   const lowPose=.13+bang*.79-snap*.13-sky*.1
   const hands=act===4?beat(.082,.214,.325,.515):0
   const far=[x+size*(-.295-.082*hands-.034*rocking),y-size*(.348+.20*sky+.11*beat(.066,.157,.2,.45)*(act===2)+.067*hands)]
   const near=[x+size*(.306+.13*catching+.072*reach+.022*rocking-.067*snap),y-size*(.316+.45*catching+.236*reach-.108*pull+.125*bang-.028*snap)]
   if(sky>.02)for(let i=0;i<12;i++){
     const a=i*PI/6,r=size*.128
     if(cos(a)>.7)continue
     const X=far[0],Y=far[1]+size*.25
     edge(c,[X+r*cos(a),Y+r*sin(a),X+(1+.53*sky)*r*cos(a),Y+(1+.53*sky)*r*sin(a)],1+sky*2,'#ffc052',132+i)
   }
   edge(c,[x-.264*size,y,x+.261*size,y],size*.037,'#0b2034',99)
   I.ger.draw(c,x,y,size,tm,{near,far,noLamp:false,lean,low:lowPose,gaze:look,
      swing:act===2?.48*beat(.09,.21,.24,.48):-.18*rocking-.08*sky,
      blink:max(bang*beat(.03,.075,.09,.16),max(0,1-abs(tm%5.4-4.1)*16))})
 },25)
 return ()=>{stop();clearTimeout(delay35);document.removeEventListener('keydown',upDown);node.classList.remove('incoming35','waiting34','plain34');painting.onload=painting.onerror=null;clean();clear();ro.disconnect();document.removeEventListener('pointerdown',interrupt,true);document.removeEventListener('keydown',escape,true);window.removeEventListener('pagehide',back);document.removeEventListener('visibilitychange',back)}
}
})();