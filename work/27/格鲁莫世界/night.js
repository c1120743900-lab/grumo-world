;(function(){
const id=s=>document.querySelector(s),assets='../../18/格鲁莫世界/assets/'
const shell=id('#main')
const chunk=(url,x,n,t,line)=>'<a class="scene21" href="'+url+'"><div><img src="'+assets+x+'" alt="'+n+'"></div><section><em>'+n+'</em><b>'+t+'</b><strong>'+line+'　↗</strong></section></a>'
function title(){
 return '<section id="lamp21"><div class="inside21">'+
 '<div class="voice21"><a href="#person/11" class="signed21"><i>格鲁　Geruo</i>　今夜的引座员</a>'+
 '<h1 aria-label="这张票，留给你。"><span>这</span><span>张</span><span>票</span><span>，</span><br><span>留</span><span>给</span><span>你</span><span>。</span></h1>'+
 '<div class="move21"><a href="#watch/pop" class="gMovie check21"><b>▶　看《别抬头》</b><small>32 秒</small></a><a href="还没落地.html" class="else21">给泡泡吹风 ↗</a></div></div>'+
 '<a class="art21 gMovie" href="#watch/pop" aria-label="从格鲁手里接过红票，播放《别抬头》"><canvas id="lampActor" width="1030" height="901"></canvas></a>'+
 '</div><div class="audience21"><canvas width="1760" height="138"></canvas><a href="#cast" class="crowd21"><span>拍张合影吧！</span>　→</a></div></section>'+
 '<section id="lobby21"><div><h2>散场后，<br><i>别急着走。</i></h2><a href="../打开小剧场.html">再看三部连映　▶</a></div><div class="browse21">'+
 chunk('#play','dusk/29.webp','动一动手','水里有人<br>等着你。','去玩一会儿')+
 chunk('#read/1','dusk/11.webp','从一张票说起','多出的票，<br>去了哪儿？','翻开第一篇')+
 chunk('#atlas','map.webp','地图上的六站','路过没睡的山，<br>记得轻一点。','挑个地方')+
 '</div><div class="moon21"><a href="#lamp/11">跟格鲁去串门　→</a><a href="../格鲁莫世界·别抬头.html#gift">带走手翻书《下一拍》　↓</a><a href="#cinema">全部动画　→</a></div></section>'
}
let finish=()=>{}
function decorate(){
 finish();finish=()=>{}
 const page=shell.dataset.page||document.body.dataset.place
 if(page==='home'){
   shell.innerHTML=title()
   finish=show()
 }else if(['cast','atlas','cinema'].includes(page)){
   const order={cast:['谁坐在','后排？','点一双眼睛，看看它是谁。','35 位邻居'],atlas:['带张票，','去远方。','六个地方。点一个名字，从那里读起。','从幕布林出发'],cinema:['趁灯还','亮着。','挑一张海报，看一场无对白的短片。','格鲁莫放映室']}[page]
   let target=shell.querySelector('.heading')
   if(target&&target.querySelector('h1')){
    target.classList.add('head21')
    target.querySelector('h1').innerHTML=order[0]+'<i>'+order[1]+'</i>'
    if(target.querySelector('p'))target.querySelector('p').textContent=order[2]
    if(target.querySelector('.eyebrow'))target.querySelector('.eyebrow').textContent=order[3]
   }
   if(page==='cinema'){
    let a=shell.querySelector('.data>.actions')
    if(a){
      let details=document.createElement('details');details.className='feature21'
      details.innerHTML='<summary>看特别放映　＋</summary>'
      a.after(details);details.append(a)
    }
   }
 }
}
function show(){
 const host=id('#lampActor'),c=host.getContext('2d'),r=host.parentElement,crowd=id('.audience21 canvas'),m=crowd.getContext('2d'),sky=id('#lamp21')
 const {fill,zig,shadow,sin,cos,E,bump,mark,ring,rng,PI}=BeamInk
 const G=Sock20.make(),still=matchMedia('(prefers-reduced-motion:reduce)').matches
 const ink='#161a21',cream='#fff0ce',bg=document.createElement('canvas')
 bg.width=host.width;bg.height=host.height
 const g=bg.getContext('2d'),gen=rng(161)
 g.lineCap=g.lineJoin=c.lineJoin=c.lineCap=m.lineCap=m.lineJoin='round'
 fill(g,ring(491,459,365,368,8),['#ffba45','#ffc952','#f6a633'],[88,53,806,795],-.79,106,0,1.32)
 for(let i=0;i<1160;i++){
   let a=gen()*PI*2,l=355+gen()*26,x=492+l*cos(a),y=455+l*sin(a)
   mark(g,x,y,x+gen()*32,y-24*gen(),gen()<.28?'#ffecb5a5':'#f8b13aa1',.9+gen()*5)
 }
 for(let i=0;i<112;i++){
    let x=gen()*1027,y=gen()*837
    if(Math.hypot(x-490,y-454)<398)continue
    let s=gen()*2
    mark(g,x,y,x+1,y-s,gen()<.45?'#ffe8bf':'#b5c7fb',1+gen()*4)
 }
 for(let [x,y,n] of [[131,160,28],[92,238,10],[808,103,18],[922,263,32],[903,705,22],[114,638,17],[992,410,10]]){
   g.save();g.translate(x,y);g.rotate(.12)
   zig(g,[0,-n,0,n],5,cream,41,.3);zig(g,[-n*.65,1,n*.65,-2],5,cream,42,.3);g.restore()
 }
 let xi=.7,yi=.42,tx,face,hover=0,time=0,request,last=0,on=true
 const eyes=[[99,64,26],[255,96,14],[385,53,21],[548,86,30],[676,57,19],[1100,68,21],[1250,51,27],[1438,93,18],[1653,65,27]]
 function back(t){
    m.clearRect(0,0,1760,138)
    for(let [j,[x,y,s]] of eyes.entries()){
      if(innerWidth<701&&j===2){x=444;y=61;s=17}
      if(innerWidth<701&&j===7){x=1324;y=92;s=16}
      if(innerWidth<701&&j===3){x=577;y=80;s=24}
      if(innerWidth<701&&j===6){x=1205;y=69;s=24}
      if(Math.abs(x-880)<(innerWidth<950?247:164))continue
      let blink=still?0:bump((t+.91*j)%6,3.5,3.6,3.66,3.8)
      for(let k=0;k<2;k++){
         let z=s*(k?1.04:1),a=x+(k?1:-1)*z*1.12,b=y+(k?j%2?-3:5:0)
         const u=face?face[0]*1760-a:845-a,w=face?face[1]*870-810-b:-320
         let angle=Math.atan2(w,u)
         m.save();m.translate(a,b);m.scale(1,1-.91*blink)
         m.fillStyle=cream;m.fill(ring(0,0,z*.9,z,1))
         m.fillStyle=ink;m.fill(ring(z*.45*cos(angle),z*.5*sin(angle),z*.42,z*.46,.5))
         m.restore()
      }
    }
 }
 function draw(t){
   c.clearRect(0,0,1030,901);c.drawImage(bg,0,0)
   const f=t%8.5,v=still?1:E(t,.1,1.13),k=still?0:E(f,3.4,3.92)-E(f,4.3,4.92)
   let look=tx?Math.atan2(tx[1]-416,tx[0]-491):.55-.98*(E(f,2.35,2.63)-E(f,5.76,5.98))
   xi+=.58*(cos(look)*.87-xi);yi+=.58*(sin(look)*.87-yi)
   hover+=.4*((tx&&tx[0]>0&&tx[1]>0&&tx[1]<901?1:0)-hover)
   const end=[629+90*v+44*hover,590-96*v-15*k-17*hover]
   shadow(c,435,825,232,23,t,.86)
   G.draw(c,418,822,747,t,{near:end,far:[184,586],lean:.083-.054*v+.039*hover,gaze:[xi,yi],swing:.038*(1-v),blink:still?0:bump(f,2.14,2.24,2.31,2.48)+bump(f,6.6,6.71,6.73,6.84)})
   c.save();c.translate(end[0],end[1]);c.rotate(-.14-.08*k-.16*(1-v)-.035*hover);c.translate(25,-44)
   const d='M-37 -76L183 -73Q184 -60 197 -58L197 43Q182 43 179 60L-41 60Q-43 49 -59 48L-58 -59Q-42 -59 -37 -76Z'
   fill(c,d,['#ea4226','#ce361e','#ff5b2d'],[-62,-84,276,161],-.72,336,5,.9,'#3a1d19')
   for(let i=0;i<8;i++)zig(c,[116,-65+15*i,115,-59+15*i],3,cream,105+i,.13)
   for(let i=0;i<3;i++)zig(c,[138,-36+i*29,164,-37+i*29],7,cream,128+i,.13)
   fill(c,ring(32,-8,43,44,1.6),['#ffefcf','#ffe9c5','#ffedbe'],[-16,-56,97,102],-.8,39,0,.8)
   fill(c,'M19 -34L60 -8L19 19Z',['#152746','#173459','#1d394d'],[17,-35,49,59],-.35,90,2,.9,ink)
   fill(c,'M-72 21Q-32 13 -19 24Q-5 39 -19 56Q-35 67 -75 61Z',['#211f1e','#1a1b1a','#28231e'],[-80,12,80,55],.2,385,0,1)
   for(let i=0;i<14;i++)mark(c,-66,26+2*i,-21-i,29+i*2,i%3?'#241f19':'#ffe3ac80',1.5)
   if(hover>.2||k>.22){
     c.globalAlpha=Math.max(hover,k)
     for(let i=0;i<3;i++)zig(c,[214,-18+i*22,236+(i===1?12:0),-30+i*31],6,cream,327+i,.27)
   }
   c.restore();back(t)
 }
 function tick(ms){
    if(ms-last>76){time+=last?Math.min(130,ms-last)/1e3:0;draw(time);last=ms}
    request=requestAnimationFrame(tick)
 }
 function sync(){cancelAnimationFrame(request);if(!still&&!document.hidden&&on){last=0;request=requestAnimationFrame(tick)}}
 let io=new IntersectionObserver(([k])=>{on=k.isIntersecting;sync()})
 io.observe(sky)
 sky.onpointermove=e=>{
   if(e.pointerType!=='mouse'||still)return
   let a=host.getBoundingClientRect(),b=sky.getBoundingClientRect()
   tx=[(e.clientX-a.x)/a.width*host.width,(e.clientY-a.y)/a.height*host.height]
   face=[(e.clientX-b.x)/b.width,(e.clientY-b.y)/b.height]
 }
 sky.onpointerleave=()=>face=tx=null
 document.addEventListener('visibilitychange',sync)
 draw(0);sync()
 return ()=>{on=false;io.disconnect();cancelAnimationFrame(request);document.removeEventListener('visibilitychange',sync)}
}
'use strict'
;
const LensBlink=(()=>{
  const pi=Math.PI,tau=pi*2,{sin,cos,hypot}=Math
  const ink='#231d1b',cream='#ffedc8',ocher='#ff8610',sea='#154881',pine='#186956',vermilion='#d73627',skin='#ff7963'
  const clamp=t=>Math.min(1,Math.max(0,t)),smooth=x=>{x=clamp(x);return x*x*(3-2*x)}
  const tween=(x,a,b)=>smooth((x-a)/(b-a))
  function at(t,A){let i=0;while(i<A.length&&A[i][0]<t)i++;if(i===0)return A[0].slice(1)
    if(i>=A.length)return A[A.length-1].slice(1)
    return A[i].slice(1).map((v,j)=>A[i-1][j+1]+(v-A[i-1][j+1])*tween(t,A[i-1][0],A[i][0]))
  }
  const range=(t,a,b,c,d)=>tween(t,a,b)*(1-tween(t,c,d))
  function rng(n){return ()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)}
  function plate(w,h,fn){
    const el=document.createElement('canvas');el.width=w*1.5;el.height=h*1.5
    const c=el.getContext('2d');c.scale(1.5,1.5);c.lineCap='round';c.lineJoin='round';fn(c)
    return (ctx,x=0,y=0)=>ctx.drawImage(el,x,y,w,h)
  }
  function mark(c,x,y,X,Y,color,w){
    c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=color;c.lineWidth=w;c.stroke()
  }
  function oil(c,path,base,dark,light,x,y,w,h,angle,seed=199,pressure=1){
    const r=rng(seed),u=cos(angle),v=sin(angle)
    c.save();c.fillStyle=base;c.fill(path);c.clip(path)
    const area=w*h
    for(let i=0;i<area*.0021;i++){
      const a=x+w*r(),b=y+h*r(),l=10+r()*60,dx=u*l+5*r(),dy=v*l-5*r()
      c.globalAlpha=.095+.35*r()
      mark(c,a,b,a+dx,b+dy,r()>.55?dark:light,1+r()*6)
      c.globalAlpha=.25;mark(c,a+2,b,a+dx+1,b+dy,light,1.2)
    }
    for(let i=0;i<area*.018*pressure;i++){
      let a=x+w*r(),b=y+h*r(),l=1.2+r()**2*25,dx=(u+r()*.22-.11)*l,dy=(v+r()*.2-.1)*l
      c.globalAlpha=.28+r()*.62
      mark(c,a,b,a+dx,b+dy,r()<.2?dark:r()>.68?light:base,.65+r()*1.45)
    }
    for(let i=0;i<area*.042*pressure;i++){
      const a=x+w*r(),b=y+h*r(),l=r()**2*6+.28
      c.globalAlpha=.26+r()*.72
      mark(c,a,b,a+u*l+r()-.5,b+v*l+r()-.5,cream,.4+1.32*r())
    }
    c.restore()
  }
  function black(c,p,w=4,col=ink){
    c.save();c.strokeStyle=col;c.lineJoin=c.lineCap='round';c.lineWidth=w;c.stroke(p)
    c.translate(1.4,-.9);c.setLineDash([8.3,3.2,5,2.1,12,5]);c.lineWidth=w*.45;c.stroke(p)
    c.translate(-2.9,2.1);c.setLineDash([3.5,4.2,8,3.2]);c.lineWidth=w*.35;c.stroke(p)
    c.restore()
  }
  function ring(x,y,a,b,n=.8){
    const p=new Path2D()
    for(let i=0;i<=72;i++){const t=tau*i/72,u=n*(sin(t*15)*.5+cos(9*t)*.34+cos(4*t+1)*.8)
      p.lineTo(x+(a+u)*cos(t),y+(b+u)*sin(t))}
    p.closePath();return p
  }
  return {brush:{oil,black,mark,rng,ring}} })()
;
const LostArt=(()=>{
 const {oil,black,mark,ring,rng}=LensBlink.brush,{sin,cos,PI}=Math
 const paper='#fff0ca',deep='#132943',ink='#241d1c',night='#133c62',light='#ffdfa0'
 const C={
  coral:['#fb7968','#d44c42','#ff9888'],gold:['#fcb52c','#df810f','#ffcd55'],
  orange:['#fa8512','#db480d','#ffc140'],ice:['#ff941f','#e15119','#ffc339'],
  chalk:['#ffefc4','#f1ce8e','#fff4cf'],red:['#de3422','#ba201c','#ff6655'],
  blue:['#17489e','#0e2b5d','#2678b0'],pine:['#1f6652','#123d35','#3c9474'],
  teal:['#245253','#0e3747','#39807b'],sky:['#89aeaa','#4b8294','#a2c6bd'],
  navy:['#163862','#0f2548','#385982'],bark:['#734834','#493123','#996443'],
  wood:['#db9044','#a56430','#f6bf63'],char:['#282422','#1b2027','#473633']
 }
 function plate(w,h,draw,scale=1.5){
  const el=document.createElement('canvas');el.width=Math.ceil(w*scale);el.height=Math.ceil(h*scale)
  const c=el.getContext('2d');c.scale(scale,scale);c.lineCap=c.lineJoin='round';draw(c)
  const put=(g,x=0,y=0,W=w,H=h)=>g.drawImage(el,x,y,W,H)
  put.canvas=el;return put
 }
 function path(d){return typeof d==='string'?new Path2D(d):d}
 function flat(c,d,fill=ink,size=0,col=ink){const p=path(d);c.fillStyle=fill;c.fill(p);if(size)black(c,p,size,col)}
 function line(c,d,n=3,col=ink){black(c,path(d),n,col)}
 function fill(c,d,key,box,angle=-1.25,seed=41,weight=4,pr=1.15,col=ink){
   const p=path(d);oil(c,p,...(C[key]||key),...box,angle,seed,pr)
   if(weight)black(c,p,weight,col)
   return p
 }
 function eye(c,x,y,r,dx,dy,close=0){
   c.save();c.translate(x,y)
   const p=ring(0,0,r,r*.99,r*.023)
   flat(c,p,paper,Math.max(2,r*.092))
   c.save();c.clip(p)
   if(close<.7){
    const m=Math.max(1,Math.hypot(dx,dy))
    c.translate(dx*r*.594/m,dy*r*.594/m)
    flat(c,ring(0,0,r*.348,r*.387*Math.max(.08,1-close*1.3),.48),ink)
   }else{
    const d=new Path2D();d.moveTo(-r*.61,-.06*r);d.quadraticCurveTo(0,.6*r,.62*r,-.04*r)
    line(c,d,Math.max(2,r*.097))
   }
   c.restore();c.restore()
 }
 return {eye,fill,flat,line,ink,paper,deep,night,light,C,plate} })()
;

const BeamInk=(()=>{
 const {plate,fill,flat,line,ink,paper}=LostArt,{rng,ring,mark,black,oil}=LensBlink.brush
 const {PI,sin,cos,min,max,abs,floor,hypot}=Math
 const sat=x=>min(1,max(x,0)),mix=(a,b,p)=>a+(b-a)*p,s=x=>(x=sat(x),x*x*(3-2*x)),E=(t,a,b)=>s((t-a)/(b-a)),bump=(t,a,b,c,d)=>E(t,a,b)-E(t,c,d),wave=(t,a,b)=>sin(PI*sat((t-a)/(b-a)))
 function K(t,p){
   if(t<=p[0])return p[1]
   for(let i=2;i<p.length;i+=2)if(t<=p[i])return mix(p[i-1],p[i+1],E(t,p[i-2],p[i]))
   return p.at(-1)
 }
 function path(t,p,how=E){
   let j=1;while(j<p.length&&t>p[j][0])j++
   if(j>=p.length)return p.at(-1).slice(1)
   const a=p[j-1],b=p[j],u=how(t,a[0],b[0])
   return b.slice(1).map((v,i)=>mix(a[i+1],v,u))
 }
 const phase=t=>[0,1,3,2,1,0,2,3,1,3,0][floor(t*7)%11]||0
 function splinter(c,seed,x,y,w,h,n,col,b=2,theta=-.7,len=7){
   const r=rng(seed)
   for(let i=0;i<n;i++){
     let a=x+r()*w,f=y+r()*h,m=theta+r()*.48-.24,k=.25+len*r()**2
     mark(c,a,f,a+cos(m)*k,f+sin(m)*k,col[floor(r()*col.length)],b*(.17+.9*r()))
   }
 }
 function zig(c,pts,size=3,col=ink,seed=1,breaks=.04){
   const r=rng(seed)
   for(let i=2;i<pts.length;i+=2){
     const x=pts[i-2],y=pts[i-1],u=pts[i]-x,v=pts[i+1]-y
     let j=x,k=y
     const n=Math.ceil(hypot(u,v)/(5+size))
     for(let q=1;q<=n;q++){
       const a=x+u*q/n+size*(r()-.5)*.7,b=y+v*q/n+size*(r()-.5)*.7
       if(r()>=breaks)mark(c,j,k,a,b,col,size*(r()*.44+.71));j=a;k=b
     }
   }
 }
 function shadow(c,x,y,w,h,t,intensity=1){
   c.save();c.translate(x,y);c.scale(w/100,h/15);c.globalAlpha*=intensity
   const r=rng(153)
   for(let i=0;i<64;i++){
     const a=r()*2-1,v=95*(1-a*a),b=v*(-1.04+2*r())
     mark(c,b,16*a,min(v,b+12+r()*84),16*a+r()*3-1.4,['#442e4c4d','#402e4f99','#1f294f90','#36305089'][i%4],r()*3+1)
   }
   splinter(c,100+phase(t),-100,-12,180,25,58,['#33234977','#29224188','#4b385588'],1.8,.01,33)
   c.restore()
 }
 function gleam(c,x,y,w,h,color='#fff1c7'){
   flat(c,'M'+x+' '+(y-h)+'q'+w*.07+' '+(h*1.04)+' '+w+' '+h+'q'+(-w)+' '+h*.11+' '+(-w)+' '+h+'q'+(-w*.04)+' '+(-h)+' '+(-w)+' '+(-h)+'q'+w+' '+(-h*.02)+' '+w+' '+(-h)+'Z',color)
 }
 return {plate,fill,flat,line,ink,paper,rng,ring,mark,black,oil,PI,sin,cos,min,max,abs,floor,hypot,sat,mix,s,E,bump,wave,K,path,phase,splinter,zig,shadow,gleam}
})()

;

const BeamBlack=(()=>{
'use strict'
const {rng:rnd}=LensBlink.brush, {plate}=LostArt
const {min,max,abs,sqrt,hypot,sin,cos,PI,floor,round,pow}=Math
const H=535,X=182,Y=553, ink='#171916',pap='#fbeecd'
const clamp=x=>min(1,max(0,x))
const eas=x=>(x=clamp(x),x*x*(3-2*x))
const lerp=(a,b,u)=>a+(b-a)*u
const mix=(a,b,u)=>[lerp(a[0],b[0],u),lerp(a[1],b[1],u)]
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]]
const spin=(x,y,k)=>[x*cos(k)-y*sin(k),x*sin(k)+y*cos(k)]
const phase=f=>[0,1,2,3,1,0,2,0,3,2,1,3,0,1,2,0,2,3,1][floor((f||0)/3)%19]||0
const line=(c,p,style,w)=>{c.strokeStyle=style;c.lineWidth=w;c.stroke(p)}
const fill=(c,p,col)=>{c.fillStyle=col;c.fill(p)}
const sweep=(p,d)=>{p.moveTo(...d[0]);for(let j=1;j<d.length;j++)p.lineTo(...d[j])}
function at(c,x,y,k){c.save();c.lineCap=c.lineJoin='round';c.translate(x,y);c.scale(k,k)}
function cubic(a,b,c,d,t){
  const f=1-t
  return [0,1].map(i=>f*f*f*a[i]+3*f*f*t*b[i]+3*f*t*t*c[i]+t*t*t*d[i])
}
function oval(x,y,a,b,t=0){
 const d=new Path2D()
 d.ellipse(x,y,a,b,t,0,2*PI)
 return d
}

// A single ground reference. The top of the skull, both horns and the eyes
// move on one arc; only the lower coat bunches as the knees take the weight.
function geometry(x,y,h,o){
 const k=h/H
 const world=([u,v])=>[x+(u-X)*k,y+(v-Y)*k]
 const local=([u,v])=>[(u-x)/k+X,(v-y)/k+Y]
 const sit=clamp(o.sit||0),low=clamp(o.low||0)*(1-sit),rest=clamp(o.rest||0)
 const angle=o.lean||0,step=o.step||0,walk=clamp(o.walk||0)*(1-sit)
 // Each leftward advance starts with the far foot. While its partner travels,
 // the planted sole compensates the full translation of the torso. The short
 // retreat just before sitting has independent timing and a lower toe arc.
 const u=step/(2*PI)-floor(step/(2*PI)),v=clamp(o.shuffle||0)
 const gain=min(1,walk/max(.0001,min(1,2*sin(PI*u))))
 const a=(o.pace??(85*h/504))/k,ds=(o.slide??(50*h/504))/k
 const wave=sin(step)*gain+.56*sin(2*PI*v)
 const retreat=v*(1-v)*4
 const bob=-.012*H*abs(wave),shift=H*(-.04*sit)
 const drop=H*(.15*low+.20*sit)+bob
 const pivot=Y-H*.38,ca=cos(angle),sa=sin(angle)
 function spine(u,v){
   const blend=eas((v-255)/260)
   const upX=u-211+.022*H,upY=v-pivot
   const shoulderX=upX*ca-upY*sa
   const shoulderY=pivot+upX*sa+upY*ca+drop
   const hipX=(u-X)*(.97+.06*low+.09*sit)+3*sit
   const floorPad=sit*(39-.84*max(0,v-507)+1.33*sin(u*.073))
   const hipY=v+14*low+floorPad+.35*bob
   return [X+shift+lerp(shoulderX,hipX,blend),lerp(shoulderY,hipY,blend)]
 }
 const shoulder=[spine(94,245),spine(272,243)]
 const foot=(i)=>{
   const side=i?1:-1
   const gait=(z,d)=>clamp(2*z-(d>=0?i:1-i))
   const stepA=gait(u,a),stepB=gait(v,ds)
   const footTravel=a*(u-eas(stepA))*gain+ds*(v-eas(stepB))
   const up=.041*gain*sin(PI*stepA)**2+.023*sin(PI*stepB)**2
   const seated=i?clamp(sit*1.13):clamp((sit-.085)/.915)
   return [X+footTravel+H*lerp(side*.115,i?.292:.107,seated),
           Y-H*(lerp(.029,i?.059:.055,sit)+up+(i?.072:0)*(o.resist||0))]
 }
 const feet=[foot(0),foot(1)]
 // Cold foot. Positive pressure lifts the toe around a planted heel, negative
 // pressure presses the wool into the board. The joint never crosses the floor.
 const chill=sit*max(-1,min(1,o.chill||0))
 const roll=1+.102*min(0,chill),w=43.5,b=-feet[1][1]+Y-1.6
 const raised=11*max(0,chill)/k
 let tilt=0
 for(let i=0;i<3;i++)tilt=-Math.asin(min(.27,(raised+.21*b*(1-cos(tilt)))/(2*w)))
 const warm=(u,v)=>add(feet[1],add([-w,b],spin(u+w,(v-b)*roll,tilt)))
 const pad=warm(0,0),toe=warm(w,b*.79)
 // The soft elbow is not a finger. Its entire moving pad meets the given point.
 const free=(i)=>{
   const side=i?1:-1
   const p=shoulder[i]
   const dx=side*.258*H*(1-.65*low)-22*side*wave
   const px=X+dx+.6*(p[0]-(i?255:77))
   const py=min(Y-46,Y-.285*H+.7*drop+abs(wave)*11+retreat*4)
   return [lerp(px,X+H*(i?.158:-.257),sit),lerp(py,Y-H*(i?.207-.044*rest:.134),sit)]
 }
 const hand=[o.far?local(o.far):free(0),o.near?local(o.near):free(1)]
 return {k,world,local,spine,shoulder,hand,feet,pad,toe,tilt,roll,angle,sit,low,walk,wave,rest}
}
function measure(x,y,h,o={}){
 const G=geometry(x,y,h,o),{spine:S,world:W,hand,feet,shoulder}=G
 return {eyes:W(S(211,178)),near:W(hand[1]),far:W(hand[0]),nearFoot:W(G.pad),nearToe:W(G.toe),farFoot:W(feet[0]),
         nearRoot:W(shoulder[1]),farRoot:W(shoulder[0]),farHorn:W(S(170,19)),nearHorn:W(S(282,22))}
}
// Draw the repeated pigment along each hair. The underdrawing stays
// registered while a minority of short paper breaks switch every 3 frames.
function fibres(c,trail,count,seed,ph,light=1){
 const r=rnd(seed),b=rnd(seed+114+ph*2357)
 const s=rnd(seed+394),r3=rnd(seed+794+ph*883)
 const paths=Array.from({length:18},()=>new Path2D())
 const swatches=['#141512','#262521','#121519','#302c23','#0d100f','#393631b5','#090c0ea0','#fff5d494','#fff0cde8','#fff9db75','#fff0ccce','#eeddb498','#fff8d382','#faeec565','#fff4d180','#15141088','#0d0e0fea','#fff4d391']
 const widths=[7.1,5.2,4.4,3.2,2.5,1.53,1.28,1.63,1.82,1.08,1.43,1.54,.92,.86,1.02,1.45,1.72,1.05]
 for(let i=0;i<count;i++){
   const a=trail(r,i),n=i%7
   const q=paths[n]
   q.moveTo(...a[0]);q.bezierCurveTo(...a[1],...a[2],...a[3])
   // A thin streak splits at the tooth of the paper. Breaks stay with
   // their parent stroke during rotation of the shoulders.
   const marks=1+(i%3)
   for(let j=0;j<marks;j++){
     const u=r()*.94
     if(r()>light)continue
     const t=(i%6===0||i%19===1)?b:r,dx=(t()-.5)*3.9
     const l=min(.98,u+.009+t()**2*.09)
     const p=cubic(...a,u),e=cubic(...a,l)
     const d=paths[7+(i*2+j)%6]
     d.moveTo(p[0]+dx,p[1]);d.lineTo(e[0]+dx+(t()-.5)*.88,e[1])
     if(j===0&&t()>.49){
       const w=cubic(...a,l+.019),z=cubic(...a,l+.025+t()*.027)
       d.moveTo(w[0]+dx,w[1]);d.lineTo(z[0]+dx,z[1])
     }
   }
   // Catch the paper tooth on the two outer edges of each streak.
   for(let m=0;m<5;m++){
     const e=m===4?r3:s,u=e()*.975
     const p=cubic(...a,u),z=cubic(...a,u+.006+.0005*m+e()*.011)
     const off=(e()-.5)*6.2
     const g=paths[13+(m%5)]
     g.moveTo(p[0]+off,p[1])
     g.lineTo(z[0]+off+(e()-.5)*.75,z[1])
   }
 }
 for(let i=0;i<paths.length;i++)line(c,paths[i],swatches[i],widths[i])
}
// A hairline that has worn through on one side, with a second registration.
function trace(c,points,col=ink,w=4,seed=8,broken=.72){
 const r=rnd(seed),p=new Path2D(),over=new Path2D(),scrape=new Path2D()
 sweep(p,points);line(c,p,col,w)
 for(let j=1;j<points.length;j++){
   const a=points[j-1],b=points[j],dx=b[0]-a[0],dy=b[1]-a[1]
   const len=hypot(dx,dy),n=round(len*.82)
   for(let i=0;i<n;i++){
     const u=r(),v=min(1,u+(.7+4.8*r())/max(len,.1)),x=a[0]+u*dx,y=a[1]+u*dy
     const dist=(r()-.5)*(w+1.9),lx=dist*dy/len,ly=-dist*dx/len
     const s=r()<.20&&r()<broken?scrape:over
     s.moveTo(x+lx,y+ly)
     s.lineTo(x+lx+dx*(v-u)+r()*.7-.35,y+ly+dy*(v-u)+r()*.7-.35)
   }
 }
 line(c,over,col,1.38);line(c,scrape,'#fff1c48b',.95)
}
function rim(c,bez,w=4,col=ink,seed=29){
 const p=[]
 for(let i=0;i<=16;i++)p.push(cubic(...bez,i/16))
 trace(c,p,col,w,seed)
}
function border(c,box,w,seed=204,col=ink){
 trace(c,box.concat([box[0]]),col,w,seed)
}
function fleck(c,p,col,box,seed,n=110,len=10,tilt=-.22,width=.96){
 c.save();c.clip(p)
 const r=rnd(seed),q=new Path2D()
 for(let i=0;i<n;i++){
   const x=box[0]+box[2]*r(),y=box[1]+box[3]*r()
   const l=.3+len*r()**2
   q.moveTo(x,y);q.lineTo(x+l*(tilt+r()*.36-.18),y+l)
 }
 line(c,q,col,width)
 c.restore()
}
function horn(c,side){
 const B=side?[[220,137],[227,78],[248,31],[282,22],[261,67],[262,104],[260,144]]:
 [[122,143],[108,89],[138,29],[170,19],[149,60],[149,98],[168,138]]
 const l=B.slice(0,4),m=B.slice(3)
 const form=new Path2D()
 form.moveTo(...B[0]);form.bezierCurveTo(...B[1],...B[2],...B[3])
 form.bezierCurveTo(...B[4],...B[5],...B[6]);form.closePath()
 fill(c,form,'#f9e8c2')
 const box=[B[0]-14,18,84,130]
 fleck(c,form,'#fffbdaa6',box,6780+side*11,430,7,-.7)
 fleck(c,form,'#c7905524',box,211+side*11,285,7,-.72)
 const bars=side?[[236,102,254,110],[241,82,256,89],[247,65,260,72],[257,49,266,54]]:
 [[125,117,146,109],[124,97,146,91],[131,72,148,70],[146,50,154,53]]
 c.save();c.clip(form)
 for(let j=0;j<bars.length;j++){
  let [x,y,u,v]=bars[j]
  let p=[[x,y],[x+(u-x)*.42,y+(v-y)*.42-1.1],[u,v]]
  trace(c,p,'#e88926',2.9,114+j*3+side,1)
 }
 c.restore()
 rim(c,l,5.2,'#181916',283+side);rim(c,m,4.9,'#1b1b19',17+side)
}
function eye(c,x,y,sx,sy,gx,gy,blink,seed){
  c.save()
  c.translate(x,y)
  const k=1-blink
  const eye=new Path2D()
  eye.moveTo(-sx,2)
  eye.bezierCurveTo(-sx*.99,2-1.31*sy*k,sx*.89,3-1.5*sy*k,sx,0)
  eye.bezierCurveTo(sx*1.12,1.35*sy*k,-sx*1.08,1.47*sy*k,-sx,2)
  eye.closePath()
  line(c,eye,'#101110',5)
  if(k>.002){
    fill(c,eye,pap)
    fleck(c,eye,'#fffde6a0',[-25,-26,50,52],seed,165,5,-1.23,1.7)
    fleck(c,eye,'#ad71461b',[-25,-26,50,52],seed+37,109,4,-1.28,.88)
    c.save();c.clip(eye)
    const norm=max(1,hypot(gx,gy))
    const px=sx*.71*gx/norm,py=sy*.67*gy/norm
    const pupil=oval(px,py,6.55,8.08,.11)
    fill(c,pupil,'#131514')
    fleck(c,pupil,'#fffce635',[px-7,py-8,14,16],seed,32,1.5,.17,.8)
    c.restore()
  }
  if(blink>.4)rim(c,[[-sx,.5],[-11,9],[9,10],[sx,.5]],3.6,pap,91)
  c.restore()
}
function face(c,o,G){
 const p=G.spine(211,178)
 at(c,...p,1);c.rotate(G.angle)
 const [gx,gy]=spin(o.gaze?.[0]??.91,o.gaze?.[1]??.32,-G.angle),blink=max(clamp(o.blink||0),eas((G.rest-.23)/.56))
 eye(c,-28,.4,22.7,23.4,gx,gy,max(blink,o.wink||0),872)
 eye(c,28,-.6,21.3,22.8,gx,gy,blink,806)
 rim(c,[[-12.3,40],[-3,45.7-6.6*(o.unsure||0)],[8.4,47.1-6.1*(o.unsure||0)],[15.4,39.9]],2.1,'#fff3d3',12)
 c.restore()
}

// Outline at a series of coat heights. The two sides intentionally differ.
const levels=[[125,165,222],[132,116,263],[146,103,280],[173,87,293],
 [201,80,300],[225,72,305],[257,65,311],[302,59,318],[351,56,317],
 [409,57,312],[447,60,303],[485,72,288],[512,84,268]]
function cross(t,j){
 for(let i=1;i<levels.length;i++){
   const a=levels[i-1],b=levels[i]
   if(t<=b[0])return lerp(a[j],b[j],clamp((t-a[0])/(b[0]-a[0])))
 }
 return levels.at(-1)[j]
}
function body(c,G,ph){
 const S=G.spine
 c.save()
 c.translate(...S(211,178));c.rotate(G.angle);c.translate(-211,-178)
 horn(c,0);horn(c,1)
 c.restore()
 const outline=new Path2D(),left=levels.map(v=>S(v[1],v[0])),right=levels.map(v=>S(v[2],v[0]))
 sweep(outline,left.concat(right.reverse()));outline.closePath()
 fill(c,outline,'#1b1c1a')
 // Split the coat into tapering, curved locks. The long underlying
 // strokes round out the flanks. Short broken pressure strokes register
 // over them, never resampling the paper behind the character.
 const lock=(r,i)=>{
   const u=r()*2-1
   const t=127+r()*326
   const head=182+21*(1-eas((t-122)/140))
   const v=min(511+6*sin(31*u)+r()*5,t+41+r()*126)
   const shift=-.14+.20*u+.17*(r()-.5)
   const point=(a,n)=>{
      const y=lerp(t,v,a),xx=lerp(cross(y,1),cross(y,2),.5+.5*u)
      const taper=lerp(1,.15,eas((y-294)/112))
      const k=lerp(xx,head,min(.65,max(0,(183-y)*.009)))
      const x=k+shift*(a-.6)*(v-t)*.54+(n===1?-2:n===2?1:0)+r()*3-1.5
      return S(x,y)
   }
   return [point(0,0),point(.3,1),point(.63,2),point(1,3)]
 }
 fibres(c,lock,506,13073,ph,.95)
 // Accents on either outer edge finish with irregular swept tips.
 for(let j=1;j<=2;j++){
   const side=j===1?-1:1
   const tr=(r,i)=>{
     const u=134+311*r(),v=min(507+r()*7,u+21+r()*92)
     const off=12*r()-6
     return [0,.3,.65,1].map(k=>{
       const y=lerp(u,v,k)
       const xx=cross(y,j)+side*(off-14+24*k+6*sin(PI*k))*(1-.65*eas((y-353)/107))
       return S(xx,y)
     })
   }
   fibres(c,tr,40,212+j*1999,ph,.87)
 }
 const top=[[86,151,108,126,128,131],[107,143,135,119,168,130],[138,133,154,119,165,126],[161,128,173,108,193,104],[171,131,192,112,216,113],[207,128,223,119,249,128],[239,138,258,124,284,137],[260,140,289,147,302,169],[122,150,86,167,69,196],[101,170,83,186,55,232],[268,158,306,178,317,210],[293,193,315,206,327,235]]
 const P=new Path2D()
 for(const [u,v,m,n,w,z] of top){
   P.moveTo(...S(u,v));P.quadraticCurveTo(...S(m,n),...S(w,z))
   P.quadraticCurveTo(...S(m+1,n+16),...S(u,v))
 }
 fill(c,P,'#141613');line(c,P,'#191a16',4.6)
 fibres(c,(r,i)=>{
    const r0=top[i%top.length]
    const a=S(r0[0]+(r()-.5)*7,r0[1]+r()*7)
    const b=S(r0[2],r0[3]+r()*8)
    const d=S(r0[4],r0[5])
    return [a,b,mix(b,d,.42),mix(d,b,.08+r()*.28)]
 },83,553,ph,.49)
}

// Seat: the short leg unfolds below the lower coat. The warm sole and its
// exact centre are kept independent of the head and the final sleeping pose.
function shanks(c,G,ph){
 for(let j=0;j<2;j++){
   const side=j?1:-1,A=G.spine(X+side*57,437),B=G.feet[j],t=G.sit
   const dx=B[0]-A[0],dy=B[1]-A[1]
   const P=[A[0]+.35*dx,A[1]+.51*dy],Q=[B[0]-.47*dx,B[1]-.045*dy]
   const W=[44,40+22*t],F=[39-6*t,7+20*t]
   const corners=(k)=>[[A[0]+k*W[0],A[1]],[P[0]+k*W[1],P[1]-8*k*t],
    [Q[0]+k*(38+9*t),min(Y-6,Q[1]-t*k*40)],[B[0]+F[0]*k,B[1]-F[1]*k]]
   const a=corners(-1),b=corners(1),p=new Path2D()
   p.moveTo(...a[0]);p.bezierCurveTo(...a[1],...a[2],...a[3]);p.lineTo(...b[3])
   p.bezierCurveTo(...b[2],...b[1],...b[0]);p.closePath()
   fill(c,p,'#161715')
   c.save();c.clip(p)
   fibres(c,r=>{
     const u=r()*2-1
     return corners(u).map(([x,y])=>[x+r()*4-2,y+r()*7-3])
   },69,516+j*157,ph,.62)
   c.restore()
 }
}
function soles(c,G,ph){
 for(let j=0;j<2;j++){
   const q=G.feet[j],s=G.sit
   const w=43.5-.95*(1-j),b=H*lerp(.029,j?.059:.055,s)-1.6
   c.save();c.translate(...q);c.scale(j?1:-1,1)
   if(j&&(G.tilt||G.roll!==1)){c.translate(-w,b);c.rotate(G.tilt);c.scale(1,G.roll);c.translate(w,-b)}
   // The wool cap tips towards the footlight. No hard dividing line at the ankle.
   const d=new Path2D()
   d.moveTo(-w,b-1)
   d.bezierCurveTo(-w-2,-b*.76,-w*.78,-b,-w*.49,-b*.9)
   d.bezierCurveTo(-9,-b*1.09,w*.63,-1.23*b,w*.89,-b*.26)
   d.quadraticCurveTo(w+4,b*.26,w,b*.79)
   d.bezierCurveTo(w*.42,b*1.09,-w*.72,b*1.03,-w,b-1);d.closePath()
   fill(c,d,'#171816');line(c,d,'#181916',3.2)
   c.save();c.clip(d)
   fibres(c,(r,i)=>{
     const u=lerp(-w+1,w,r())
     return [[u-(.52*u)-9,-1.2*b],[u-12,-b*.66],[u+1,-4],[u+4,b+r()*5]]
   },51,443+j*514,ph,.66)
   c.restore()
   // Scuffs in the black, not toes.
   rim(c,[[w*.38,-b*.46],[w*.49,-b*.3],[w*.54,b*.15],[w*.51,b*.44]],1.45,'#f7eac9',28)
   rim(c,[[w*.63,-b*.31],[w*.7,-b*.2],[w*.8,b*.23],[w*.76,b*.55]],1.29,'#f7eacc',23)
   if(s>.02){
      c.save();c.globalAlpha*=s
      rim(c,[[-w*.88,b*.77],[-w*.99,b*.13],[-w*.86,-b*.86],[-w*.44,-b*.87]],1.75,'#f5e4bd9e',905+j)
      c.restore()
   }
   c.restore()
 }
}
function arm(c,G,o,j,ph,top){
 const side=j===0?-1:1,A=G.shoulder[j],B=G.hand[j]
 const dx=B[0]-A[0],dy=B[1]-A[1],length=max(5,hypot(dx,dy))
 const grip=!!o[j?'near':'far']
 // The elbow leads the palm when reaching across the apron. An idle
 // arm sags away from the main silhouette at the weight of the wrist.
 const bend=(12+max(0,208-length)*.25)*min(1,length/96)
 const attn=clamp(abs(dx)/max(1,abs(dy)+abs(dx)))
 const push=side*bend*(1-.17*attn)
 const arc=min(.86,attn*.83)*min(1,length/121)
 const P=add(mix(A,B,.35),[push+.18*dx*(1-arc),-.07*dy+arc*42])
 const Q=add(mix(A,B,.74),[push*.94,.07*dy+arc*23])
 // A curled arm has to keep moving forward at the tip. At short reach
 // the old controls could overtake the palm and reverse the hair normals.
 const tight=eas((170-length)/28)
 if(tight>0){
   const ux=dx/length,uy=dy/length
   const k=clamp((length-32)/105)
   const bow=length*(.081+.055*k)
   const dir=side*uy-.85*ux
   const off=bow*dir
   const safeP=add(mix(A,B,.335),[uy*off,-ux*off])
   const safeQ=add(mix(A,B,.68),[uy*off,-ux*off])
   for(let i=0;i<2;i++){
     P[i]=lerp(P[i],safeP[i],tight)
     Q[i]=lerp(Q[i],safeQ[i],tight)
   }
 }
 if(j===1&&o.cross){const k=o.cross;for(let u=0;u<2;u++){P[u]=lerp(P[u],A[u]+[107,-40][u],k);Q[u]=lerp(Q[u],B[u]+[142,0][u],k)}}
 const path=t=>cubic(A,P,Q,B,t)
 const pt=(t,k)=>{
   const [x,y]=path(t),pa=path(t-.005),pb=path(t+.005)
   const d=hypot(pb[0]-pa[0],pb[1]-pa[1])||1
   const w=(lerp(36,27.6,t)+5.2*sin(PI*t))+(j===1?(o.cross||0)*4.5:0)
   return [x+(pb[1]-pa[1])/d*w*k*side,y-(pb[0]-pa[0])/d*w*k*side]
 }
 const a=[],b=[]
 for(let i=0;i<=22;i++){a.push(pt(i/22,1));b.push(pt(i/22,-1))}
 const shape=new Path2D()
 sweep(shape,a.concat(b.slice().reverse()));shape.closePath()
 fill(c,shape,'#191a18')
 const wrist=oval(B[0],B[1],29.7,29.5)
 fill(c,wrist,'#151715')
 if(!top||o.solo){const cap=oval(A[0],A[1],31,31);fill(c,cap,'#1b1a19')}
 const basis=path(.969),theta=Math.atan2(B[1]-basis[1],B[0]-basis[0])
 const [tx,ty]=[cos(theta),sin(theta)]
 const roundend=(k,r)=>add(pt(1,k),[tx,ty].map(v=>v*(sqrt(max(0,1-k*k))*(23+4*r))))
 const stroke=(r,i)=>{
   const u=i%5===0?(i%2?-.988:.995):r()*2-1
   const t=r()*.91,v=min(1,t+(39+r()*93)/length)
   const end=v===1?roundend(u,r()):pt(v,u+(r()-.5)*.11)
   return [pt(t,u),pt(lerp(t,v,.36),u+.031),pt(lerp(t,v,.71),u-.067),end]
 }
 fibres(c,stroke,109,1887+123*j,ph,1)
 if(top&&!o.solo){
   // Fur from under each ear continues directly into the upper arm.
   // No ball shoulder, sleeve, or wrist seam.
   fibres(c,(r,i)=>{
     const u=r()*1.96-.98
     const a=G.spine(X+side*(79+u*20),187+r()*38)
     return [a,mix(a,pt(.08,u),.6),pt(.11,u),pt(.19+r()*.29,u)]
   },46,163+j,ph,.68)
 }
 // Small locks at the elbow. Their curvature is evaluated on the limb,
 // including the near end that covers the top of the lantern handle.
 fibres(c,(r,i)=>{
    const p=r()*.66,dir=i%3===0?-1:1
    return [pt(p,.83*dir),pt(p+.07,.99*dir),pt(p+.16,1.08*dir),pt(p+.27,(.88+r()*.22)*dir)]
 },20,277+j,ph,.5)
 if(top){
   const edge=[]
   for(let i=0;i<=15;i++)edge.push(pt(.42+.58*i/15,-.937))
   for(let i=1;i<=10;i++){
      const an=i*PI/16
      edge.push(add(pt(1,-.928*cos(an)),[tx*24.1*sin(an),ty*24.1*sin(an)]))
   }
   trace(c,edge,'#f7ebcbc9',2.12,77,.33)
 }
 // Punch out the rounded silhouette of the tufted palm.
 const hand=[]
 for(let i=0;i<=18;i++){
    const q=i*PI/18
    hand.push(add(pt(1,cos(q)),[tx*27*sin(q),ty*27*sin(q)]))
 }
 trace(c,hand,'#191916',3.02,619+j,.91)
 const tip=[]
 for(let i=0;i<=12;i++){
   const v=(i-6)/6
   tip.push(add(pt(1,.54*sin(v*.84)),[tx*(22.3-6*v*v),ty*(22.3-6*v*v)]))
 }
 if(top)trace(c,tip.slice(0,5),'#e9dcbd',1.14,8)
 if(grip){
   c.save()
   trace(c,hand.slice(3,16),'#fde4ae',1.14,335);c.restore()
 }
}

function solo(c,x0,y0,x1,y1,width,t=0){
 const k=width/60;if(!(k>0))return
 const j=+(x1>=x0),p=[[0,0],[0,0]],g={shoulder:[[0,0],[0,0]],hand:p}
 p[j]=[(x1-x0)/k,(y1-y0)/k]
 at(c,x0,y0,k)
 arm(c,g,{solo:true},j,phase(24*t),true)
 c.restore()
}
// Keep repeated ink impressions at native output resolution. This never scales
// a finished frame and is invalidated by any change of pose or projection.
// The face is always drawn separately, even through the longest eye reaction.
function stills(){
 let held='',repeat=0
 const shelf=[null,null,null,null]
 return function show(c,G,o,ph,ink){
   if(o.direct||!c.canvas||!c.getTransform||!c.resetTransform||c.globalAlpha!==1||c.globalCompositeOperation!=='source-over'){
     held='';ink(c);return
   }
   const m=c.getTransform(),W=c.canvas.width,Hc=c.canvas.height
   const id=[m.a,m.b,m.c,m.d,m.e,m.f,W,Hc,G.angle,G.sit,G.low,G.wave,G.roll,G.tilt,o.cross,...G.feet[0],...G.feet[1],...G.hand[0],...G.hand[1],!!o.near,!!o.far,o.front,o.behind,o.hide].join('|')
   if(id!==held){held=id;repeat=0}
   if(++repeat<3){ink(c);return}
   let box=shelf[ph]
   if(!box||box.id!==id){
      // Both hands must fit even with a wide reach. Integer origin in device
      // pixels prevents a second pass of filtering on hold-to-motion cuts.
      const L=min(X-332,G.hand[0][0]-95,G.hand[1][0]-95),R=max(X+340,G.hand[0][0]+95,G.hand[1][0]+95)
      const T=min(Y-593,G.hand[0][1]-95,G.hand[1][1]-95),B=max(Y+56,G.hand[0][1]+95,G.hand[1][1]+95)
      const Xs=[L*m.a+T*m.c,L*m.a+B*m.c,R*m.a+T*m.c,R*m.a+B*m.c]
      const Ys=[L*m.b+T*m.d,L*m.b+B*m.d,R*m.b+T*m.d,R*m.b+B*m.d]
      const x=max(0,floor(m.e+min(...Xs))),y=max(0,floor(m.f+min(...Ys)))
      const w=min(W,Math.ceil(m.e+max(...Xs)))-x,h=min(Hc,Math.ceil(m.f+max(...Ys)))-y
      if(!(w>0&&h>0))return
      if(w*h>2200000){ink(c);return}
      const a=box&&box.a.width>=w&&box.a.height>=h?box.a:plate(w,h,()=>{},1).canvas
      const q=a.getContext('2d')
      q.save();q.resetTransform();q.clearRect(0,0,a.width,a.height)
      q.setTransform(m.a,m.b,m.c,m.d,m.e-x,m.f-y)
      q.lineCap=q.lineJoin='round'
      ink(q);q.restore()
      shelf[ph]=box={a,id,x,y,w,h}
   }
   c.save();c.resetTransform();c.drawImage(box.a,box.x,box.y);c.restore()
 }
}
function make(){
 const onPaper=stills()
 function draw(c,x,y,h,t=0,o={}){
   if(!(h>0))return
   const G=geometry(x,y,h,o),ph=phase(24*t)
   const show=j=>o.hide!=='both'&&o.hide!==(j?'near':'far')
   const behind=j=>o.behind==='both'||(o.behind===(j?'near':'far'))||(!j&&!o.far&&o.front!=='both')
   at(c,x,y,G.k);c.translate(-X,-Y)
   onPaper(c,G,o,ph,g=>{
     shanks(g,G,ph)
     for(let j=0;j<2;j++)if(show(j)&&behind(j))arm(g,G,o,j,ph,false)
     body(g,G,ph)
     soles(g,G,ph)
     for(let j=0;j<2;j++)if(show(j)&&!behind(j))arm(g,G,o,j,ph,true)
   })
   face(c,o,G)
   if(o.cross>.02&&!o.hide)arm(c,G,o,1,ph,true)
   c.restore()
 }
 function overlay(c,x,y,h,t=0,o={}){
   if(!(h>0)||o.hide==='near'||o.hide==='both')return
   const G=geometry(x,y,h,o),B=G.hand[1]
   at(c,x,y,G.k);c.translate(-X,-Y)
   c.beginPath();c.arc(B[0],B[1],H*.124,0,2*PI);c.clip()
   arm(c,G,o,1,phase(t*24),true)
   c.restore()
 }
 return {draw,solo,measure,overlay}
}
return {make,measure}
})()

;

const BeamWhite=(()=>{
 const {plate,flat,line,fill}=LostArt
 const {sin,cos,hypot,PI,min,max,atan2,abs,sqrt}=Math
 const {mark,ring,rng,black}=LensBlink.brush
 const ink='#231e20',milk='#fff0cf',sea=['#116071','#10334c','#17778a'],indigo='#0e2536'
 const clamp=v=>max(0,min(1,v)),mix=(a,b,f)=>a+(b-a)*f
 const frame=t=>[0,1,2,1,3,0,2,3,1,0,3,2][Math.floor((t+480)*7)%12]
 // Colour plates stay with each actor. Only the small streaks over the pigment change on holds.
 function wool(){
    return plate(940,734,c=>{
      const r=rng(77631)
      c.fillStyle='#fff1d3';c.fillRect(0,0,940,734);c.translate(470,660)
      for(let i=0;i<5000;i++){
         let x=r()*940-470,y=r()*734-660
         let U=x/410,V=1+y/640,L=10+43*r(),a=PI*.29-.14*U
         let d=r()
         mark(c,x,y,x+L*cos(a),y-L*sin(a),d<.45?'#eab1690a':d<.76?'#fff9e339':'#e691360c',1+7*r())
      }
      for(let i=0;i<41670;i++){
         let x=r()*940-470,y=r()*734-660,L=.3+r()**2*5.8
         mark(c,x,y,x+.53*L+r()*1.2,y-L,r()>.52?'#fffbeb99':'#eaa0562b',r()*1.43+.34)
      }
      // Ventral hairs follow the arch down both sides of the belly.
      for(let i=0;i<411;i++){
         const x=850*r()-425,y=-650+r()*690,l=7+r()**1.5*44
         const d=x/284*(1.12-clamp((y+592)/618))**1.42*.8
         const a=.19+r()*.36
         const k=.82+r()*.92
         c.save()
         c.globalAlpha=a
         for(let s=0;s<l;){
             let e=min(l,s+1+r()*5.9),u=s*d*(1-s/218),v=e*d*(1-e/218)
             mark(c,x+u,y+s,x+v+r()*1.1-.55,y+e,r()>.64?'#7a6954':'#535367',k*(.43+r()*.7))
             s=e+.28+r()*1.7
         }
         c.restore()
      }
    },1.5)
 }
 function fur(){
    return plate(560,570,c=>{
        fill(c,'M0 0H560V570H0Z',sea,[0,0,560,570],1.13,741,0,1.49,indigo)
        const r=rng(2391)
        for(let i=0;i<881;i++){
           let x=560*r(),y=r()*570,u=4+r()*8
           mark(c,x,y,x+3.8*r()+.16*u,y+u,r()<.56?'#fff0c87e':'#ffc87a70',.7+r()*.91)
        }
    },1.4)
 }
 // Each raised lid reveals the pupil behind a single curved crease. The eye ring never shuts.
 function eye(c,x,y,R,dir,open,tilt=0,kind=0){
    c.save();c.translate(x,y);c.rotate(tilt)
    const rx=kind?R*.98:R
    const d=ring(0,0,rx,R,R*.017)
    const o=clamp(open),tone=kind?'#ffefd1':milk
    c.fillStyle=tone;c.fill(d)
    c.save();c.clip(d)
    if(o>.014){
       const M=max(1,hypot(dir[0],dir[1]))
       const k=R*(kind?.59:.635)/M
       const openK=clamp((o-.06)/.84)
       const X=dir[0]*k*(.46+.54*openK),Y=dir[1]*k*openK+R*.315*(1-openK)
       c.save();c.globalAlpha*=clamp((o-.16)/.32);c.translate(0,Y);c.scale(1,.09+.91*openK);c.translate(0,-Y)
       const a=kind?.366:.315,b=kind?.395:.337
       flat(c,ring(X,Y,R*a,R*b,.46),ink)
       const r=rng(8014)
       for(let i=0;i<(kind?3:9);i++){
          let u=(r()-.5)*.43*R,v=(r()-.5)*.38*R
          mark(c,X+u,Y+v,X+u+.3,Y+v-.013*R-.065*r()*R,r()<.52?'#fff0c558':'#e4ba8d55',.3+r()*.68)
       }
       c.restore()
    }
    if(o<.99){
       const w=R*(.564+.5*o),h=R*(.04-o*1.16)
       const u=R*(.70-.61*o)
       if(o>.014){
          const lid=new Path2D()
          lid.moveTo(-2*R,-2*R);lid.lineTo(-2*R,h-.6*R)
          lid.quadraticCurveTo(-w-.075*R,h-.076*R,-w,h)
          lid.quadraticCurveTo(0,h+u,w,h)
          lid.quadraticCurveTo(w+.075*R,h-.076*R,2*R,h-.6*R)
          lid.lineTo(2*R,-2*R);lid.closePath()
          flat(c,lid,tone)
       }
       const crease=new Path2D()
       crease.moveTo(-w,h);crease.quadraticCurveTo(R*.04,h+u,w,h-.018*R)
       c.save();c.globalAlpha*=clamp((1-o)*4)
       line(c,crease,R*.092+1.17,ink);c.restore()
    }
    c.restore()
    line(c,d,kind?R*.085+1:R*.113+1.03,ink)
    if(!kind){
       c.save();c.setLineDash([3.3,2.6,5.6,3.8,1.5,4.2]);c.lineWidth=1.48
       c.strokeStyle=ink;c.stroke(ring(.2,-.13,R*1.112,R*1.109,R*.031));c.restore()
    }
    c.restore()
 }
 // Plate coordinates: 600 units tall. A lobe travels progressively less the farther it is from the edge.
 function hem(left,right,press,fold,toss=[-1,0]){
    const L=left||[-.422-.018*press,-.026],R=right||[.422+.049*press-.034*fold,-.026-.123*fold]
    const A=new Path2D(),pins=[]
    let x0=0,y0=0,n=0
    const move=(x,y)=>{x0=x;y0=y;A.moveTo(x*600,y*600)}
    // Point count per arc stays fixed even as the hem rolls out under the sleeper.
    const curve=(x1,y1,x2,y2,x3,y3)=>{
       const k=n===0||n>=22?98:n===1?97:n===2?58:n<5?24:n>=19?44:13
       for(let j=1;j<=k;j++){
          const t=j/k,u=1-t,p=u*u*u,q=3*u*u*t,r=3*u*t*t,s=t*t*t
          const i=pins.length,edge=min(1,j*.48,(k-j)*.48)
          const xx=600*(p*x0+q*x1+r*x2+s*x3)+edge*(.64*sin(i*.37)+.52*sin(i*.206))
          const yy=600*(p*y0+q*y1+r*y2+s*y3)+edge*.5*cos(i*.42)
          A.lineTo(xx,yy);pins.push([xx,yy])
       }
       x0=x3;y0=y3;n++
    }
    const deltaL=L[0]+.422,deltaR=R[0]-.422
    const upL=L[1]+.026,upR=R[1]+.026
    const lift=press*.044
    // Let the visible lobe slip down the front of the stump without dragging the entire hem.
    const hang=clamp(upL/.193),toRight=clamp((deltaR-.009)/.094)
    const pad=toRight*(1-fold)
    const cushion=clamp((deltaR-.036)/.102)*(1-fold)
    const endR=R[0],endY=R[1]
    move(-.016,-1+lift)
    curve(-.203,-.992+lift,-.300,-.878+lift,-.354,-.734+lift)
    curve(-.402,-.601+lift,-.419+deltaL*.08,-.419+lift*.9,-.424+deltaL*.15,-.268)
    curve(-.427+deltaL*.25,-.171+upL*.3,L[0]-.01*hang,L[1]-.084,L[0],L[1])
    const peak=[-.345,-.252,-.149,-.046,.049,.146,.246,.345]
    const high=[-.039,-.035,-.041,-.037,-.043,-.035,-.04,-.039]
    const low=[-.003,-.008,-.006,-.001,-.009,-.004,-.002]
    function node(i){
       const u=[.45,.16,.046,.009,0,0,0,0][i],v=[0,0,0,0,.012,.074,.205,.54][i]
       const w=[0,0,0,0,.002,.139,.458,.83][i]
       return [peak[i]+u*deltaL+v*deltaR+[.109,.071,.044,.026,.013,0,0,0][i]*hang-(i===7?.069:0)*cushion,high[i]+.014*press+u*upL+w*upR-(i===7?.002:0)*cushion]
    }
    const points=peak.map((_,i)=>node(i))
    if(toss[0]===5||toss[0]===6){
       const j=toss[0],val=toss[1]/760
       for(let k=0;k<points.length;k++){
          const d=Math.min(Math.abs(k-j),Math.abs(k-j-1))
          points[k][1]+=Math.min(0,val)*(.76-d*.29)*Math.max(0,1-d*.24)
          points[k][0]+=(toss[2]||0)/760*[.86,.52,.24,.08,0,0,0,0][d]
       }
    }
    const [a,b]=points[0]
    const l0=(L[0]+a)*.5,l1=L[1]+.026-.026*hang
    curve(L[0]+.007*hang,l1-.006+.026*hang,l0-.015,l1+.008*hang,l0,l1-.014*hang)
    curve(l0+.018,l1-.014*hang,l0+.03,b+.018+.056*hang,a,b)
    for(let i=0;i<7;i++){
        const [x,y]=points[i],[X,Y]=points[i+1],w=X-x
        const baseline=low[i]+.5*(y-high[i]+Y-high[i+1])-.014*press+
        (toss[1]>=0?toss[1]:toss[1]*.35)*(toss[0]===i?1:Math.abs(toss[0]-i)===1?.22:0)/760
        const k=i%2?.54:.48
        const m=x+k*w
        curve(x+w*.066,y+.017,m-w*.28,baseline,m,baseline)
        curve(m+w*.22,baseline,X-w*.105,Y+.021,X,Y)
    }
    const [e,f]=points[7],mx=(R[0]+e)/2+(toss[0]===7?(toss[2]||0)/760:0),my=R[1]+.026-.014*pad+(toss[0]===7?toss[1]/760:0)
    curve(e+.008,f+.021,mx-.018-.016*pad,my,mx,my)
    curve(mx+.022+.039*pad,my,R[0],my-.009,R[0],R[1])
    const jX=.423+deltaR*.28-.059*pad,jY=mix(min(-.115+upR*.2,endY-.072),-.069,pad)
    curve(endR,endY-.034-.024*pad,mix(jX*.8+endR*.2,endR-.113,pad),mix(jY+.025,endY-.029,pad),jX,jY)
    curve(jX-.018*pad,jY-.017,.424+deltaR*.14,-.181+upR*.47,.426+deltaR*.12,-.27)
    curve(.427+deltaR*.036,-.477+lift,.389,-.694+lift,.319,-.828+lift)
    curve(.251,-.952+lift,.144,-1.007+lift,-.016,-1+lift)
    A.closePath()
    return {path:A,pins}
 }
 function dryRim(c,pins){
    const r=rng(6126)
    for(const [col,w] of [['#ffefd5ae',1.13],['#20191bc9',1.03]]){
       const g=new Path2D()
       for(let j=0;j<888;j++){
          const ix=Math.floor(r()*pins.length),p=pins[ix],q=pins[(ix+1)%pins.length]
          const offX=(r()-.5)*9,offY=.68*offX+1.5*(r()-.5),k=.57+r()*.60
          g.moveTo(p[0]+offX,p[1]+offY)
          g.lineTo(p[0]+offX+(q[0]-p[0])*k+r()*.93,p[1]+offY+(q[1]-p[1])*k)
       }
       c.strokeStyle=col;c.lineWidth=w;c.stroke(g)
    }
 }
 function make(){
   let cloth=null,teal=null
   function white(c,x,y,h,t=0,opt={}){
       if(!(h>0))return
       const unit=h/600,phase=frame(t)
       const {eyes=[0,0,0],gaze=[0,0],left,right,press=0,fold=0,spot,paint}=opt
       const pos=v=>v&&[(v[0]-x)/h,(v[1]-y)/h]
       const {path:d,pins}=hem(pos(left),pos(right),clamp(press),clamp(fold),opt.toss)
       c.save();c.translate(x,y);c.scale(unit,unit)
       c.save();c.clip(d)
       if(!cloth)cloth=wool()
       c.fillStyle=milk;c.fillRect(-965,-616,1930,805);cloth(c,-470,-660)
       const q=rng(5187+phase)
       for(let i=0;i<370;i++){
          const X=q()*528-264,Y=-605+q()*622
          const v=q()**1.5*11+1
          mark(c,X,Y,X+v*X/502*(-Y/629)+q()*1.2-.6,Y+v,
             q()<.15?'#53596f53':q()<.5?'#fffceec2':'#e2a86252',.45+q()*1.4)
       }
       if(spot&&paint){
         c.save();c.scale(1/unit,1/unit);c.translate(-x,-y)
         paint(c,...spot);c.restore()
       }
       c.restore()
       line(c,d,4.46,ink)
       c.save();c.strokeStyle=ink;c.lineWidth=1.45
       c.setLineDash([5.4,2.8,7,3.4,2.8,5.9]);c.translate(-3,-2.85);c.stroke(d)
       c.translate(5.9,5.93);c.lineWidth=1.82;c.setLineDash([3.3,1.6,2.9,3.7,5.4,3.6,7.8,3.1]);c.stroke(d);c.restore()
       dryRim(c,pins)
       for(let i=0;i<3;i++){
          let g=Array.isArray(gaze[0])?(gaze[i]||[0,0]):gaze
          eye(c,[-88.8,-6.6,75.6][i],[-467.3,-469.0,-467.8][i]+25*clamp(press),
              [34.6,34.2,34][i],g,eyes[i]||0,[-.031,.012,-.041][i])
       }
       c.restore()
   }

   // Draw the naked shoulder first. All contact points stay in the parent's coordinate system.
   // The opposite end of the arm disappears into the palm, leaving no ring at the wrist.
   let tape
   function palm(c,x0,y0,x1,y1,width,t=0,opt={}){
 const sea=['#248798','#124865','#59a8a9'],indigo='#0b2539'
      if(!(width>0)||!(isFinite(x1)&&isFinite(y1)))return
      if(!tape)tape=plate(128,186,g=>{
        fill(g,'M0 0H128V186H0Z',sea,[0,0,128,186],-1.45,927,0,1.61,indigo)
      },1.8)
      const realA=atan2(x1-x0,y0-y1)
      const a=opt.angle??opt.a??realA,k=opt.side??(x1<x0?-1:1)
      const f=clamp(opt.curl??0),u=108/width,cs=cos(a),sn=sin(a)
      const bx=(x0-x1)*u,by=(y0-y1)*u
      const X=cs*bx+sn*by,Y=-sn*bx+cs*by
      const dx=-X,dy=14-Y,L=hypot(dx,dy)
      const bend=opt.bend??k*min(42,.19*L)
      const V=opt.drop??min(34,.09*L)
      const ux=X*.45+cs*bend+sn*V,uy=Y*.45+12-sn*bend+cs*V
      c.save();c.translate(x1,y1);c.rotate(a);c.scale(1/u,1/u)
      const d=new Path2D()
      d.moveTo(X,Y);d.quadraticCurveTo(ux,uy,0,14)
      const hand=new Path2D()
      hand.moveTo(-43,29)
      hand.quadraticCurveTo(-57,15,-54,-33)
      hand.bezierCurveTo(-60,-78+27*f,-48,-114+34*f,-37,-107+36*f)
      hand.bezierCurveTo(-21,-105+35*f,-28,-72+20*f,-25,-36+17*f)
      hand.bezierCurveTo(-21,-21+6*f,-19,-37+18*f,-18,-48+18*f)
      hand.bezierCurveTo(-16,-73+28*f,-13,-122+46*f,0,-123+44*f)
      hand.bezierCurveTo(18,-124+44*f,11,-91+30*f,13,-40+16*f)
      hand.quadraticCurveTo(15,-28+10*f,19,-50+22*f)
      hand.bezierCurveTo(23,-80+27*f,32,-116+43*f,42,-106+41*f)
      hand.bezierCurveTo(58,-101+37*f,49,-44+20*f,52,-28+11*f)
      hand.quadraticCurveTo(57,12,42,32)
      hand.quadraticCurveTo(25,53,-8,47)
      hand.quadraticCurveTo(-37,49,-43,29);hand.closePath()
      c.lineJoin=c.lineCap='round'
      c.strokeStyle=indigo;c.lineWidth=84;c.stroke(d)
      line(c,hand,7,indigo)
      c.strokeStyle=sea[0];c.lineWidth=75;c.stroke(d)
      c.save();c.clip(hand);tape(c,-64,-129);c.restore()
      const z=rng(738+(k+1)*47)
      // Draw close to the axis of the outstretched arm and pick up the palm's grain at the end.
      const n=min(2091,max(156,4*L))
      for(let i=0;i<n;i++){
        const p=z(),q=1-p
        const P=q*q*X+2*p*q*ux,Q=q*q*Y+2*p*q*uy+p*p*14
        const T=q*(ux-X)-p*ux,U=q*(uy-Y)+p*(14-uy)
        const len=hypot(T,U)+.00001
        const r=(z()-.5)*70,l=.45+z()**2*17
        const m=P+r*U/len,n=Q-r*T/len
        mark(c,m,n,m+l*T/len,n+l*U/len,z()<.29?'#ffe7b5b7':z()>.5?'#26839ab9':'#042d48be',.55+z()*1.74)
      }
      if(opt.embedded!==false){
        c.save();c.beginPath();c.arc(X,Y,42.5,0,PI*2);c.clip()
        tape(c,X-64,Y-129)
        c.restore()
      }
      c.save();c.beginPath();c.rect(-64,-141,128,134);c.clip()
      line(c,hand,7,indigo)
      c.restore()
      c.save();c.clip(hand);tape(c,-64,-129);c.restore()
      const v=rng(99+frame(t))
      for(let i=0;i<61;i++){
         const x=(v()-.5)*75,y=-25+61*v(),l=1+v()*9
         mark(c,x,y,x+1.6*v(),y-l,v()<.44?'#ffefc29e':'#007a8a90',.65+v()*1.52)
      }
      c.restore()
   }
   function blue(c,x,y,h,t=0,opt={}){
      if(!(h>0))return
      if(!teal)teal=fur()
      const {gaze=[0,0],near,far,blink=0,layer="both"}=opt
      const s=clamp(opt.sleep??0),P=(a,b)=>mix(a,b,s),pillow=clamp(opt.pillow??0)*s*.04
      const unit=h/432
      if(layer!=="hands"){
      c.save();c.translate(x,y);c.scale(unit,unit)
      const d=new Path2D()
      const curve=(...v)=>d.bezierCurveTo(...v.map(q=>q*432))
      d.moveTo(432*P(-.365,-.397),432*P(-.009,-.060))
      curve(P(-.366,-.479),P(-.318,-.087),P(-.377,-.533),P(-.368,-.197),P(-.417,-.514),P(-.475,-.327))
      curve(P(-.438,-.487),P(-.622,-.404),P(-.445,-.38),P(-.710,-.593),P(-.352,-.184),P(-.809,-.640))
      curve(P(-.198,.051),P(-1.015,-.691),P(.065,.253),P(-1.079,-.576),P(.265,.359),P(-.813,-.400))
      curve(P(.448,.414),P(-.594,-.322),P(.459,.457),P(-.174,-.14),P(.409,.445),P(-.013,-.012)+pillow)
      curve(P(.194,.244),P(-.009,-.003)+pillow*1.06,P(-.149,-.268),P(-.016,.007)+pillow*.52,P(-.365,-.397),P(-.009,-.060))
      d.closePath()
      c.save();c.clip(d)
      teal(c,-280,-480)
      const rand=rng(561+frame(t))
      for(let i=0;i<384;i++){
         const U=rand()*393-198,V=-449+rand()*445,L=1+rand()*9
         mark(c,U,V,U+L*.38,V+L,rand()<.37?'#fff4cfbd':'#10859db0',.5+rand()*1.64)
      }
      c.restore();black(c,d,6.3,indigo)
      c.save();c.clip(d)
      const q=rng(541)
      for(let i=0;i<193;i++){
         const a=-PI+i*.016
         const U=P(-19,-4)+193*cos(a),V=P(-222,-142)+P(213,149)*sin(a)
         mark(c,U,V,U+12+q()*8,V+q()*23,q()<.54?'#224f5b':'#326970',.58+q()*2)
      }
      c.restore()
      const angle=-.628*s
      const open=1-max(clamp(blink),clamp((s-.58)/.34))
      const look=[gaze[0]*cos(angle)+gaze[1]*sin(angle),gaze[1]*cos(angle)-gaze[0]*sin(angle)]
      eye(c,P(-86.4,-128),P(-281,-153),39.4,look,open,angle,1)
      eye(c,P(4.3,-50.4),P(-276.5,-200),38.5,look,open,angle,1)
      c.save()
      c.translate(P(-39.2,-53),P(-197.2,-123));c.rotate(angle)
      line(c,'M-24 0Q8 8 23 -12',4.8,indigo);c.restore()
      c.restore()
      }
      if(layer==="body")return
      function hand(k,where,handAngle){
         const l=k<0
         const a0=x+h*(l?P(-.293,-.116)-.054*clamp((y-.343*h-(opt.rim??Infinity))/18):P(.298,.302))
         const b0=min(y+h*(l?P(-.343,-.169):P(-.338,-.225)),(opt.rim??Infinity)+(l?0:.022*h))
         const u=where?where[0]:x+h*(l?P(-.146,-.195):P(.153,.088))
         const v=where?where[1]:y+h*(l?P(-.145,-.119):P(-.15,-.128)+pillow)
         let a=handAngle??where?.[2]
         if(a===undefined){
            const outward=l?(x-u)/h:(u-x)/h
            const dev=(y-v)/h
            const ref=k*clamp((outward-.16)/.26)
            a=where?mix(k*.22,ref*1.45,clamp((outward-.13)/.13)):l?P(-.28,-1.56):P(.31,.37)
            if(where&&dev>.34)a*=1-clamp((dev-.34)/.42)*.77
         }
         const length=hypot(a0-u,b0-v)/h
         palm(c,a0,b0,u,v,.24*h,t,{side:k,angle:a,curl:where?.[3]??s*.29,
              bend:k*min(58,length*(opt.rim?116:205)),drop:min(39,length*(opt.rim?66:145))})
      }
      if(opt.hide!=="far")hand(1,far,opt.farAngle)
      if(opt.hide!=="near")hand(-1,near,opt.nearAngle)
   }
   return {white,blue,palm}
 }
 return {make}
})()

;
const BeamLight=(()=>{
 const {plate,fill,flat,line,ink,paper,rng,ring,mark,black,oil,PI,sin,cos,min,max,abs,floor,hypot,sat,mix,s,E,bump,wave,K,path,phase,splinter,zig,shadow,gleam}=BeamInk
 const night='#1e1c24',dark=['#28242e','#171520','#41404a'],sun=['#ef6526','#ca301d','#f08b2e'],fire=['#ffb117','#d67710','#ffe34a'],brass=['#d38c26','#a65625','#f7cd6a']
function make(){
   const frame=plate(160,222,c=>{
     c.translate(80,194)
     const handle='M-34 -110Q-41 -176 -3 -174Q36 -176 34 -111'
     line(c,handle,7.4,night);line(c,'M-33 -139Q-31 -170 -7 -171',1.12,'#f6bf5d')
     fill(c,'M-43 -116L-40 -9H40L41 -114Z',dark,[-48,-118,94,118],-1.14,150,3.8)
     for(const x of [-34,34]){flat(c,ring(x,-111,7,7,.32),night);flat(c,ring(x,-111,3.1,3,.34),'#c39547')}
     fill(c,'M-39 -99L33 -103L34 -14L-37 -13Z',fire,[-40,-104,83,96],-1.4,161,2.8)
     fill(c,'M-52 -10L-41 -16H42L52 -8L51 1L-50 0Z',dark,[-51,-15,110,18],-.17,53,3.4)
     mark(c,-36,-10,33,-10,'#d6a34f',1.5);mark(c,-32,-6,1,-6,'#eee0aa',.86)
     fill(c,'M-47 -100L-33 -119Q-4 -126 33 -119L47 -101Z',dark,[-51,-136,104,44],-.31,47,3.6)
     fill(c,'M-11 -124V-132Q-4 -135 10 -132V-123Z',dark,[-12,-137,25,17],-.52,125,2.5)
     zig(c,[-41,-104,-19,-105,6,-103,39,-104],1.83,'#f2c883')
     zig(c,[-40,-89,-39,-55,-38,-45],1.45,'#ffe3a1')
     mark(c,-12,-113,13,-114,'#f5cc78',1.16)
     flat(c,ring(0,-23,9,4,.25),night)
     flat(c,'M-6 -19L-10 -9H12L7 -20Z',night)
   },3.35)
   const side=plate(60,112,c=>{
      fill(c,'M4 4L54 4L55 89L6 89Z',['#ffbc36','#e67a13','#ffe998'],[0,1,59,102],-1.33,612,2,.85)
      zig(c,[47,12,46,49,45,70],2.3,'#ffeb99',154,.1)
      zig(c,[32,81,40,59],1.4,'#ffda47',15,.23)
      flat(c,ring(24,28,3,3,.3),'#fcb431')
   },2.8)
   const flame=plate(72,69,c=>{
      fill(c,'M36 5C45 16 52 29 47 39C43 51 25 51 22 40Q17 30 36 5Z',['#ffef90','#ffd040','#fff9c7'],[14,0,49,53],-1.33,376,0,1.16)
      flat(c,'M32 40Q28 34 37 25Q46 38 38 43Q35 44 32 40Z','#fff5ca')
   },2.52)
   function glow(c,x,y,t,a=1){
     c.save();c.globalAlpha*=a
     const z=rng(601)
     c.translate(x,y)
     for(let i=0;i<129;i++){
       let xx=z()*2-1,yy=z()*2-1,d=(1-yy*yy)*126
       mark(c,xx*d-9,yy*24,xx*d+23,yy*24-z()*3,i%3?'#ffd65e77':'#ffb62d73',1+z()*4)
     }
     c.restore()
   }
   function lamp(c,x,y,t,opt={}){
     const {turn=0,paper=true,cap=0,brightness=1,angle=0}=opt
     c.save();c.translate(x,y);c.rotate(angle);frame(c,-80,-194)
     const z=rng(601+phase(t))
     for(let k=0;k<28;k++){
       let u=-30+54*z(),v=-25-65*z()
       mark(c,u,v,u+2,v-4,'#fff3bd8e',1.5)
     }
     c.save();c.translate(-1-9*turn,-23)
     c.scale(1-.13*turn,1+.058*sin(t*6)+.04*sin(t*18));flame(c,-35,-49);c.restore()
     if(turn>0.01){
       c.save();c.translate(34-52*turn,-103);c.scale(1.025*turn,1);side(c,-5,0);c.restore()
       zig(c,[34-52*turn,-100,35-52*turn,-16],7.2,night,683,0)
       mark(c,33-52*turn,-96,34-52*turn,-24,'#eece89',.91)
     }
     if(brightness<1){c.save();c.globalAlpha=.8*(1-brightness);flat(c,'M-36 -98L32 -99L34 -14H-35Z','#543844');c.restore()}

     c.save();c.translate(22-37*turn,-109);c.scale(1-.3*turn,1)
     c.rotate(-1.95*(1-cap))
     fill(c,'M-6 -2L6 -2L7 28Q0 33 -7 28Z',brass,[-9,-5,19,41],-1.4,38,1.6,.8,night)
     flat(c,ring(0,1,3,3,.2),night)
     c.restore();c.restore()
   }
 return {glow,lamp} } return {make} })()
;
/* 白纸河 • 桥下。一只翅膀，半张嘴。
 * 画幅锚点在水纹正中。state 单位秒，自各自被惊醒起算，负值闭眼。
 * 角色 2 是同窝的小个子，同样的 size 下自带 83% 的比例。 */
;

;
const Sock20=(()=>{
 const {plate,fill,flat,line,ink,paper,rng,ring,mark,PI,sin,cos,min,max,abs,floor,hypot,sat,mix,s,E,bump,wave,K,path,phase,splinter,zig,shadow,gleam}=BeamInk
 const red=['#e83a23','#f1552c','#cb2d19'],snow=['#fff0ce','#ffe3b0','#fff6e0'],dark='#331e1a'
 const outline='M-55 88 Q-53 43 -42 8 Q-37 -15 -21 -18 C-4 -22 20 -21 33 -22 Q56 -23 57 -3 C58 17 40 20 9 22 Q1 45 0 87 Q-21 96 -55 88 Z'
 function knit(c,t){
   let col=phase(t)
   fill(c,outline,red,[-60,-27,122,121],-1.27,726,2.9)
   c.save();c.clip(new Path2D(outline))
   fill(c,'M27 -30 Q9 -9 31 28 H69 V-30Z',snow,[16,-32,55,62],-1.67,735,3)
   fill(c,'M-55 0 Q-27 -7 -29 9 Q-28 23 -48 24Z',snow,[-58,-4,33,34],-1.1,363,2.1)
   for(let y of [37,51])zig(c,[-58,y-7,-30,y,-5,y+2,9,y+3],5,'#ffe5b8',65+y,.035)
   splinter(c,75+col,-51,-21,109,110,135,['#fff7ce73','#f9764457','#fff3cb57'],1.6,-1.15,9)
   for(let i=0;i<4;i++){let x=-40+11*i;zig(c,[x,23+i,x+2,29+i,x+7,24+i],1.35,'#9a2921',10+i,.08)}
   c.restore()
   line(c,outline,3.3,dark)
   const cuff='M-58 69 Q-25 75 3 73 L3 91 Q-26 96 -60 88Z'
   fill(c,cuff,snow,[-60,66,66,32],-1,985,2);line(c,cuff,2.8,dark)
   for(let i=0;i<10;i++)mark(c,-54+i*5.7,73+4*sin(.22*i),-56+i*5.7,86+4*sin(.22*i),'#b87955',1.45)
 }
 function bind(x,y,h,o){
   const far=o.far||[x-h*.261,y-h*.284],near=o.near||[x+h*.27,y-h*.277]
   return {...o,far,near}
 }
 function measure(x,y,h,o={}){
   const pose=bind(x,y,h,o),G=BeamBlack.measure(x,y,h,pose),k=h/535,theta=pose.lean||0
   let r=sat(o.wiggle||0)
   const pt=([X,Y])=>{
     let a=7*k,b=(-21+r*4)*k
     return o.socks?[X+a*cos(theta)-b*sin(theta),Y+a*sin(theta)+b*cos(theta)]:[X,Y]
   }
   return {...G,pose,left:pt(G.farHorn),right:pt(G.nearHorn)}
 }
 function make(){
   const g=BeamBlack.make(),l=BeamLight.make()
   function draw(c,x,y,h,t=0,o={}){
     const {far,pose,near,nearHorn,farHorn}=measure(x,y,h,o),k=h/535
     function lamp(front){
       if(o.noLamp)return
       c.save();c.translate(...far);c.rotate(o.swing||0);c.scale(h/744,h/744);c.translate(0,172)
       if(front){c.beginPath();c.rect(-114,-138,228,203);c.clip()}
       l.lamp(c,0,0,t,{paper:false});c.restore()
     }
     lamp(false);g.draw(c,x,y,h,t,pose);lamp(true)
     if(o.socks){
      for(let [i,v] of [farHorn,nearHorn].entries()){
        c.save();c.translate(...v);c.rotate((o.lean||0)+.025*i)
        let q=sat((o.wiggle||0)*(i?1:.39))
        c.scale(k,k);c.translate(0,84);c.scale(1+.055*q,1-.042*q);c.translate(0,-84)
        knit(c,t+i);c.restore()
      }
     }
   }
   return {draw,measure,knit}
 }
 return {make,measure,knit}
})()


;

window.addEventListener('hashchange',()=>{if(location.hash!=='#main')decorate()})
decorate()
})()
