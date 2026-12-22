/* GRUMO • 歪一点，正好 ／ 格鲁 Geruo × 金吉 Gingie */
;
(function(){'use strict'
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
/* 幕布林的夜场。坐标系以木头的前沿和光照到的那一层为准。 */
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
           Y-H*(lerp(.029,i?.059:.055,sit)+up)]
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
  if(blink>.4)rim(c,[[-sx,.5],[-11,6],[12,6],[sx,.5]],2.2,pap,91)
  c.restore()
}
function face(c,o,G){
 const p=G.spine(211,178)
 at(c,...p,1);c.rotate(G.angle)
 const [gx,gy]=spin(o.gaze?.[0]??.91,o.gaze?.[1]??.32,-G.angle),blink=max(clamp(o.blink||0),eas((G.rest-.23)/.56))
 eye(c,-28,.4,22.7,23.4,gx,gy,max(blink,o.wink||0),872)
 eye(c,28,-.6,21.3,22.8,gx,gy,blink,806)
 rim(c,[[-12.3,40],[-3,45.7],[8.4,47.1],[15.4,39.9]],2.1,'#fff3d3',12)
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
 const path=t=>cubic(A,P,Q,B,t)
 const pt=(t,k)=>{
   const [x,y]=path(t),pa=path(t-.005),pb=path(t+.005)
   const d=hypot(pb[0]-pa[0],pb[1]-pa[1])||1
   const w=(lerp(36,27.6,t)+5.2*sin(PI*t))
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
   const id=[m.a,m.b,m.c,m.d,m.e,m.f,W,Hc,G.angle,G.sit,G.low,G.wave,G.roll,G.tilt,...G.feet[0],...G.feet[1],...G.hand[0],...G.hand[1],!!o.near,!!o.far,o.front,o.behind,o.hide].join('|')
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

// The drawing board is intentionally flat. Only the WATER ignores its painted frame.
const {plate,fill,flat,line,ink,paper,rng,ring,mark,black,oil,PI,sin,cos,min,max,abs,floor,hypot,sat,mix,s,E,bump,wave,K,path,phase,splinter,zig,shadow,gleam}=BeamInk
const W=1080,H=1920,FL=1680,BX=322,BH=868,CX=718,CY=667,hookY=252
const X=241,Y=163,tilt=.516,V=17200
const pos=(x,y,a)=>[CX+x*cos(a)+y*sin(a),CY-x*sin(a)+y*cos(a)]
const bound=(x,m,M)=>max(m,min(M,x))
const angleAt=t=>K(t,[0,tilt,2.97,tilt,4.61,.009,4.82,.015,5.12,0,11.18,0,11.57,.137,12.4,.564,12.76,.508,13.13,tilt,16.6,tilt,17.16,.449,17.42,tilt])
function palette(){
 const ground=plate(W,H,c=>{
   c.fillStyle='#ffefcb';c.fillRect(0,0,W,H)
   const r=rng(283)
   for(let i=0;i<W*H*.04;i++){
     const x=W*r(),y=H*r(),l=1+r()**3*8
     mark(c,x,y,x-l,y+l*.45+r(),i%4===1?'#fffbeb6d':i%3?'#e5a35320':'#f6d48a48',.28+1.72*r())
   }
   for(let i=0;i<200;i++){
     const x=W*r(),y=H*r(),l=10+r()**3*46
     mark(c,x,y,x-l,y+l*.45+r(),i%3?'#edd49d5f':'#fff9e272',.28+3.02*r())
   }
   for(let i=0;i<1160;i++){
     const x=W*r(),y=FL+7+(r()-.5)*r()*154,l=60*r()
     mark(c,x,y,x+l,y-l*.014+r(),['#d79a4c4f','#ffe7afc6','#dfa8654d','#a8814d33'][i%4],.4+5.3*r())
   }
   zig(c,[-12,1682,193,1679,385,1680,624,1680,816,1679,910,1677,1096,1678],3.3,'#705c59ac',232,.18)
   zig(c,[-14,1684,229,1681,385,1683,624,1683,816,1681,910,1680,1096,1682],2.4,'#6654526e',3,.32)
   const p=ring(CX,hookY,15,15,.97)
   flat(c,p,'#4f4334',3);zig(c,[CX-7,hookY+6,CX+6,hookY-6],2.7,'#e8b070',12,0)
 },1)
 const sepia=['#173559','#122340','#296285'],lighter=['#27608a','#143359','#5097a8']
 const frame=plate(600,446,c=>{
   c.translate(300,223)
   // four mitred rails and the small ochre inlay
   const rail=(q,rect,a,b,seed,i)=>{
     fill(c,q,i?lighter:sepia,rect,a,seed,4.4,1.4,'#171f2f')
     zig(c,b,2.9,'#e5b155',seed,.019)
   }
   rail('M-274 -197 L-241 -163 L-241 164 L-273 197Z',[-277,-201,39,407],1.536,846,[-250,-171,-251,70,-249,171])
   rail('M275 -196 L241 -163 L241 163 L273 197Z',[239,-202,39,408],-1.526,513,[249,-171,252,41,249,171])
   rail('M-274 -197 L275 -196 L241 -163 L-241 -163Z',[-276,-201,559,43],.025,806,[-249,-171,-46,-172,137,-171,250,-171],1)
   rail('M-273 197 L-241 163 L241 163 L273 197Z',[-277,161,557,40],-.033,612,[-249,171,-76,172,107,171,250,171],1)
   for(const u of [-1,1])for(const v of [-1,1]){
     flat(c,ring(257*u,180*v,5.6,5.8,.6),'#bd8934',1.9,'#132139')
     mark(c,257*u-2.1,180*v+2.1,257*u+2,180*v-2,paper,1.1)
   }
 },2.15)
 const sea=plate(670,187,c=>{
   const q=new Path2D('M0 0H670V187H0Z')
   oil(c,q,'#1376ae','#164494','#3fc2bf',-10,-10,692,208,-.035,203,1.58)
   const r=rng(493)
   for(let i=0;i<470;i++){
     const x=r()*677,y=r()*192
     mark(c,x,y,x+r()*47,y-1+r()*2,['#00a1c3ba','#1335839b','#75ddda8c','#fffcdf8a'][i%4],1+r()*3.6)
   }
 },2.1)
 const body=plate(130,90,c=>{
   c.translate(66,46)
   fill(c,'M-16 -26 Q0 -44 32 -39 L14 -21 Z','gold',[-23,-44,61,34],.44,415,2.1,1.9,'#5b321a')
   fill(c,'M-56 -3 C-43 -32 -8 -39 17 -28 Q40 -18 49 -8 Q52 -3 44 5 C13 34 -28 40 -56 1 Z','gold',[-60,-34,115,72],-.27,165,2.5,2.3,'#6d3518')
   line(c,'M-44 12Q-34 20 -24 20',1.45,'#ffe187')
 },3.9)
 const tail=plate(68,66,c=>{
   c.translate(13,33)
   fill(c,'M-5 -6Q8 -19 46 -26 Q42 -9 28 -1 Q41 7 45 22 Q20 22 -8 6Z','gold',[-10,-32,62,60],-.4,209,2,1.85,'#6d3518')
   line(c,'M3 -2L24 -10M10 4L28 12',1.4,'#ffe991')
 },3.2)
 const fin=plate(49,40,c=>{
   c.translate(10,18)
   fill(c,'M-2 -6Q8 -9 30 7Q20 17 -4 5','gold',[-6,-10,41,29],.23,372,1.8,2,'#8e5418')
   line(c,'M4 0L15 4',1.25,'#fde79c')
 },3)
 return {ground,frame,sea,body,tail,fin}
}
let kit
function scene(){
 const g=palette(),geruo=BeamBlack.make(),torch=BeamLight.make()
 function swimmer(c,t,a,depth,game){
   // u measures distance from the low end, h the clearance above the sloping sill.
   const kick=(p,d)=>wave(t,p,p+d)
   const step=t%4.6, dry=1-E(a,.008,.166), puff=wave(step,.37,.92)*dry
   const gasp=game?puff:kick(5.77,.58)+.81*kick(6.74,.49)
   const v=E(a,.02,.44)
   const u=game?mix(99+19*puff,64+3*sin(t*1.9),v):K(t,[0,67,1.46,60,2.82,65,4.34,94,5.72,94,6.35,126,6.73,126,7.23,156,11.20,156,12.37,69,12.84,61,13.4,65,14.16,67,15.39,61,16.67,65,17.41,65,18.51,60,20,64])
   const swim=game?7+1.5*cos(t*3):K(t,[0,7,1.48,10,2.94,7,4.5,1,11.78,1,12.31,7,12.77,10,13.48,8,14.42,5.5,15.57,6.5,16.67,8,17.41,6,18.51,9,20,7])
   const launch=game?64*puff:kick(5.77,.58)*65+kick(6.74,.49)*42
   const h=31.1+launch+v*swim+7*(1-v)*(1-gasp)
   const rot=game?.27+dry*K(step,[0,0,.37,0,.58,.42,.78,-.51,.92,0]):K(t,[0,.26,1.61,.295,2.7,.27,4.32,.28,5.76,.28,5.98,.71,6.19,-.28,6.35,.28,6.74,.28,6.93,.71,7.1,-.24,7.23,.28,11.19,.28,12.4,.26,12.96,.27,13.5,.28,14.5,.24,15.66,.27,16.81,.26,17.16,.26,18.65,.28,20,.25])
   const wriggle=game?.89*v:K(t,[0,1,4.42,.13,5.6,.03,7.55,0,11.51,0,12.54,1,17.03,1,18.66,.31])
   const swish=sin(8*t+.14)*.051*wriggle+gasp*.33*sin(t*15.9)
   const p=[-X+u,Y-h]
   c.save();c.translate(...p);c.rotate(rot)
   c.save();c.translate(32,0);c.rotate(-.05+swish);c.scale(.98-.162*v,.86-.18*v+.08*sin(11*t)*wriggle);g.tail(c,-13,-33);c.restore()
   g.body(c,-66,-46)
   const r=rng(915+phase(t))
   for(let i=0;i<39;i++){
     const x=r()*56-25,y=r()*35-17
     mark(c,x,y,x+r()*5,y-1.2,i%3?'#fff0a775':'#ae571a73',.6+r())
   }
   c.save();c.translate(-2,5);c.rotate(.04+sin(t*7.1)*.23*wriggle+gasp*.67+(1-v)*.91);g.fin(c,-10,-18);c.restore()
   const blink=game?dry*bump(step,.84,.92,1.37,1.52)+v*bump(step,2.22,2.39,3.15,3.28):bump(t,3.16,3.22,3.33,3.43)+bump(t,6.27,6.34,6.43,6.5)+bump(t,7.12,7.17,7.32,7.43)+bump(t,11.9,12.06,12.25,12.36)+bump(t,14.48,14.68,15.47,15.69)+bump(t,18.7,18.82,19.03,19.17)
   const gaze=game?[-1,v*.88-.55+puff*.55]:path(t,[[0,-.95,-.29],[1.51,-.95,-.29],[1.73,-.73,.65],[3.23,-.73,.65],[4.19,-.03,.95],[5.48,-.03,.95],[5.72,-.79,-.56],[7.13,-.79,-.56],[7.57,-1,.1],[8.38,-1,.1],[11.14,-.91,.45],[12.5,-.39,-.87],[14.4,-.39,-.87],[15.48,-.89,.36],[20,-.89,.36]])
   LostArt.eye(c,-26,-8,13.95,...gaze,blink)
   c.restore()
   let snout=pos(p[0]-55*cos(rot),p[1]-55*sin(rot),a)
   return snout
 }
 function aquarium(c,t,a,game){
   const L=pos(-210,-179,a),R=pos(210,-179,a)
   zig(c,[L[0],L[1],CX-12,hookY-1,CX,hookY-12,CX+10,hookY-4,R[0],R[1]],5.3,'#3d3936',107,.001)
   zig(c,[L[0]-1,L[1]-1,CX-13,hookY-1,CX,hookY-13,CX+11,hookY-5,R[0]+1,R[1]-1],1.4,'#61482d',324,.1)
   const toe=pos(-X,Y,a)
   const depth=a>Math.atan(V/(2*X*X))?Math.sqrt(2*V*sin(a)*cos(a)):V*cos(a)/(2*X)+X*sin(a)
   const surf=toe[1]-depth
   const wet=(x)=>surf+1.5*sin(.037*x+t*4.1)+1.1*sin(.063*x-t*5.2)+
      (kick(4.39,5.3)+kick(6.27,6.93)+kick(7.18,7.83)+kick(12.07,13.48))*7.3*sin(.055*x-15.2*t)
   function kick(b,d){return game?(b===6.27?(1-E(a,.008,.166))*wave(t%4.6,.89,1.4):0):wave(t,b,d)}
   c.save()
   c.translate(CX,CY);c.rotate(-a)
   c.beginPath();c.rect(-X-2,-Y-2,2*X+4,2*Y+4);c.clip()
   c.save();c.rotate(a);c.translate(-CX,-CY)
   const shore=new Path2D();shore.moveTo(CX-331,wet(CX-331))
   for(let x=CX-331;x<CX+331;x+=2)shore.lineTo(x,wet(x))
   shore.lineTo(CX+331,1050);shore.lineTo(CX-331,1050);shore.closePath()
   c.save()
   c.clip(shore)
   g.sea(c,CX-335,surf-18)
   const r=rng(484+phase(t))
   for(let i=0;i<237;i++){
     const x=CX-304+r()*608,y=surf+120*r()
     mark(c,x,y,x+r()*21,y-.21,i%3?'#5fe9e784':'#ffe6adc0',.63+r()*1.69)
   }
   c.restore()
   c.restore()
   const snout=swimmer(c,t,a,depth,game)
   c.save();c.rotate(a);c.translate(-CX,-CY)
   const rr=rng(77)
   // A breath only has space to rise when there is enough water.
   const bubbles=game?[.27,1.06,1.38]:[.13,1.37,1.68,12.8,13.64,14.31,15.19,15.44,17.78,18.57,18.71]
   if(a>.38)for(let i=0;i<bubbles.length;i++){
     const b=bubbles[i],d=(game?t%3:t)-b
     if(d<0||d>.45)continue
     const v=d/.45,x=snout[0]-2-8*v+sin(PI*v)*4,y=mix(snout[1]+1,surf+3,v)
     if(y<surf+3||x<toe[0]-(toe[1]-y)*Math.tan(a)+4)continue
     const size=(game?(i%2?9.2:6.4):(i%2?6.7:4.8))*sin(v*PI)**.4
     flat(c,ring(x,y,size,size*1.07,.24),game?'#fff5bc':'#b9f4e0',1.38,'#faf2d2')
   }
   for(let x=CX-332;x<CX+331;x+=5){
     if(snout[1]<surf+80&&x>snout[0]-5&&x<snout[0]+121)continue
     mark(c,x,wet(x),x+5,wet(x+5),'#1777a8',2.5)
     if(rr()>.35)mark(c,x,wet(x)+2,x+4,wet(x+4)+2,'#a2ecdd',1.85)
   }
   for(const [b,k] of game?[[t-t%4.6+.88,1]]:[[6.28,1],[7.16,.74],[12.29,1.23]]){
     if((game&&a>.079)||t<b||t>b+.55)continue
     const r=rng(99)
     for(let j=0;j<12;j++){
       const h=sat((t-b)/(.25+r()*.3)),xx=snout[0]+(j%2?-1:1)*(j%2?15:99)+h*(j%2?-63:80)*r()
       const yy=wet(xx)-(14+r()*58)*k*sin(PI*h)
       if(h>=1)continue
       c.save();c.translate(xx,yy);c.rotate((j%2?-1:1)*.44*(1-2*h));flat(c,ring(0,0,1.5+1.8*r(),2.2+4.2*r(),.22),'#157aad',.56,'#14477b');c.restore()
     }
   }
   c.restore()
   c.restore()
   c.save();c.translate(CX,CY);c.rotate(-a);g.frame(c,-300,-223);c.restore()
 }
 function actor(c,t,a,game){
   const lean=game?-.13-.12*a/tilt:K(t,[0,-.052,.56,-.052,1.38,-.184,1.8,-.184,2.54,-.034,4.8,-.094,5.44,-.065,7.3,-.065,8.47,-.146,9.26,-.085,10.36,-.17,11.32,-.199,12.48,-.034,13.07,-.006,16.56,-.006,17.48,-.015,17.94,-.02,18.74,-.374,20,-.374])
   const low=game?.068:K(t,[0,.036,2.1,.036,2.8,.125,4.7,0,7.33,0,7.91,.143,9.23,.07,10.38,.093,12.82,.126,13.86,.07,17.56,.07,18.73,.115])
   const gaze=game?[.93,-.49]:path(t,[[0,.84,-.52],[.42,.84,-.52],[.62,.49,-.86],[1.39,.49,-.86],[1.56,1,-.16],[2.68,1,-.16],[4.49,.82,-.59],[4.79,.82,-.59],[5.08,.29,-.93],[5.81,.29,-.93],[6.13,1,-.26],[7.21,1,-.26],[8.8,1,-.26],[9.08,.74,-.61],[9.44,.74,-.61],[9.64,1,-.08],[10.74,1,-.08],[12.58,.98,-.24],[16.6,.98,-.24],[16.88,.54,-.86],[17.13,.54,-.86],[17.26,1,-.26],[18.06,1,-.26],[18.74,.93,-.49],[20,.93,-.49]])
   const blink=game?bump(t%5.1,1.8,1.91,1.98,2.09):bump(t,1.8,1.91,1.98,2.09)+bump(t,5.22,5.31,5.38,5.49)+bump(t,8.45,8.53,8.64,8.74)+bump(t,13.31,13.41,13.5,13.65)+bump(t,17.72,17.85,17.93,18.04)
   const hand=game?pos(-242,211,a):t<8?pos(-211,226,a):pos(-270,194,a)
   const grab=game?1:bump(t,2.07,2.94,5.13,5.77)+bump(t,10.41,11.1,17.52,18.36)
   const way=path(t,[[0,524,1395],[1.85,524,1395],[2.65,641,1347],[3.24,583,1294],[5.15,606,1190],[6.07,517,1371],[9.79,517,1371],[10.94,645,1221],[12,577,1201],[17.41,689,1274],[18.36,522,1395]])
   const near=[mix(way[0],hand[0],grab),mix(way[1],hand[1],grab)]
   const far=[111,1330+low*72]
   const lx=far[0],ly=far[1]+1.55*172
   c.save();c.translate(lx,ly);c.scale(1.55,1.55);torch.lamp(c,0,0,t,{paper:false});c.restore()
   shadow(c,BX,FL,273,22,t,.67)
   shadow(c,lx,FL-1,113,11,t,.41)
   torch.glow(c,lx,FL-3,t,.72)
   geruo.draw(c,BX,FL,BH,t,{gaze,lean,blink,low,near,far})
   c.save();c.translate(lx,ly);c.scale(1.55,1.55);c.beginPath();c.rect(-90,-144,180,205);c.clip();torch.lamp(c,0,0,t,{paper:false});c.restore()
 }
 function draw(cv,T,angle){
   const game=Number.isFinite(angle),t=game?max(0,T):bound(T,0,20),a=game?tilt*sat(angle):angleAt(t)
   const c=cv.getContext('2d')
   const view=game||t<5.42?[540,960,1080]:t<8.28?[581,718,300]:t<10.08?[416,995,729]:t<13.35?[540,960,1080]:t<15.9?[635,906,294]:[540,960,1080]
   c.save();c.resetTransform();c.lineCap=c.lineJoin='round'
   c.scale(cv.width/view[2],cv.height/(view[2]*16/9))
   c.translate(view[2]/2-view[0],view[2]*8/9-view[1])
   g.ground(c,0,0)
   aquarium(c,t,a,game);actor(c,t,a,game)
   c.restore()
 }
 return draw
}
globalThis.drawGeruo=(canvas,t=0,angle)=>(kit??=scene())(canvas,t,angle)


;

// Stereo paper, lamp, wood and a very small body of water.
// Exactly the same score is rendered by the offline encoder.
let coatTrack
globalThis.geruoPCM=()=>{
 if(coatTrack)return coatTrack
 const r=rng(350011),sr=48000,N=20*sr
 const L=new Float32Array(N),R=new Float32Array(N)
 const rr=()=>2*r()-1,jitter=()=>r()*.1+.95,toHz=n=>2*PI*n/sr
 const pan=(at,g,q,d,fn)=>{
    const a=cos((q+1)*PI/4)*g,b=sin((q+1)*PI/4)*g,st=floor(sr*at)
    for(let j=0;j<d*sr&&st+j<N;j++){
       const x=fn(j/sr,j/(sr*d))
       if(st+j>=0){L[st+j]+=a*x;R[st+j]+=b*x}
    }
 }
 function rust(at,d,g,pos,low,high,bump=0){
   let f=0,h=0
   const k=1-Math.exp(-toHz(low)),l=1-Math.exp(-toHz(high))
   pan(at,g,pos,d,(t,u)=>{
     const v=rr();f+=(v-f)*k;h+=(v-h)*l
     return (h-f)*Math.sin(PI*u)**(bump||.88)
   })
 }
 function ping(at,d,g,pos,hz,pitch=0,sharp=5,slide=0){
   let a=0
   pan(at,g,pos,d,(t,u)=>{
     a+=toHz(hz+pitch*u+slide*sin(t*48))
     return sin(a)*min(1,t/.0019)*(1-u)*Math.exp(-sharp*u)
   })
 }
 function tap(at,g,pos=.19,rate=1){
   rust(at-.006,.027,.38*g,pos,580,13750)
   rust(at-.01,.075,.43*g,pos,110,840)
   for(const [a,l,n] of [[224,.74,.17],[386,.4,.13],[671,.27,.09],[1371,.08,.056],[2953,.04,.043]])ping(at,n,g*l,pos,rate*a*jitter(),-a*.024,4)
 }
 function lamp(at,g){
   g*=.77
   for(const [a,l,d] of [[1217,.7,.72],[1820,.43,.38],[2690,.4,.67],[3730,.21,.22]])ping(at,d,g*l,-.56,a,2,4)
   rust(at-.0023,.03,g,-.56,2550,11000)
 }
 function plip(at,g,x,f){
   g*=.86
   ping(at,.073,g,x,f,1.04*f,3.8)
   ping(at,.06,g*.15,x,1.9*f,1.75*f,6)
   rust(at,.02,g*.4,x,1570,6100)
 }
 function brush(at,d,g,x){
   g*=.53
   rust(at,d,g,x,260,1520)
   rust(at,d,.35*g,x,1650,5890)
   for(let j=0;j<d*29;j++)rust(at+d*r(),.025+r()*.053,.28*g,x,920,2370)
 }
 function slosh(at,d,g,x){
   rust(at,d,g*.84,x,98,650)
   rust(at+.03,d*.85,g*.38,x,380,2170)
   rust(at+.02,d*.55,g*.11,x,2370,6570)
   for(let j=0;j<d*42;j++){
      const u=r()
      plip(at+u*d,g*(.08+r()**2*.21)*sin(u*PI),x+.14*rr(),200+r()**2*950)
   }
 }
 function scrape(at,d,g){
   g*=.74
   brush(at,d,g,.19)
   const m=r()*6.3
   for(let j=0;j<56;j++){
     const u=j/56,w=.86+.15*sin(m+u*9),b=sin(PI*u)*(.65+.21*sin(u*6))**2
     ping(at+d*u,.087,g*b*(.6+r()*.36),.19,(353+28*r())*w,-60,3,45)
     rust(at+d*u,.033,g*b*.85,.19,500,2962)
   }
 }
 for(let i=0;i<2;i++){
    const p=i?.7:-.7
    rust(-5.5,30,.037,p,79,285,.75)
    rust(-7,33,.0067,p,330,1190,.74)
    rust(-7,33,.0022,p,1300,7400,.8)
    for(let j=0;j<9;j++)rust(2.34*j+r()-.8,1+r()*1.61,.023,p,80,330)
 }
 // A tiny bubble, the coat and the lamp bell.
 plip(.52,.091,.3,605);plip(1.79,.082,.35,760);plip(2.08,.05,.34,1075)
 brush(.63,.72,.052,-.3);brush(1.79,.93,.047,-.2)
 brush(2.08,.9,.143,-.14);lamp(2.57,.041)
 tap(2.94,.16,.16,1.21);scrape(3.04,1.58,.091);slosh(3.55,1.61,.19,.27)
 tap(4.61,.27,.28,.87);tap(4.84,.096,.23,1.32);tap(5.12,.144,.21,1)
 brush(5.12,.52,.099,-.24)
 function flop(at,d,g){
   rust(at-.026,.133,.28*g,.23,130,1000)
   plip(at+.02,.093*g,.26,454)
   brush(at+.05,d-.13,.059*g,.22)
   const when=at+d
   rust(when-.022,.068,.32*g,.21,133,3906)
   tap(when,.227*g,.22,1.18)
   slosh(when-.05,.43,.24*g,.22)
   for(let i=0;i<8;i++)plip(when+.05+.32*r(),.017+g*.056*r(),.18+.18*rr(),379+r()*999)
 }
 flop(5.77,.58,1);flop(6.74,.49,.77)
 lamp(7.78,.029);rust(8.48,.07,.032,-.25,1300,4220)
 // The pause matters. The rescue is brisker and quieter than the correction.
 brush(10.36,.76,.16,-.11)
 tap(11.11,.13,.14,.84);scrape(11.2,1.12,.064);slosh(11.29,1.38,.205,.27)
 tap(12.38,.118,.21,.87);slosh(12.33,.75,.096,.29)
 for(const [i,t] of [13.22,14.08,14.72,15.6,15.85].entries())plip(t,.047+r()*.044,.21,.86*[713,634,1094,686,823][i])
 brush(16.58,.49,.058,-.23);scrape(16.71,.39,.041);slosh(17.03,.46,.08,.33)
 tap(17.42,.129,.17,1.14);brush(17.53,.8,.128,-.22)
 lamp(18.17,.052);brush(18.1,.71,.075,-.3)
 plip(18.21,.067,.23,559);plip(18.99,.085,.23,629);plip(19.13,.052,.23,880)
 let peak=0
 for(let i=0;i<N;i++){
   if(i>4477){
      L[i]+=.11*R[i-1136]+.07*L[i-1827]+.036*R[i-3182]+.023*L[i-4471]
      R[i]+=.09*L[i-1394]+.054*R[i-1972]+.043*L[i-3188]+.028*R[i-4167]
   }
   const f=E(i,0,6300)*E(N-i,0,17600)
   L[i]*=f;R[i]*=f
   peak=max(peak,abs(L[i]),abs(R[i]))
 }
 const peakNorm=1.87/peak
 for(let i=0;i<N;i++){L[i]=.794*Math.tanh(peakNorm*L[i]);R[i]=.794*Math.tanh(peakNorm*R[i])}
 return coatTrack=[L,R]
}
globalThis.geruoSound=(ctx,startTime,offset=0)=>{
  const tracks=globalThis.geruoPCM()
  const buf=ctx.createBuffer(2,tracks[0].length,48000)
  for(let i=0;i<2;i++)buf.getChannelData(i).set(tracks[i])
  const src=ctx.createBufferSource();src.buffer=buf
  src.connect(ctx.destination);src.start(startTime??ctx.currentTime,offset)
  return src
}

;
})()