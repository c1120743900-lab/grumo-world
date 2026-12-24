;
// 格鲁莫 · 前排的角。近景以黑毛分束，让座的背影。
// 图像坐标采用 1000 单位高的纸张。每个舞台层单独上色，静止时不反复铺满纸张。
;(()=>{
const {PI,sin,cos,min,max,hypot,abs,floor,round}=Math,TAU=PI*2
const p=x=>Math.max(0,Math.min(x,1)),e=(x,a,b)=>(x=p((x-a)/(b-a)),x*x*(3-2*x)),swing=(t,a,b,c)=>e(t,a,b)*(1-e(t,b,c))
const on=(g,x,y,angle=0,sx=1,sy=sx)=>{g.save();g.translate(x,y);g.rotate(angle);g.scale(sx,sy)}
const oval=(x,y,u,v,a=0)=>{let path=new Path2D();path.ellipse(x,y,u,v,a,0,TAU);return path}
const path=d=>typeof d==='string'?new Path2D(d):d
const fill=(g,d,c)=>{g.fillStyle=c;g.fill(path(d))}
function line(g,d,c,w){g.strokeStyle=c;g.lineWidth=w;g.stroke(path(d))}
function seg(g,x,y,X,Y,c,w){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.lineWidth=w;g.strokeStyle=c;g.stroke()}
function dots(g,x,y,u,v,c,a=0){fill(g,oval(x,y,u,v,a),c)}
const ink='#141820',white='#fff0cc',gold='#ffd26a',smoke='#0a172c'
function rng(seed){let z=seed|0;return ()=>((z=Math.imul(z,1664525)+1013904223|0)>>>0)/4294967296}
function rough(g,d,col,w,key=0){
 const r=rng(130+key),q=path(d)
 g.save();let a=g.globalAlpha
 for(let j=0;j<3;j++){
  g.save();g.translate(j?(r()-.5)*w:0,j?(r()-.5)*w:0)
  g.globalAlpha=a*(j===0?.88:.71);if(j)g.setLineDash([w*(1.3+4*r()),w*(.8+r())])
  line(g,q,col,w*(j?.24+.3*r():.85));g.restore()
 }
 g.restore()
}
// Side of the crayon, overdrawn with the tip. A separate palette for each material.
function wax(g,d,x,y,w,h,colors,seed,dir=-.84,size=1,cover=1,outline=0){
 const r=rng(seed),q=path(d),[base,a,b,c,glint]=colors
 if(base)fill(g,q,base)
 g.save();g.clip(q)
 const vx=cos(dir),vy=sin(dir),n=min(5800,max(3,floor(w*h*cover/(155*size*size))))
 const alpha=g.globalAlpha
 for(let i=0;i<n;i++){
   const X=x+r()*w,Y=y+r()*h,span=size*(9+r()**2*92),U=X+vx*span,V=Y+vy*span
   let t=r(),light=t>.959,col=light?(glint||white):t>.7?c:t>.37?b:a
   let wd=light?size*(.56+r()*1.55):size*(.8+r()**3*13)
   let u=X-vx*span*.42,v=Y-vy*span*.42,xx=U-vx*span*.43+(r()-.5)*4*size,yy=V-vy*span*.43+(r()-.5)*5*size
   g.globalAlpha=alpha*(.09+.53*r()**2)
   seg(g,u,v,xx,yy,col,wd)
   if(wd>size*3){g.globalAlpha=alpha*(.05+.42*r());seg(g,u-vy*wd*.57,v+vx*wd*.57,xx-vy*wd*.59,yy+vx*wd*.59,c,.86*size)}
   if(i%4===2){
    g.globalAlpha=alpha*(.11+.69*r())
    let offset=r()*.7,x0=u+(xx-u)*offset,y0=v+(yy-v)*offset,br=size*(.72+4*r())
    seg(g,x0,y0,x0+br*vx,y0+br*vy,i%3?glint||white:b,size*(.53+1.2*r()))
   }
 }
 g.restore()
 if(outline)rough(g,q,ink,outline,seed)
}
function asterisk(g,x,y,r,col,angle=0){
 const s=new Path2D()
 for(let i=0;i<10;i++){
   const a=i*PI/5-1.45+angle,t=i%2?r*.42:r
   s[i?'lineTo':'moveTo'](x+cos(a)*t,y+sin(a)*t)
 }
 s.closePath();fill(g,s,col);rough(g,s,'#3f2334',r*.12)
}
const velvet=['#8d2933','#e14826','#410f29','#bc3331','#ffcb85']
const seat=['#602238','#912937','#361935','#b04036','#ef945c']
const blue=['#102949','#0c1931','#315981','#243d67','#91a6b7']
const timber=['#6b3a34','#432638','#ac643b','#c77e42','#eab270']
function back(g,x,y,w,h,dist){
 on(g,x,y,(x<0?-1:1)*.018)
 g.scale(w/200,h/188)
 const shape='M-110 205 L-106 39 Q-103 -5 -24 -5 C66 -8 102 12 104 36 L110 202 Z'
 fill(g,shape,'#0b1426');rough(g,shape,smoke,10)
 wax(g,'M-96 182 L-95 43 C-99 -2 88 -12 92 44 L95 196Z',-96,10,194,180,dist?['#361830','#2a1530','#732239','#9a383b','#c68d64']:seat,727+floor(x),1.58,1.3,.83,5)
 rough(g,'M-86 133 L-83 44 C-84 6 55 5 77 35 L82 105',dist?'#844034':'#d46d39',3)
 seg(g,-93,84,-93,145,'#411927',4)
 g.restore()
}
function stage(W,unit){
 const hW=W*.5,slim=W<930,pro=min(W*.47,675),ratio=pro/570,
   y=slim?595:571,arch=slim?98:58
 const background=unit(W,1000,g=>{
  wax(g,oval(0,500,1900,1700),-hW,0,W,1000,['#08172c','#223451','#0d1933','#172644','#8a8798'],462,-.96,1.5,.54)
  for(const a of [-1,1]){
   on(g,0,0,0,a,1)
   let x=pro*.89
   for(let j=0;j<max(1,(hW-x)/93);j++){
     on(g,x+j*95,13,-.023+j*.03)
     wax(g,'M-32 -20 Q22 256 -30 640 L150 572 Q93 298 126 -20Z',-31,0,180,612,['#15203a','#141122','#4c2f48','#412345','#c88755'],144+j,1.5,1.3,.79)
     rough(g,'M3 -9 Q24 405 7 586','#704248',4)
     rough(g,'M12 202 L127 76M106 93 L130 254','#08162d',6)
     g.restore()
   }
   g.restore()
  }
  wax(g,'M'+(-hW)+' 616 Q-30 528 '+hW+' 615 L'+hW+' 1100 H'+(-hW)+'Z',-hW,584,W,500,['#0c1631','#020f21','#402139','#422236','#ac7958'],353,-.05,1.43,.55)
  // A strip of stage between the two drapes
  on(g,0,y,0,ratio,1)
  wax(g,'M-564 -108 Q0 -140 564 -104 L597 3 Q22 34 -596 0 Z',-578,-118,1150,164,['#d28a4e','#a95635','#f9ce79','#d28c4a','#ffedac'],146,-.059,1.12,1)
  for(let i=-6;i<=6;i++)seg(g,81*i,-97,96*i,9,'#794030',3)
  rough(g,'M-584 -32 Q74 -11 574 -28','#7c3b36',2.85)
  wax(g,'M-584 -4 Q0 17 590 -2 L609 64 Q89 94 -610 64Z',-609,0,1218,80,timber,17,.03,.94,1,5)
  rough(g,'M-584 -5 Q1 17 577 -6','#eda950',5)
  for(let i=-7;i<=7;i++){
   const x=74*i,Y=4-.000037*x*x
   const bulb=min(1,ratio**.48)
   dots(g,x,Y,19,12*bulb,ink);dots(g,x,Y-7*bulb,12,10*bulb,'#e97b27')
   dots(g,x,Y-8*bulb,8.9,8.6*bulb,'#ffdc81');dots(g,x-2,Y-9*bulb,4,6*bulb,'#fff5be')
  }
  g.restore()
 })
 const halves=[-1,1].map((side,i)=>unit(pro*1.53,645,g=>{
  on(g,0,0,0,ratio,1)
  g.clip(path('M-22 1 Q-32 210 -13 293 Q-4 370 -20 '+(y-60)+' Q240 '+(y-48)+' 620 '+(y-63)+' V0 Z'))
  const D='M-181 -7 L746 -5 L685 '+(y-71)+' Q360 '+(y-37)+' -32 '+(y-61)+'Z'

  wax(g,D,-186,-3,906,y-44,velvet,920+i,1.62,.92,1.26)
  for(let j=0;j<14;j++){
    const X=-163+j*69
    let d='M'+X+' -8 Q'+(X+18)+' 225 '+(X+46)+' '+(y-68)+' l27 -1 Q'+(X+21)+' 239 '+(X+53)+' 1Z'
    wax(g,d,X,0,90,y-59,j%3?['#6e1d32','#9e2d32','#4d1427','#55142d','#dd5432']:['#a03632','#a62427','#d44e2b','#831e35','#ff8546'],35+j,1.49,.78,.95)
    rough(g,'M'+(X+23)+' 2 Q'+(X+17)+' 234 '+(X+46)+' '+(y-71),'#4c1226',5.8)
  }
  const f='M-24 -12 Q-29 202 -13 279 Q-4 381 -19 '+(y-64)+' L41 '+(y-58)+' L36 0Z'
  wax(g,f,-33,-9,89,y-48,['#b1362e','#781529','#df4528','#8f202a','#ffad58'],182,1.53,.69,1.5)
  rough(g,'M-17 -28 Q-30 219 -12 287 Q-3 369 -17 '+(y-61), '#330d22',7)
  rough(g,'M-25 -28 Q-35 215 -18 280 Q-9 369 -24 '+(y-64),'#e05d31',5)
  g.restore()
 },.34))
 const sides=[0,1].map(j=>unit(W,682,g=>{
   on(g,0,0,0,(j?-1:1)*ratio,1)
   const b='M-683 -24 L-406 12 Q-403 236 -519 351 Q-471 448 -463 '+(y-19)+' Q-570 '+(y+9)+' -635 '+(y-20)+'Z'
   wax(g,b,-673,-4,279,y+14,['#9d2930','#682234','#e0422c','#c1302a','#ffca86'],8236,1.68,1,1.5,7)
   for(let i=0;i<6;i++){
    const x=-449-32*i
    let f='M'+x+' -5 Q'+(x+18)+' 246 '+(-523-i*12)+' 353 Q'+(-462-i*17)+' 474 '+(-491-i*21)+' '+(y-13)
    rough(g,f,i%2?'#621333':'#d9492c',12)
   }
   rough(g,'M-578 349 Q-549 356 -501 337 L-505 355 Q-533 363 -592 372','#f6b33d',9)
   rough(g,'M-497 346 Q-447 411 -488 438','#e2aa4b',6)
   wax(g,'M-491 429 L-512 468 L-460 459 L-479 432 Z',-510,431,55,42,['#e19b2d','#e25827','#ffeb89','#ffbc31','#fee59d'],33,1.49,.51,1,3)
   g.restore()
   on(g,0,0,0,j?-1:1,1)
   const x=min(60,pro*.1)-pro
   const d='M'+(x-40)+' -16 L'+(x-4)+' 12 Q'+(x-10)+' 195 '+(x-45)+' 569 L'+(x-121)+' 576Z'
   wax(g,d,x-119,0,122,567,['#161930','#472440','#0d1b32','#182b42','#bc8a65'],41,1.71,1.5,1.1,6)
   rough(g,'M'+(x-4)+' 105 Q'+(x-23)+' 468 '+(x-47)+' 542','#8a623e',3)
   g.restore()
   }))
 const frame=unit(W,682,g=>{
  on(g,0,arch-73,0,ratio,1)
  const top='M-639 -4 L655 -4 L636 148 Q445 225 312 145 Q115 228 -1 142 Q-154 219 -326 149 Q-447 211 -636 154Z'
  wax(g,top,-635,0,1285,210,['#8f2833','#cc3933','#72132c','#ba352d','#e8874d'],82,1.49,1.22,1.1,7)
  rough(g,'M-627 143 Q-451 202 -326 138 Q-150 207 -1 132 Q111 215 313 134 Q460 213 631 135','#eb9936',9)
  for(let i=-4;i<=4;i++){
    const X=i*123+3,Y=101+7*cos(i*2.67)
    on(g,X,Y,i*.23,slim?1.36:1,slim?max(.55,1.36*ratio):1)
    asterisk(g,0,0,i%2?13:19,gold)
    g.restore()
  }
  g.restore()
  // Forest ceiling, an irregular opening cut in dark paper.
  const roof='M'+(-hW-3)+' -14 H'+(hW+4)+' V64 Q'+(.84*pro)+' '+(arch+13)+' '+(.65*pro)+' '+(arch-9)+' Q0 '+(arch+20)+' '+(-.63*pro)+' '+(arch-14)+' Q'+(-.98*pro)+' '+(arch+1)+' '+(-hW-4)+' 50Z'
  wax(g,roof,-hW,-10,W,150,['#101b33','#3a2637','#15213a','#0a152c','#76504a'],73,-.74,1.3,.98,4)
 })
 return {background,halves,sides,frame,y,pro,ratio}
}

function audience(W,unit,art){
 const h=W/2,mob=W<877,k=mob?.85:1.12
 const gallery=unit(W,604,g=>{
  g.translate(0,118)
  const r=rng(123)
  function backHead(x,y,radius,i){
   const hues=['#0d2544','#111831','#271a31','#193240','#3b2433','#754030']
   const tone=hues[i%hues.length]
   const top='M-68 188L-67 111 Q-72 -9 -1 0 Q72 -1 68 108L69 172Z'
   on(g,x,y,(r()-.48)*.3,.013*radius)
   if(i%6===3||i%6===0){
    fill(g,'M-44 21 L-42 -50 L-20 15 M-3 18 L20 -44 L18 29',tone)
    rough(g,'M-42 9L-42 -44L-25 6M0 9L17 -39L15 9','#c07c43',2)
   }
   if(i%6===2){
    for(let i=-1;i<=1;i+=2){
      seg(g,i*21,23,i*33,-18,tone,9);dots(g,i*33,-21,14,14,tone)
      dots(g,i*33-6,-26,5,5,'#dda361')
    }
   }
   wax(g,top,-70,-5,143,114,[tone,'#1b1c32','#0f1b34','#30223c','#ffb967'],i+940,.94,1.02,1.2,3.2)
   rough(g,'M-55 33 Q-19 -17 33 9','#c88553',3)
   g.restore()
  }
  for(let j=0;j<2;j++){
   let w=(j?174:116)*k,n=Math.ceil(W/w/2)
   for(let i=-n;i<=n;i++){
     const x=(i+.3*(j?-.88:1))*w,b=110+j*133+22*sin(i*1.974)
     if(abs(x)>h+w)continue
     backHead(x,b-(30+r()*60)*k,(.36+r()*.16)*w,i+17+j*16)
   }
   for(let i=-n;i<=n;i++)back(g,(i+.27*(j?-.83:1))*w,126+j*117+9*cos(i*1.66),w,w*.94,true)
  }
 })
 const cast=[],silhouette=new URLSearchParams(location.search).has("sil")
 // A few familiar neighbours turn sideways. Keep their original drawings, not generic faces.
 function neighbour(id,x,y,height,look,dark=.3,flip=1){
  const [x0,y0,,h]=art.body26[id]
  function stamp(u,dir,blink=0){
    const c=document.createElement('canvas');c.width=c.height=458
    const a={actor:c.getContext('2d'),id}
    return art.skin26(a,dark,u,dir,blink,0,-1)
  }
  const b=stamp(0,look)
  const glance=id===1?stamp(0,[.92,.29]):id===20?stamp(.98,look):null
    cast.push({id,x,y,b,glance,flip,k:height/(1.08*h),x0,y0})
 }
 if(mob){
   neighbour(1,-.361*W,656,min(150,.249*W),[.77,-.53],.26)
   neighbour(20,.449*W,681,min(176,.333*W),[-.78,-.34],.21)

 } else{
   neighbour(1,-W*.281,664,254,[.8,-.4],.27)
   neighbour(20,max(W*.286,min(.324*W,442)),683,min(308,.207*W),[-.87,-.27],.28)
   neighbour(28,-.42*W,704,143,[.57,-.72],.16)
   neighbour(19,W*.407,705,156,[-.59,-.72],.18)
   neighbour(34,-.47*W,862,298,[.58,-.89],.41)
   neighbour(7,W*.495,861,342,[-.69,-.66],.48)
 }
 const close=unit(W,402,g=>{
  const s=mob?W*.43:min(.226*W,342)
  for(let j=-1;j<=1;j+=2)for(let i=0;i<(mob?1:2);i++){
     const x=j*(h-(i+.36)*s)
     back(g,x,(mob?28:39)-i*12,s,266,false)
     let xx=x+j*.44*s,yy=201
     on(g,xx,yy,-j*.11,s/224,1)
     wax(g,'M-27 160 L-25 3 L24 2 L26 158Z',-31,0,60,159,blue,997,1.4,1,1,4)
     wax(g,'M-31 8 L-37 -11 L31 -18 L34 6 Z',-40,-22,86,30,timber,202,-.3,.75,1,4)
     g.restore()
  }
 })
 return function seats(g,t,u){
    gallery(g,0,395)
    for(const [j,a]of cast.entries()){
      const {id,x,y,b,glance,flip,k,x0,y0}=a
      const v=max(0,u<0?t:t-u)
      const seek=(swing(v,.19,.748,1.549)-.63*e(v,1.381,1.974))*(1-e(u,.69,1.481))
      const check=swing(u,.722,1.12,1.494),settle=e(u,1.346,1.734)
      const lean=id===1?seek+.4*check:0
      const gl=id===1?(u>1.071&&u<1.562):id===20?(v<1.39&&u<.754):false
      const offset=id===1?settle*8+3*swing(u,1.4,1.692,1.883):0
      on(g,x+lean*(mob?10:38)+(id===20?(mob?25:9)*e(u,.42,1.42):0),y-abs(lean)*(mob?31:46)+offset+(id===20?e(u,.517,1.202)*9:0),lean*.224,k*flip,k)
      g.translate(-(229+x0*1.08),-(229+y0*1.08))
      if(silhouette)g.filter='brightness(0)';g.drawImage(gl&&glance||b,0,0)
      g.restore()
    }
    close(g,0,706)
 }
}

function head(unit){
 const horn=j=>unit(105,164,c=>{
   const d=j?'M-32 139 C-29 93 -15 43 35 12 C19 45 8 86 8 142Z':'M-25 141 C-42 95 -15 34 27 11 C10 49 8 89 19 137Z'
   wax(c,d,-40,6,84,135,['#f8e8c3','#ded2b0','#fffbdf','#f1d291','#fff7dc'],79+j,-.94,.24,1.5)
   c.save();c.clip(path(d))
   for(let k=0;k<4;k++){
     const y=46+k*21,x=[16,4,-3,-7][k]+(j?0:2),s=j?.39:-.27
     const w=6+k*2.03
     rough(c,'M'+(x-w)+' '+(y-w*s)+' l'+w+' '+(w*s-1)+' l'+w+' '+(w*s+1),'#e78623',3.45,192+k)
   }
   c.restore();rough(c,d,'#121617',4.97)
   rough(c,d,'#824c26',.75)
 },.5,3.4)
 const horns=[horn(0),horn(1)]
 // Layers hinge around the hips. No face exists on this drawing.
 const palette=['#171817','#1f1d1b','#282527','#38302b','#d6c298']
 function layer(kind,seed,d,box,N){
   return unit(470,508,c=>{
     c.translate(0,202)
     const [x,y,w,h]=box,r=rng(seed)
     wax(c,d,x,y,w,h,palette,seed,1.49,.7,.91)
     c.save();c.clip(path(d))
     for(let j=0;j<N;j++){
       let X=x+r()*w,Y=y+r()*h,v=(X-x)/w*2-1,l=21+55*r()
       let dx=v*(kind===1?28:9)+(r()-.5)*8
       let a=new Path2D();a.moveTo(X,Y);a.quadraticCurveTo(X+dx,Y+l*.34,X+dx*1.15,Y+l)
       line(c,a,['#121518','#262222','#201f1c','#141717','#0f1213'][j%5],1.6+6*r())
       c.save();c.setLineDash([2+r()*4,3+r()*14,.76,6+r()*15])
       line(c,a,j%6?'#ffedc894':'#c8c7b787',.5+1.32*r()**3);c.restore()
     }
     c.restore()
   },.5,1.7)
 }
 const haunch=layer(0,204,'M-114 280Q-164 209 -146 98 Q-148 20 -109 -30Q-39 -91 91 -35 Q160 21 147 133Q151 225 110 279Z',[-178,-62,356,350],1050)
 const mane=layer(1,368,'M-133 89Q-155 1 -121 -64Q-78 -161 38 -131Q142 -111 140 69L114 77L118 98L71 88L72 126L37 100L18 135L-14 105L-46 122L-67 93L-95 114L-98 93Z',[-155,-153,306,278],940)
 const arm=layer(2,117,'M-47 159Q-71 19 -19 -40 Q14 -72 41 -16Q66 11 52 99Q46 203 -3 216 Q-32 211 -47 159Z',[-60,-55,123,273],502)
 function fringe(j,n){
  return unit(460,446,c=>{
    c.translate(0,179);let r=rng(200+n*19+j)
    for(let i=0;i<145;i++){
      let v=r()*1.91-.45+(j>0?0:.04),x=119*sin(v)*j,y=-119*cos(v)
      let d=19+r()*31,dx=sin(v)*j*16+5*j,dy=17+31*r()
      let q=new Path2D();q.moveTo(x,y);q.quadraticCurveTo(x+dx,y-d*.57*cos(v),x+dx+j*d*.42,y+dy)
      line(c,q,i%4?'#161816':'#2b2522',2+r()*5)
      c.save();c.setLineDash([r()*4,1+r()*7,.88,4+r()*3])
      line(c,q,i%4?'#f9e6bfaf':'#ffb861bf',.71+r()*1.16);c.restore()
    }
  },.5,1.85)
 }
 const locks=[fringe(-1,0),fringe(1,0)]
 // Raking light on short locks, drawn from the shoulder towards the elbow.
 const shoulderTuft=unit(174,231,c=>{
   const random=rng(992)
   for(let i=0;i<112;i++){
     const p=random(),x=-37+39*p*p,y=32-19*p+random()*81
     const trace=new Path2D()
     trace.moveTo(x+30,y-5)
     trace.quadraticCurveTo(x-13,y+11,x-11+random()*15,y+26+38*random())
     line(c,trace,i%5?'#1c1916':'#141717',2+random()*4.3)
     c.save();c.setLineDash([3.5+random()*7,4+random()*11,1,2.5])
     line(c,trace,i%6?'#f3e5c28a':'#fbbc619c',.72+random()*.8);c.restore()
   }
 },.5,1.84)
 const crownLight=unit(310,108,c=>{
   let random=rng(966)
   for(let i=0;i<72;i++){
     let x=88*random()-54,y=20+.0029*x*x+random()*16
     let mark=new Path2D()
     mark.moveTo(x+3,y);mark.quadraticCurveTo(x-15,y-3,x-19-random()*15,y+21+random()*12)
     line(c,mark,'#181818',3.2)
     c.save();c.setLineDash([1.8+3*random(),1+5*random(),1.5,4])
     line(c,mark,i%4?'#efbe7398':'#fce7abd4',.77+random()*.78);c.restore()
   }
 },.5,2)
 // The pelvis bears on the seat. At first only the near shoulder takes the tap.
 // Values are shoulder, crown, roll and hip, in separate beats, in stage coordinates.
 return function drawHead(g,u,mob,W,touch){
   const sc=mob?min(.81,W*.001528):min(1.156,W*.00098)
   const q=mob?min(1,W/462):1, jHit=touch&&touch[0]>0?1:-1
   const hit=e(u,-.019,.081)*(1-e(u,.17,.437)),listen=swing(u,.104,.269,.513)
   const brace=swing(u,.219,.425,.86)
   const hips=e(u,.465,1.048),shift=e(u,.273,.947)
   const lean=e(u,.367,1.012),catchUp=e(u,1.109,1.516)
   const soft=swing(u,1.294,1.505,1.747)
   const load=shift+.58*e(u,1.02,1.372),late=e(u,1.159,1.602)
   const hipX=(mob?.012:-.006)*W+q*((mob?10:17)*hips+6*late)
   const hipY=812,top=mob?506:505
   const shoulder=(hipY-top)/sc-105
   const roll=.027*jHit*hit-.038*listen+.154*shift+.123*catchUp
   const lower=6*hit+8*listen+12*brace+(mob?36:29)*shift+19*catchUp+4*soft
   const sx=((mob?34:48)*shift+(mob?14:23)*catchUp)*q/sc
   const sy=-shoulder+lower/sc
   on(g,hipX,hipY,0,sc)
   on(g,sx*.71,sy+74,roll*.7)
   haunch(g,0,-202);g.restore()
   for(const j of [-1,1]){
     // Braced arm tucks against the back; the free arm lags in a separate arc.
     const onSeat=j===1
     const support=onSeat?e(u,.218,.652):e(u,.464,1.13)
     const give=(j===jHit?23:3)*hit
     const x=j*(115+14*brace-12*support)+sx*(onSeat?.66:.62)-3
     const angle=j*(-.068+.062*support)+(onSeat?-.121*brace+.102*load:.078*brace+.058*load)
     const armY=sy+79+j*(9+14*load)+give-(onSeat?39*brace:9*load)
     on(g,x,armY,angle)
     arm(g,0,-202)
     on(g,0,-65,0,-j,1)
     shoulderTuft(g,0,0);g.restore()
     g.restore()
   }
   // The left elbow glides around the bearing arm; these broken strokes follow the fold.
   const fold=e(u,.318,.962)*(1-.51*late)
   on(g,-104+sx*.56,sy+89-9*load,.16*fold)
   g.globalAlpha*=.28+.53*fold
   for(let i=0;i<13;i++){
     const y=i*3,dx=4*cos(21*i),trace=new Path2D()
     trace.moveTo(24+dx,y-49)
     trace.quadraticCurveTo(-7+dx,y-11,-12+dx,y+58)
     line(g,trace,'#151516',3)
     g.setLineDash([4+sin(i),6+2*cos(i),1,13])
     line(g,trace,i%4?'#ebcc9982':'#f7e0b3bc',1.17)
     g.setLineDash([])
   }
   g.restore()
   // Small head turn *away* from the opening. The horns and crown share their root.
   const angle=-.055*listen+.087*lean+.161*late+.026*soft
   const crownX=q*((mob?32:49)*lean+(mob?22:42)*late-4*listen)/sc
   const crownY=-shoulder+(6*listen+9*hit+
      (mob?31:25)*e(u,.352,.924)+(mob?27:21)*catchUp+6*soft)/sc
   on(g,crownX,crownY,angle)
   on(g,-64,-252,-.12);horns[0](g,0,0);g.restore()
   on(g,54,-262,.009);horns[1](g,0,0);g.restore()
   mane(g,0,-202)
   for(const j of [-1,1]){
     const trough=(j===jHit?11:1)*hit+2*listen
     const delay=.144*(lean-e(u,.448,1.123))+.13*(late-e(u,1.217,1.71))
     on(g,-7*delay,trough,-delay);locks[j>0?1:0](g,0,-179);g.restore()
   }
   crownLight(g,0,-153+3*hit)
   g.restore();g.restore()
   if(touch&&u>=0&&u<.28){
     const press=swing(u,-.038,.066,.28)
     const x=touch[0]-hipX,y=touch[1]-(hipY-shoulder*sc)
     if((x/(161*sc))**2+(y/(141*sc))**2<1&&touch[1]<779){
       on(g,touch[0],touch[1]+4*press,roll,sc)
       g.globalAlpha*=press
       for(let i=-6;i<=6;i++){
         const a=i*2.35,b=-13+3*cos(i)
         const lock=new Path2D()
         lock.moveTo(a,b)
         lock.quadraticCurveTo(a+2,b+16,a+9*jHit*press,8+2*sin(i))
         line(g,lock,i%4?'#0d1014':'#b79769',i%4?3:1.2)
       }
       g.restore()
     }
   }
 }
}


function grove(W,unit,art){
 const h=W*.5,mobile=W<930
 const r=rng(1175)
 const radius=min(200,W*.31),H=min(489,W*.943),height=mobile?800:826
 const hx=mobile?W*.083:min(125,W*.079),hy=height
 const deep=['#0e2341','#12345b','#143e68','#234361','#85a4ad']
 const jade=['#16424a','#0f3345','#2b6063','#265959','#a2b176']
 const flat=['#08192f','#0a1727','#122847','#203446','#566c6f']

 function spray(g,x,y,w,b,pal,framing=false){
   const bank=new Path2D()
   bank.moveTo(x-w,framing?y:y+b*.2)
   for(let i=0;i<=26;i++){
    let u=i/26,v=sin(u*PI),X=x+w*(u*2-1),Y=y-b*(.3+r()*.4)*v
    bank.lineTo(X,Y)
    bank.lineTo(X+w*(.04+.18*r()),Y-b*(.09+r()*.36))
   }
   if(framing){
     bank.quadraticCurveTo(x+w,y+107,x+w*.67,1147)
     bank.lineTo(x-w*.05,1159)
     bank.quadraticCurveTo(x-w*.33,y+b*.28,x-w,y)
   }else{
     bank.lineTo(x+w,y+b*.46);bank.lineTo(x-w,y+b*.42)
   }
   bank.closePath()
   wax(g,bank,x-w,y-b,w*2,framing?1160-y+b:b*1.4,pal,~~(r()*6125),-.88,1.25,.83)
 }
 function sprig(g,x,y,a,s){
   on(g,x,y,a,s)
   rough(g,'M-2 4Q9 -41 -13 -113','#488577',2.16)
   for(let i=0;i<3;i++){
      const X=-4*i
      on(g,X,-8-i*28,-.24,1,1)
      const d='M1 -6Q3 -37 37 -53Q26 -21 1 -6Z M0 -3Q-30 -14 -32 -41Q-11 -37 0 -3Z'
      wax(g,d,-36,-50,72,51,['#286663','#23494c','#50846a','#367973','#e1d795'],158+i,-1,.4,.87)
      seg(g,2,-8,18,-33,'#558f6b',1.68)
      seg(g,-1,-4,-21,-27,'#598d72',1.52)
      g.restore()
   }
   g.restore()
 }
 // The sky, the alder trunks, the clearing, the interlocking low boughs and the foreground
 // all have their own silhouettes. Only the boughs cross a sightline.
 const ceiling=unit(W,505,g=>{
   let fringe=new Path2D();fringe.moveTo(-h-2,-2);fringe.lineTo(h+3,-2)
   for(let i=0;i<=56;i++){
     let x=h+3-(W+6)*i/56,y=399+22*cos(8*i/56)+r()*22
     fringe.lineTo(x+14,y+15);fringe.lineTo(x,y-3)
   }
   fringe.closePath()
   wax(g,fringe,-h,0,W,480,['#142f52','#1c4264','#25496a','#112542','#a1bac3'],473,-.71,1.32,1.2)
   for(let i=0;i<57;i++){
     const X=(r()-.5)*W,Y=r()*363
     if(i%15)seg(g,X,Y,X+1+r()*3,Y-1-r()*3,'#ffdd9b',r()*1.6+.55)
     else asterisk(g,X,Y,6+6*r(),'#f6d380',i)
   }
 })
 const trees=[-1,1].map((j,idx)=>unit(h+222,1050,g=>{
   g.translate(216,0)
   const rise=idx?31:0
   // A cut silhouette prevents the side of the backing paper showing when the wings part.
   g.save()
   const border=new Path2D()
   border.moveTo(h+10,-3);border.lineTo(-19,-3)
   border.quadraticCurveTo(-25,109,31,246)
   for(let i=0;i<=46;i++){
     const y=246+i*16
     const x=-24-96*e(y,295,773)+25*sin(i*.29+idx)+16*cos(i*.41+.8)
     border.lineTo(x+11,y+11)
     border.quadraticCurveTo(x-11,y+4,x-15-13*sin(i*5.95),y-24-24*sin(i*2.813))
   }
   border.lineTo(-117,1048);border.lineTo(h+10,1048);border.closePath();g.clip(border)
   const path0='M-124 923 Q-95 782 -82 '+(535-rise)+' Q-60 '+(386-rise)+' '+(.27*h)+' 343 Q'+(.53*h)+' 232 '+(.758*h)+' 105 L'+(h+3)+' 0 L'+(h+6)+' 932Z'
   wax(g,path0,-133,111,h+156,779,deep,412+j,-.82,1.37,.91)
   for(let i=0;i<7;i++){
     const d=h*(i*.168)-.063*h,base=377+61*r()-d*.36
     spray(g,d,base+42,min(221,h*.25),129+68*r(),deep)
   }
   for(let i=0;i<(mobile?2:5);i++){
     const k=mobile?i*.39:i*.136
     on(g,h*(.54+k),-6,.092*i-.03,.81+.31*r(),1.03)
     const branch='M-28 851 Q-48 560 2 322 L-173 13 L-122 -60 L48 255 L191 77 L219 85 L65 370 Q6 513 90 899Z'
     wax(g,branch,-171,0,370,950,i%2?flat:['#122849','#142949','#1d3655','#1f3b60','#85a4ad'],i+8,1.34,1.6,.59)
     rough(g,'M29 592 L15 348 L-89 173','#295074',4.11,42)
     rough(g,'M45 383 L115 240 L100 171','#0a1c37',7.2,32)
     g.restore()
   }
   for(let i=0;i<5;i++)spray(g,i*h/4-17,752,min(h*.53,367),235+155*r(),jade)
   g.restore()
   for(let i=0;i<4;i++){
     const t=845-87*i+19*cos(i*1.42+j)
     const x=-86+26*i
     g.save();g.globalAlpha=.69
     sprig(g,x,t,-.67+.25*sin(i),.822)
     sprig(g,x-9,t+46,-.235,.618)
     g.restore()
   }
 },0))
 const ground=unit(W,355,g=>{
   g.translate(0,-685)
   const ridge='M'+(-h-3)+' 718 Q-81 767 '+(h+3)+' 709 V1100 H'+(-h-4)+'Z'
   wax(g,ridge,-h,708,W,343,['#1d3951','#162d46','#306067','#264747','#eacf84'],470,-.05,1.07,1.61)
   const order=rng(1183)
   for(let i=0;i<167;i++){
     const t=i/166,x=(t-.5)*W,y=(1-t)**2*718+2*t*(1-t)*767+t*t*709
     const len=4+order()*16
     seg(g,x,y+3,x+len*.87,y-len*.74,i%4?'#234e51':'#3e6961',2+order()*5)
   }
   for(let i=0;i<252;i++){
     let X=(r()-.5)*W*.68,Y=767+137*r(),z=7+33*r()
     seg(g,X,Y,X+z,Y-z*.18,i%6?'#48736e':'#c4ab68',r()*2.48)
   }
 })
 const arbor=unit(W,810,g=>{
   // Painted thicket behind the actor. The camera passes above it.
   g.translate(0,-219)
   const cut=new Path2D()
   cut.moveTo(-h-3,1030)
   for(let i=0;i<=60;i++){
     const x=-h-4+(W+8)*i/60,y=295+19*cos(PI*4*i/60)+r()*18
     cut.lineTo(x-9,y+13);cut.lineTo(x,y);cut.lineTo(x+5,y+16)
   }
   cut.lineTo(h+5,1030);cut.closePath()
   wax(g,cut,-h,257,W,798,['#0e2841','#173a4c','#123b4c','#16435a','#9aab87'],571,-1.16,1.56,.72)
   for(let j=0;j<9;j++)spray(g,(j*.125-.5)*W,452,min(175,W*.21),113+24*r(),flat)
   for(let j=0;j<9;j++)spray(g,(j*.125-.5)*W,659,min(215,W*.22),227+136*r(),jade)
   for(let j=0;j<4;j++){
     const x=(j/3-.5)*W
     sprig(g,x+32*r(),490+31*r(),-.42+r()*.53,.68+.29*r())
     if(j!==1)sprig(g,x+67*r(),511+38*r(),.61,.48+.22*r())
   }
 })
 const edge=[-1,1].map(j=>unit(h+4,1128,g=>{
   on(g,h*.96,0)
   const d='M-48 850 Q19 482 -31 247 L-198 -10 L-10 -26 L58 77 L115 812Z'
   wax(g,d,-210,0,300,811,flat,2153+j,1.25,1.45,1.24)
   g.restore()
   on(g,0,0,0,1,-1)
   for(let i=0;i<=3;i++)spray(g,h*(.41+.18*i),-3-6*i,min(h*.29,137+75*r()),(41+23*i+29*r())*(mobile?1.04:1),flat)
   g.restore()
   for(let i=0;i<3;i++)spray(g,h-.074*h*i,843,min(312,h*.33),230*r()+216,flat,true)
   spray(g,h*.95,1006,h*.31,228,flat,true)
   for(let i=0;i<4;i++)sprig(g,h*.985,.78*1000,.04*i-.78,.94)
   for(let i=0;i<4;i++)sprig(g,h*(.585+.233*r()),890,1.02*(r()-.5),.62+.28*r())
 },0))
 const grass=unit(W,228,g=>{
   for(let j=0;j<7;j++)spray(g,(j*.17-.5)*W,238,W*.34,97+r()*79,flat)
   for(let j of [-1,1])spray(g,j*h*.76,193,W*.32,153,flat)
 })


 const moon=unit(radius*2+32,radius*2+32,g=>{
   g.translate(0,radius+14)
   wax(g,oval(0,0,radius,radius*.996),-radius,-radius,radius*2,radius*2,['#f5c265','#e4a036','#f7d880','#f0b24d','#fff0ab'],744,-.72,.81,2.11)
   let v=rng(444)
   for(let k=0;k<900;k++){
     let a=v()*TAU,X=radius*cos(a),Y=radius*sin(a)
     seg(g,X-4,Y+3,X+5,Y-5,k%3?'#ffda75':'#f7c152',v()*2)
   }
 })
 const light=art.BeamLight.make(),body=art.BeamBlack.make()
 const mix=(a,b,q)=>a+(b-a)*q
 let backdrop,readyBody=false,inked=false
 function bake(bay,w,hh){
   if(!readyBody){
     const a=document.createElement('canvas');a.width=224;a.height=266
     const c=a.getContext('2d');c.lineCap=c.lineJoin='round'
     body.draw(c,119,241,207,0,{far:[43,168],near:[171,190],lean:-.022,gaze:[-.81,.58]})
     light.lamp(c,44,211,0,{brightness:.032,paper:false,cap:1})
     a.width=a.height=1;readyBody=true
   }
   if(!bay||backdrop)return
   const k=1000/hh
   backdrop=unit(W,1000,g=>{
     on(g,-h,0,0,k);bay.draw(g,w,hh,1);g.restore()
   })
 }
 function draw(g,t,u,f,bay,w,hh) {
   const revealed=e(u,2.177,3.526)
   const progress=bay?p((f-1.201)/1.584):0,travel=e(progress,0,1),k=1000/hh
   const geo=bay?.geometry(w,hh)
   const [destX,destY,destR]=geo?.moon||[.34*w,hh*.21,hh*.11]
   const [endX,endY,endH]=geo?.ger||[w*.7,hh*.81,hh*.22]
   const m=mix(-min(W*.038,57), mobile?-.048*W:-W*.065,revealed)
   const moonPass=e(progress,0,.636)
   const mx=mix(m,destX*k-h,moonPass),my=mix(mobile?291-63*revealed:262-52*revealed,destY*k,moonPass)
   const R=mix(mix(min(mobile?76:69,W*.158),min(157,W*.255),revealed),destR*k,moonPass)
   const gx=mix(hx,endX*k-h,e(progress,0,.707)),gy=mix(hy,endY*k,travel),gh=mix(H,endH*k,travel)
   const lit=e(f,.768,1.046)
   if(travel){
     bake(bay,w,hh)
     const view=1+.171*(1-e(progress,.06,.83))
     on(g,gx,gy,0,view);backdrop(g,h-endX*k,-endY*k);g.restore()
   }
   if(travel<1){
     ceiling(g,0,-470*e(progress,.363,.826))
     for(let j=0;j<=1;j++){
       const side=j?1:-1,slide=e(progress,j?.289:.207,j?.869:.763)
       on(g,side*slide*(h+228),-3*slide,0,side,1)
       trees[j](g,-216,0);g.restore()
     }
     ground(g,0,685+320*e(progress,.533,.952))
   }
   const bite=[mx-.688*R,my+.665*R]
   const peel=e(f,.095,.241)
   function disc(){
     if(bay?.moon&&travel>0){
       bay.moon(g,mx,my,R,false)
       if(travel>=1)return
       g.save();g.globalAlpha*=1-travel
     }
     on(g,mx,my,0,R/radius);moon(g,0,-radius-14);g.restore()
     if(bay?.moon&&travel>0&&travel<1)g.restore()
   }
   function discCut(){
     g.save()
     if(peel>0){
       const mask=oval(...bite,R*.204,R*.204)
       mask.rect(-h-10,-5,W+20,1010);g.clip(mask,'evenodd')
     }
     disc();g.restore()
   }
   // Prime the same drawing surface in the rest between the neighbour's two peeks.
   // The paint is entirely under the opaque thicket here, never visible as an extra figure.
   if(!inked&&((u<0&&t>.82)||(u>1.772&&u<1.96))){
     inked=true
     g.save();g.beginPath();g.rect(-h,422,W,396);g.clip()
     body.draw(g,hx,hy,H,t,{far:[hx-H*.32,hy-H*.336],near:[hx+.25*H,hy-H*.247],lean:-.022,gaze:[-.81,.58]})
     g.restore()
   }
   if(u<2.855){
     arbor(g,0,219)
     discCut()
     return
   }
   discCut()
   // A look reaches the wick before the light. The elbow moves first and the lamp swings from its handle.
   const stretch=swing(f,.147,.548,1.272),arm=e(u,2.968,3.789)
   const lift=swing(f,.21,.626,1.427)
   const take=swing(f,.748,.928,1.129)
   const far=[gx-gh*(.32+(.045*arm+.042*stretch-.014*take)*(1-travel)),gy-gh*(.336+(.027*arm+.103*lift-.027*take)*(1-travel))]
   const theta=-.138*swing(f,.154,.473,.737)+.103*swing(f,.65,.923,1.24)-.037*swing(f,1.092,1.302,1.57)
   const X=far[0]-sin(theta)*gh*.158,Y=far[1]+cos(theta)*gh*.158
   const track=1-e(f,.284,.683)
   const look=max(e(u,3.703,4.207),e(f,0,.193))*track
   const nod=swing(f,.749,.984,1.474)
   const lean=-.022-.047*stretch+.051*look-.039*nod
   const opt={far,near:[gx+(.25+.019*stretch)*gh,gy-gh*(.247+.023*look)],lean,
       gaze:[-.81,.58-1.46*look],blink:f<0?swing((u-3.62)%7,1.85,1.949,2.073):swing(f,.909,.995,1.108)}
   g.save();g.globalAlpha*=1-e(progress,.62,.841)
   dots(g,gx,gy+2,gh*.27,gh*.023,'#101824',-.02)
   if(lit>0){
     on(g,X,gy-2,0,gh/510)
     light.glow(g,0,0,t,lit)
     for(let i=0;i<6;i++){
       const a=e(f,.812+.048*i,1.088+.048*i)
       const x=-(i*8+3)*a-(i%2?5:0)-e(progress,.245,.76)*i*3
       if(a>0)rough(g,'M'+x+' '+(6+i*5)+'l'+(a*(19+(i*23)%29))+' -1',i%3?'#ffda76':'#e28b31',a*3.5,45+i)
     }
     g.restore()
   }
   g.restore()
   function lamp(front){
     on(g,...far,theta,gh/744)
     if(front){g.beginPath();g.rect(-85,41,176,155);g.clip()}
     light.lamp(g,0,172,t,{brightness:.032+lit*.968,paper:false,cap:1})
     g.restore()
   }
   lamp(false);body.draw(g,gx,gy,gh,t,opt);lamp(true)
   if(peel>0&&f<.888){
     // The paper flake swings around the *outside* of the hand and settles through the glass.
     const z=e(f,.125,.857)
     const offset=sin(z*PI)*min(111,gh*.197,W*.137)*(.56+1.07*z)
     const a=mix(bite[0],X,z)-offset,b=mix(bite[1],Y,z)+sin(z*PI)*31
     const factor=(1-.626*e(z,.14,.897))*(1-e(f,.783,.882))
     on(g,a,b,-.59*z,factor);g.translate(-bite[0],-bite[1])
     g.clip(oval(...bite,R*.204,R*.204));disc()
     g.restore()
   }
   if(u<3.661){arbor(g,0,219+754*e(u,2.855,3.661));if(u<3.14)discCut()}
   for(let j=0;j<2;j++){
     const side=j?1:-1,leave=e(f,j?1.463:1.249,j?2.574:2.492)
     if(leave<1){
       on(g,side*leave*(h+35),-leave*6,0,side,1)
       edge[j](g,0,0)
       if(j===0){
         const z=1-e(f,.654,1.058)
         for(const i of [-1,1]){
           dots(g,h*.91+9*i,705+i,7.2,8*z,white)
           if(z>.25)dots(g,h*.91+9*i-3,706+i,3.4,3.4*z,ink)
         }
       }
       g.restore()
     }
   }
   grass(g,0,794+230*e(f,1.52,2.342))
 }
 return {draw,bake}
}


function makeScene(w,h,C,art){
 const W=w/h*1000,X=W*.5,mob=W<877,sc=min(C.canvas.height/1000,1.4),layers=[]
 function unit(width,height,paint,origin=.5,scale=sc){
   const a=document.createElement('canvas')
   a.width=Math.ceil(width*scale);a.height=Math.ceil(height*scale)
   layers.push(a)
   const ctx=a.getContext('2d');ctx.lineJoin=ctx.lineCap='round';ctx.setTransform(scale,0,0,scale,width*scale*origin,0)
   paint(ctx)
   return (g,x,y)=>g.drawImage(a,x-width*origin,y,a.width/scale,a.height/scale)
 }
 const theater=stage(W,unit),crowd=audience(W,unit,art),drawHead=head(unit)
 const fr=unit(W,244,g=>{
   let size=mob?min(W*.642,385):min(535,W*.49)
   back(g,0,24,size,258,false)
   for(let i of [-1,1]){
    on(g,i*size*.477,133,-.12*i)
    wax(g,'M-20 86 L-18 4 L18 2 L23 141 H-25Z',-25,0,51,145,blue,471,1.52,.78,1.4,5)
    wax(g,'M-26 15 L-23 -6 L22 -5 L27 14Z',-27,-7,55,23,timber,912,.17,.59,1.4,4)
    g.restore()
   }
 })
 const draft=new URLSearchParams(location.search)
 const A=draft.get('seat')==='A',sil=draft.has('sil')
 const pc=mob?min(.565,W*.00122):.708
 let wood
 const prepare=(bay)=>{wood??=grove(W,unit,art);if(bay)wood.bake(bay,w,h)}
 const place=unit(450,213,g=>{
   wax(g,oval(0,114,158,28),-160,80,320,69,['#feb737','#ffcd62','#ef8c2d','#d7923d','#fff3c4'],366,.08,.54,1.5)
 })
 function paint(t,u,f,touch=null,bay=null){
   const g=C
   g.resetTransform();g.fillStyle='#0b1f37';g.fillRect(0,0,g.canvas.width,g.canvas.height)
   g.setTransform(C.canvas.width/W,0,0,C.canvas.height/1000,C.canvas.width*.5,0)
   g.lineCap='round';g.lineJoin='round'
   const v=theater.y
   const dolly=e(u,2.23,3.692),deck=595*e(u,2.415,3.692)
   const close=e(u,2.128,2.861),past=e(u,2.276,3.115)
   // Above the boards is a continuous night, already there through the curtain slit.
   prepare()
   g.save()
   if(deck<540){g.beginPath();g.rect(-X,0,W,v-88+deck+1);g.clip()}
   wood.draw(g,t,u,f,bay,w,h)
   g.restore()
   if(deck>=540)return
   g.save();g.beginPath();g.rect(-X,v-88+deck,W,650);g.clip()
   on(g,0,deck+v,0,1+.4*dolly,1+.14*dolly);theater.background(g,0,-v);g.restore();g.restore()
   if(u<2.613){
     // A tiny look round the offending horn. He sees daylight, finds the loop, then leans on it.
     const ax=A?0:mob?-.056*W:-min(64,.039*W)
     const listening=swing(max(0,u<0?t:t-u),.48,1.02,1.851)*(1-e(u,0,.46))
     const check=swing(u,.825,1.097,1.51)
     const nod=swing(u,1.383,1.531,1.705)
     const spot=e(u,1.535,1.813),hook=swing(u,1.681,1.91,2.168)
     const pull=e(u,1.86,2.068)*(1-e(u,2.131,2.305)),off=e(u,2.224,2.638)
     const foot=v-67+deck-9*abs(sin(off*PI*2))-4*hook
     const l=pc,scuttle=(mob?W*.475:min(W*.41,445))*off
     const x=ax-scuttle+2*pull
     const turn=.074*listening-.149*check+.095*nod+.081*hook-.182*pull-.167*off
     const knee=.39*pull+.77*abs(sin(PI*off*2))
     if(off<1){
       on(g,ax,foot+9*abs(sin(off*PI*2))+7*hook,0,l)
       g.globalAlpha*=1-e(off,.14,.91);place(g,0,-114);g.restore()
     }
     // The line is led from a pulley sewn to the wing. The eyelet sits on a spike, with its near rim drawn last.
     const guide=-min(W*.206,165)
     const hookX=x+l*(-90*cos(turn)+171*sin(turn))
     const hookY=foot+l*(-90*sin(turn)-171*cos(turn)+8*knee)
     const bind=e(u,1.777,1.898)*(1-e(u,2.129,2.243))
     const released=e(u,2.138,2.584)
     const freeX=ax-89*l
     const rope=freeX*(1-bind)+hookX*bind-27*swing(u,2.123,2.288,2.477)+10*swing(u,2.308,2.439,2.614)-min(193,X*.52)*released
     const hem=(v-67-201*l)*(1-bind)+(hookY-4*l)*bind-71*released
     const pole=guide-(mob?38:110)*e(u,2.25,2.578)
     const string='M'+pole+' -3 Q'+(pole-12+9*pull+16*sin(released*PI))+' '+(hem*.62)+' '+(rope-4)+' '+(hem-l*22)
     rough(g,string,'#944d24',5.2);line(g,string,'#ffda79',2.45)
     rough(g,oval(rope,hem,l*21,l*23,-.21),'#ffce60',4.5)
     on(g,x,foot,turn,l);g.translate(0,-99-7*knee+4*nod-30*abs(turn))
     if(sil)g.filter='brightness(0)'
     art.crit26(g,16,knee,[.42+.46*check-1.29*spot,.42+.21*nod-1.05*spot],0,u,-1)
     g.restore()
     if(bind>.32){
       const rim=new Path2D();rim.ellipse(rope,hem,l*21,l*23,-.21,-.9,1.14)
       rough(g,rim,gold,3.8)
     }
   }
   if(u<3.35){
     for(let j=0;j<2;j++){
       const side=j?1:-1
       const open=e(u,j?2.164:2.492,j?3.169:3.247)
       const slit=min(.225*W,194)+8
       const swept=sin(open*PI)
       on(g,side*(slit+open*(X+70)),0,side*(-.099*swept),side,1)
       theater.halves[j](g,0,0);g.restore()
     }
   }
   // Fly the valance up in its own plane; the two side legs travel out along the rails.
   if(u<3.41){
     const sideOut=e(u,2.359,3.358),up=e(u,2.373,3.271)
     for(const side of [-1,1]){
       on(g,side*(X-theater.pro*.62+72)*sideOut,0)
       theater.sides[side>0?1:0](g,0,0);g.restore()
     }
     on(g,0,-285*up,0,1+.08*up)
     theater.frame(g,0,0);g.restore()
   }
   if(past<1){
     on(g,0,440+636*past,0,1+.285*past)
     g.translate(0,-440);crowd(g,t,u);g.restore()
   }
   if(close<1){
     // Moving past the right-hand occupant: the chair remains behind him, with matching parallax.
     on(g,(mob?68:116)*close,517+638*close,0,1+.46*close)
     g.translate(0,-517)
     if(sil)g.filter='brightness(0)'
     drawHead(g,u,mob,W,touch);g.filter='none'
     fr(g,0,795);g.restore()
   }
 }


 return {prepare,paint,dispose(){for(let a of layers){a.width=1;a.height=1}}}
}

window.GR.rooms.intro=(el,param,G)=>{
 el.innerHTML='<button type="button" class="arrival33" aria-label="轻拍格鲁，请他让一让"><canvas aria-hidden="true"></canvas><span class="prompt33"></span></button>'
 const button=el.firstChild,c=button.firstChild,C=c.getContext('2d',{alpha:false}),caption=button.lastChild
 let geometry,dead=false,frame=0,waiting=0,step=0,u=-1,f=-1,last=0,t=0,
   evt=-1200,audio=0,quiet=G.reduced,ww=0,hh=0,
   lastAccept=-2000,moonStart=-1,restPose=0
 let touch=null,bay=null,prep,wait=0
 const show=()=>{
    if(!geometry||dead)return
    const pose=step===0?'seated':step===1?'lean':step===2?'moon':f<.77?'flight':'light'
    if(el.dataset.pose!==pose)el.dataset.pose=pose
    geometry.paint(t,u,f,touch,bay)
 }
 function warm(){
   if(prep||!G.bay35)return
   let g=geometry
   prep=Promise.resolve().then(()=>G.bay35.prepare(ww,hh)).then(ok=>{if(ok&&g===geometry&&!dead){bay=G.bay35;g.prepare(bay)}}).catch(()=>{})
 }
 function build(){
   let {width:w,height:h}=button.getBoundingClientRect()
   if(dead||!w||!h||w===ww&&h===hh)return
   ww=w;hh=h;prep=bay=null
   const low=navigator.deviceMemory<=3||navigator.hardwareConcurrency<=3
   const ratio=min(devicePixelRatio||1,low?1.45:2.2,Math.sqrt((low?1320000:2240000)/(w*h)))
   c.width=round(w*ratio);c.height=round(h*ratio)
   geometry?.dispose()
   geometry=makeScene(w,h,C,G.inkIntro)
   show();clearTimeout(waiting)
   waiting=setTimeout(()=>{if(!dead){geometry.prepare();warm()}},340)
 }
 function words(text,role=''){
   if(caption.textContent!==text)caption.textContent=text
   if(caption.className!=='prompt33 '+role)caption.className='prompt33 '+role
 }
 function act(ev){
   if(dead||document.querySelector('dialog[open]'))return
   const now=performance.now(),gap=now-lastAccept
   lastAccept=now
   if(!step){
     const r=button.getBoundingClientRect()
     touch=ev&&ev.clientX?[(ev.clientX-r.left-r.width*.5)*1000/r.height,(ev.clientY-r.top)*1000/r.height]:[0,600]
     step=1;u=.021;last=now;words('');show()
     G.tone('tap',.84,.61);button.setAttribute('aria-label','格鲁正在让座');warm()
   }else if(step===2&&gap>330){
     step=3;f=0;last=now;words('');G.tone('bell',1.33,.43)
     button.setAttribute('aria-label','月光落进了格鲁的提灯')
   }else if(step===3)G.ignoreBankUntil=now+440
 }
 button.onpointerdown=ev=>{if(ev.button===0&&ev.isPrimary){evt=performance.now();act(ev)}}
 button.onclick=ev=>{if(!ev.detail||evt<0)act(ev)}
 button.onkeydown=ev=>{if(ev.repeat&&(ev.key==='Enter'||ev.key===' '))ev.preventDefault()}
 function focus(){
   last=0
   if(!dead&&quiet!==G.reduced){
     quiet=G.reduced
     if(quiet&&step===0){geometry.paint(.01,-1,-1);return}
     if(quiet&&step===2){u=3.7;show()}
   }
 }
 function play(ms){
   if(dead)return
   frame=requestAnimationFrame(play)
   if(document.hidden||document.querySelector('dialog[open]')){last=0;return}
   const inMotion=step===1||step===3||(!step&&t<2.13)||step===2&&u<4.261
   if(last&&ms-last<(inMotion?12.6:39))return
   let dt=last?max(0,min(.057,(ms-last)/1000)):0
   last=ms;t+=dt
   if(step===0){if(t>2.56&&t<5.83)words('轻拍一下','ask');else words('');if(t>6)return;if(quiet)return}
   if(step===1){
     u=quiet?((restPose+=dt)<.33&&u<1.609?1.608:3.702):u+dt
     if(u>.088&&!audio){G.tone('wood',.89,.4);audio=1}
     if(u>2.073&&audio===1){G.tone('curtain',.9,.58);audio=2}
     if(u>=3.696){step=2;moonStart=t;button.setAttribute('aria-label','碰一碰月亮或提灯，借点月光');G.ambient('night')}
   }else if(step===2){
     u=3.7+t-moonStart
     if(u>5.71&&u<8.35)words('借点月光','lamp');else words('')
     if(quiet)return
   }else if(step===3){
     u+=dt
     if(!bay&&f>=1.153&&G.bay35&&!quiet&&wait<1.3)wait+=dt
     else f+=dt
     if(f>.769&&audio<5){G.tone('light',.99,.59);audio=5}
     if(f>=2.81||quiet&&f>.98){
       if(bay)bay.handoff=true
       G.openingDone();return
     }
     if(quiet){
       if(f<.74)return
       const val=f;f=1.105;show();f=val;return
     }
   }
   show()
 }
 if(new URLSearchParams(location.search).has('poses35'))el.pose35=(T,U,F=-1)=>{cancelAnimationFrame(frame);warm();t=T;u=U;f=F;words('');show()}
 window.addEventListener('gr-settings',focus)
 document.addEventListener('visibilitychange',focus)
 const observer=new ResizeObserver(build);observer.observe(button)
 let releaseSound
 const earlySound=setTimeout(()=>{
   if(!dead&&!step)releaseSound=G.prepareFoyerSound?.()
 },725)
 G.ambient('stage');build();frame=requestAnimationFrame(play)
 return ()=>{dead=true;clearTimeout(earlySound);releaseSound?.();cancelAnimationFrame(frame);clearTimeout(waiting);observer.disconnect();delete el.pose35
   window.removeEventListener('gr-settings',focus);document.removeEventListener('visibilitychange',focus)
   geometry?.dispose();c.width=1;c.height=1;el.replaceChildren()
 }
}
})()

