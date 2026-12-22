;(()=>{
'use strict'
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


/* A shared palette is computed for the whole ticket. Later frames update only the projected picture. */
function movingPrint(sheet,film,picked,compact,progress,stop){
 const width=636,height=870,ww=270,hh=480
 const canv=(w,h)=>{const b=document.createElement('canvas');b.width=w;b.height=h;return b.getContext('2d',{alpha:false,willReadFrequently:true})}
 const poster=canv(width,height),stage=canv(ww,hh)
 poster.imageSmoothingQuality='high'
 poster.drawImage(sheet,0,0,width,height)
 stage.imageSmoothingQuality='high'
 const rw=compact?288:432,rh=compact?512:768,cols=compact?5:8
 let src=compact?Math.round(picked*19/39):picked
 let order=[src],step=compact?1:2,upper=compact?19:39
 function travel(to){
  let n=order.at(-1),dx=Math.sign(to-n)*step
  while(n!==to){n+=Math.abs(to-n)<step?to-n:dx;order.push(n)}
 }
 travel(0);travel(upper);travel(src);order.pop()
 function shot(j){
   stage.drawImage(film,(j%cols)*rw,Math.trunc(j/cols)*rh,rw,rh,0,0,ww,hh)
   return stage.getImageData(0,0,ww,hh).data
 }
 const front=poster.getImageData(0,0,width,height).data
 const bins=new Uint32Array(32768),r=new Uint32Array(32768),g=new Uint32Array(32768),b=new Uint32Array(32768)
 const index=(a,i)=>((a[i]&248)<<7)|((a[i+1]&248)<<2)|(a[i+2]>>3)
 function sample(a,stride){
   for(let t=0;t<a.length;t+=stride){
    const h=index(a,t);bins[h]++;r[h]+=a[t];g[h]+=a[t+1];b[h]+=a[t+2]
   }
 }
 sample(front,12)
 for(let j=0;j<=upper;j+=compact?3:6)sample(shot(j),20)
 const col=[]
 for(let i=0;i<bins.length;i++)if(bins[i])col.push([r[i]/bins[i],g[i]/bins[i],b[i]/bins[i],bins[i]])
 function box(list){
   const lo=[256,256,256],hi=[-1,-1,-1];let n=0
   for(const p of list){n+=p[3];for(let c=0;c<3;c++){lo[c]=Math.min(lo[c],p[c]);hi[c]=Math.max(hi[c],p[c])}}
   const delta=lo.map((v,i)=>(hi[i]-v)*[1,1.12,.88][i])
   const width=Math.max(...delta)
   return {list,n,axis:delta.indexOf(width),score:width*Math.pow(n,.38)}
 }
 let groups=[box(col)]
 while(groups.length<256){
   groups.sort((a,b)=>b.score-a.score)
   const {list,n,axis}=groups.shift()
   if(list.length<2){groups.push(box(list));break}
   list.sort((a,b)=>a[axis]-b[axis])
   let half=n*.5,i=0
   while(i<list.length-1&&half>0)half-=list[i++][3]
   groups.push(box(list.slice(0,i)),box(list.slice(i)))
 }
 const colors=new Uint8Array(256*3)
 groups.forEach(({list,n},j)=>{
  for(let i=0;i<3;i++)colors[j*3+i]=Math.round(list.reduce((v,p)=>v+p[3]*p[i],0)/n)
 })
 const lookup=new Int16Array(32768);lookup.fill(-1)
 function quantize(a){
  const out=new Uint8Array(a.length>>2)
  for(let k=0,t=0;k<a.length;k+=4,t++){
   const key=index(a,k)
   if(lookup[key]<0){
    const R=bins[key]?r[key]/bins[key]:a[k],G=bins[key]?g[key]/bins[key]:a[k+1],B=bins[key]?b[key]/bins[key]:a[k+2]
    let diff=Infinity,p=0
    for(let i=0;i<groups.length;i++){
     const m=i*3,dr=colors[m]-R,dg=colors[m+1]-G,db=colors[m+2]-B
     const v=dr*dr+1.24*dg*dg+.78*db*db
     if(v<diff){diff=v;p=i}
    }
    lookup[key]=p
   }
   out[t]=lookup[key]
  }
  return out
 }
 const word=x=>[x&255,x>>>8&255],data=[],write=arr=>data.push(Uint8Array.from(arr))
 data.push('GIF89a');write([...word(width),...word(height),247,0,0]);data.push(colors)
 write([33,255,11]);data.push('NETSCAPE2.0');write([3,1,0,0,0])
 function encode(pixels){
   const output=new Uint8Array(pixels.length*2+256)
   let len=0,pos=0,block=0,bit=0,num=0,next=258,bits=9
   const entries=new Map()
   function one(v){
     if(!len){block=pos++;len=0}
     output[pos++]=v
     len++;if(len===255){output[block]=255;len=0}
   }
   function send(code){
     num|=code<<bit;bit+=bits
     while(bit>=8){one(num&255);num>>>=8;bit-=8}
   }
   send(256)
   let prev=pixels[0]
   for(let i=1;i<pixels.length;i++){
     const c=pixels[i],key=(prev<<8)|c,old=entries.get(key)
     if(old!==undefined){prev=old;continue}
     send(prev)
     if(next===1<<bits&&bits<12)bits++
     if(next<4096){entries.set(key,next++)}
     else{send(256);entries.clear();next=258;bits=9}
     prev=c
   }
   send(prev);if(next===1<<bits&&bits<12)bits++
   send(257);if(bit)one(num&255)
   if(len)output[block]=len
   output[pos++]=0
   return output.slice(0,pos)
 }
 return (async()=>{
   const loaded=new Map()
   for(let i=0;i<order.length;i++){
     if(stop())return null
     const id=order[i],hold=i===0?76:id===upper||id===0?43:8+Number(i%3===1)
     write([33,249,4,4,...word(hold),0,0,44,...word(i?62:0),...word(i?114:0),...word(i?ww:width),...word(i?hh:height),0,8])
     if(!i)data.push(encode(quantize(front)))
     else{
       if(!loaded.has(id))loaded.set(id,encode(quantize(shot(id))))
       data.push(loaded.get(id))
     }
     if(i%4===0){
       progress(Math.round(100*(i+1)/order.length))
       await new Promise(r=>setTimeout(r,4))
     }
   }
   write([59]);return new Blob(data,{type:'image/gif'})
 })()
}

const shows=[{"id":0,"k":"pop","time":"32 秒","title":"别抬头","line":"在没睡的山上，索尔一抬头，泡泡就破了。格鲁伸手去接下一颗。","actors":[{"n":11,"c":"格鲁","e":"Geruo"},{"n":19,"c":"索尔","e":"Sol"}],"key":"pop-330","copy":["泡泡破了，","能圆回来吗？","格鲁觉得，只要倒得够快，泡泡就来不及疼。"],"poster":"pop","rough":false},{"id":1,"k":"mirror","time":"31 秒","title":"我不看","line":"格鲁一招手，水面上的两只眼睛就不见了。","actors":[{"n":11,"c":"格鲁","e":"Geruo"},{"n":29,"c":"沐澄","e":"Muchen"}],"key":"mirror-41","copy":["先冒出来的，","是哪只眼睛？","沐澄总让一只眼睛先出去，另一只在水下等消息。"],"poster":"mirror","rough":false},{"id":2,"k":"quiet","time":"26 秒","title":"轻一点","line":"桥上，还有人想鼓掌。桥下，三只鸭刚刚睡着。","actors":[{"n":11,"c":"格鲁","e":"Geruo"},{"n":17,"c":"珀恩","e":"Pern"},{"n":18,"c":"艾芮","e":"Eri"}],"key":"quiet-342","copy":["手都伸了，","还拍不拍？","珀恩在心里拍了三下。桥底的鸭子翻了个身。"],"poster":"quiet","rough":false},{"id":3,"k":"geruo","time":"20 秒","title":"歪一点，正好","line":"格鲁路过一幅画。他想扶一下。","actors":[{"n":11,"c":"格鲁","e":"Geruo"},{"n":35,"c":"金吉","e":"Gingie"}],"key":"geruo-77","copy":["画挂正了，","鱼呢？","格鲁扶了扶画。金吉不得不扶了扶海。"],"poster":"geruo","rough":false},{"id":4,"k":"beak","time":"26 秒","title":"多打一张","line":"第三声铃一响，所有空座都要折起来。可旁边这把，已经有票了。","actors":[{"n":1,"c":"布莱","e":"Brel"},{"n":11,"c":"格鲁","e":"Geruo"}],"key":"beak-67","copy":["票上的洞，","能补上吗？","两张票，两个小圆片。布莱连小圆片也给邻座留了一枚。"],"poster":"beak","rough":false},{"id":5,"k":"twins","time":"27 秒","title":"轮到你眨眼","line":"奈特有七只眼睛。可今晚，连最后一只也困了。","actors":[{"n":26,"c":"奈特","e":"Nite"},{"n":22,"c":"蒂洛","e":"Tilo"}],"key":"twins-402","copy":["这颗星星，","谁接一下？","奈特闭上最后一只眼，终于轮到蒂洛值夜了。"],"poster":"twins","rough":false},{"id":6,"k":"sun","time":"30 秒","title":"今天升得有点迟","line":"山谷里等着天亮。索尔已经醒了，正在试第三个泡泡。","actors":[{"n":19,"c":"索尔","e":"Sol"},{"n":2,"c":"维洛","e":"Velo"}],"key":"sun-357","copy":["天要亮了，","再睡一会儿？","索尔把日出往回拨了一小格。山谷里多了一场梦。"],"poster":"sun","rough":false},{"id":7,"k":"bookflip","time":"30 秒","title":"涨潮了","line":"书里的一轮落日，今晚已经往下沉了七次。","actors":[{"n":34,"c":"修伊","e":"Huey"},{"n":7,"c":"伊芙","e":"Eve"},{"n":15,"c":"赛拉","e":"Sela"}],"key":"bookflip-251","copy":["这一页，","怎么湿了？","修伊把海夹进书里。书签晾了整整一个星期。"],"poster":"bookflip","rough":false},{"id":8,"k":"laugh","time":"25 秒","title":"别逗我","line":"芬恩决定一路上都不笑。他的两颗牙之间，还有一样不能松开的东西。","actors":[{"n":31,"c":"芬恩","e":"Finn"},{"n":4,"c":"费兹","e":"Fizz"}],"key":"laugh-370","copy":["一笑，","会掉出什么？","芬恩咬着一张圆纸片，连一句早安都只能点头。"],"poster":"laugh","rough":false},{"id":9,"k":"snap","time":"26 秒","title":"拍好了？","line":"菲娅最怕拍照时眨眼。总算拍完第三张，最底下那张相片开始漏气。","actors":[{"n":21,"c":"菲娅","e":"Fia"},{"n":29,"c":"沐澄","e":"Muchen"},{"n":12,"c":"汐亚","e":"Sia"},{"n":6,"c":"莫里","e":"Mori"}],"key":"snap-550","copy":["拍好了？","谁还在动？","菲娅洗出三张照片，最底下那张先喘了一口气。"],"poster":"snap","rough":false},{"id":10,"k":"found","time":"53 秒","title":"失物坡晚班","line":"招领处的钟快到十一点了。三样失物等着人来，机器里却插着四张凭条。","actors":[{"n":24,"c":"齐格","e":"Zig"},{"n":23,"c":"欧泊","e":"Opal"},{"n":13,"c":"洛尼","e":"Roni"},{"n":5,"c":"柯奇","e":"Kitch"},{"n":31,"c":"芬恩","e":"Finn"}],"key":"found-1107","copy":["打烊以后，","谁来领谁？","齐格关了灯。最后一张凭条，还在等它自己来领。"],"poster":"found","rough":false},{"id":11,"k":"bloom","time":"60 秒","title":"晚到的一束花","line":"一觉醒来，戏已经散了。珀恩手心里，还攒着一下掌声。","actors":[{"n":17,"c":"珀恩","e":"Pern"},{"n":18,"c":"艾芮","e":"Eri"},{"n":25,"c":"鹤岚","e":"Harlan"},{"n":8,"c":"斯尼","e":"Snip"}],"key":"bloom-676","copy":["演完了，","花才到？","珀恩把来迟的掌声按在信封上，寄给了昨天。"],"poster":"bloom","rough":false},{"id":12,"k":"snips","time":"37.5 秒","title":"咔嚓，咔嚓","line":"信里只有一朵花。斯尼拆了三次，三次都送到了不同的人手上。","actors":[{"n":8,"c":"斯尼","e":"Snip"},{"n":15,"c":"赛拉","e":"Sela"},{"n":14,"c":"弥拉","e":"Mira"},{"n":3,"c":"奎因","e":"Quin"},{"n":28,"c":"瑞德","e":"Reid"},{"n":2,"c":"维洛","e":"Velo"}],"key":"snips-201","copy":["剪下去，","花还开吗？","斯尼把一封信拆成两封，好让等待的人少一个。"],"poster":"snips","rough":false},{"id":13,"k":"air","time":"64 秒","title":"省下的一口气","line":"伊芙把耳朵打了个叉。书后面，修伊拼命忍住一口气。","actors":[{"n":7,"c":"伊芙","e":"Eve"},{"n":34,"c":"修伊","e":"Huey"},{"n":28,"c":"瑞德","e":"Reid"}],"key":"air-1193","copy":["憋住的气，","跑哪儿了？","伊芙听不见的那口气，吹乱了瑞德头顶的一小撮毛。"],"poster":"air","rough":false},{"id":14,"k":"echo","time":"60 秒","title":"还有一个演员","line":"天亮以前，费兹得把演出费藏好。有一位搭档比他晚睡了一会儿。","actors":[{"n":4,"c":"费兹","e":"Fizz"},{"n":26,"c":"奈特","e":"Nite"}],"key":"echo-402","copy":["闭眼的时候，","谁替我演？","费兹睡着了。头顶那根卷毛趁机出来，单独谢了个幕。"],"poster":"echo","rough":false},{"id":15,"k":"breath","time":"72 秒","title":"水开了","line":"汐亚准备了整整一身的泡泡。河边只来了两只眼睛。她一张嘴，观众少了一半。","actors":[{"n":12,"c":"汐亚","e":"Sia"},{"n":29,"c":"沐澄","e":"Muchen"}],"key":"breath-474","copy":["这口气，","能收回去吗？","汐亚刚要唱，水面就冒出了一排圆圆的听众。"],"poster":"breath","rough":false},{"id":16,"k":"rain","time":"72 秒","title":"第五把伞","line":"山顶有五把湿伞。奎因眨了四下眼，留着最后一只，怎么也不肯闭。","actors":[{"n":3,"c":"奎因","e":"Quin"},{"n":19,"c":"索尔","e":"Sol"},{"n":27,"c":"鲁音","e":"Rune"}],"key":"rain-426","copy":["下雨了，","谁借谁一把？","索尔舍不得最后一滴雨，决定把它吹成一个泡泡。"],"poster":"rain","rough":false},{"id":17,"k":"hush","time":"64 秒","title":"小心轻放","line":"鲁音张嘴唱了一声，树下一点动静也没有。露米挪开脚，怕踩着它。","actors":[{"n":27,"c":"鲁音","e":"Rune"},{"n":30,"c":"露米","e":"Lumi"}],"key":"hush-277","copy":["刚才那一声，","能放回去吗？","鲁音轻轻地唱，露米踮起脚。谁都不想踩到那一声。"],"poster":"hush","rough":false},{"id":18,"k":"tide","time":"78 秒","title":"末班船只送到这儿","line":"末班船送走了最后三条鱼。巴洛刚想咬一口面包，谁又在外头敲他的牙？","actors":[{"n":30,"c":"露米","e":"Lumi"},{"n":33,"c":"乔恩","e":"Jon"},{"n":10,"c":"提奥","e":"Teo"},{"n":32,"c":"巴洛","e":"Balo"},{"n":9,"c":"悠娜","e":"Yuna"},{"n":35,"c":"金吉","e":"Gingie"}],"key":"tide-552","copy":["嘴张这么大，","在等谁？","巴洛等了一整晚。末班船靠岸的声音有点像敲门。"],"poster":"tide","rough":false},{"id":19,"k":"rift","time":"88 秒","title":"走调","line":"替别人送了半辈子口信。今天，信里漏出了一声笑。","actors":[{"n":28,"c":"瑞德","e":"Reid"},{"n":2,"c":"维洛","e":"Velo"},{"n":7,"c":"伊芙","e":"Eve"}],"key":"rift-1284","copy":["嘴一张，","谁笑漏了？","瑞德替人保管过许多口信。最难保管的是一声笑。"],"poster":"rift","rough":false},{"id":20,"k":"door","time":"39 秒","title":"钓上一扇门","line":"从门缝里伸出来的鱼钩，正好够到岸上的人。","actors":[{"n":33,"c":"乔恩","e":"Jon"},{"n":35,"c":"金吉","e":"Gingie"}],"key":"door-78","copy":["钓上来一扇门，","该敲哪边？","乔恩本来只打算钓一条鱼。门那边也是这么想的。"],"poster":"poster1","rough":false},{"id":21,"k":"shadow","time":"72 秒","title":"影子，站好","line":"皮可终于被看见了，它的影子却不肯上台。","actors":[{"n":16,"c":"皮可","e":"Pico"},{"n":11,"c":"格鲁","e":"Geruo"},{"n":20,"c":"诺眠","e":"Nomi"}],"key":"shadow-1019","copy":["站直了，","影子肯吗？","皮可练了一下午鞠躬。影子想等到没人的时候再试。"],"poster":"poster2","rough":false},{"id":22,"k":"lap","time":"45 秒","title":"就一圈","line":"它想让鱼多陪自己一会儿，只好把回去的路提起来。","actors":[{"n":6,"c":"莫里","e":"Mori"},{"n":35,"c":"金吉","e":"Gingie"}],"key":"lap-75","copy":["只绕一圈，","算不算远？","莫里怕金吉回去得太早，就把路拎长了一点。"],"poster":"poster3","rough":false},{"id":23,"k":"voice","time":"28 秒","title":"暂存的叫声","line":"叫声掉进手心。要听，就得把它捏碎。","actors":[{"n":6,"c":"莫里","e":"Mori"},{"n":27,"c":"鲁音","e":"Rune"}],"key":"voice-302","copy":["叫声落在手心，","还给谁？","莫里摊开手。鲁音看了好久，最后还是留了下来。"],"poster":"poster4","rough":true}]
const {rng,ring,zig,fill,flat,splinter,shadow,sin,cos,bump}=BeamInk
const root=document.querySelector('#main'),small=!!window._mini23
const calm=matchMedia('(prefers-reduced-motion:reduce)'),PI2=Math.PI*2,no=n=>('0'+n).slice(-2)
const ink='#1b1c20',wine='#ab2924',cream='#fff2cb',gold='#ffc33e'
function backdrop(el){
 const c=el.getContext('2d'),r=rng(22341)
 c.lineCap='round'
 for(let i=0;i<2700;i++){
    const x=2400*r()-140,y=1580*r()-80,w=5+r()*21
    const a=r()*.3-.83
    const len=58+r()*380
    c.beginPath();c.moveTo(x,y);c.lineTo(x+len*cos(a),y+len*sin(a))
    c.strokeStyle=['#5195880d','#36645c29','#27526425','#06142c13','#0316330d'][i%5]
    c.lineWidth=w;c.stroke()
 }
 for(let i=0;i<7200;i++){
    const x=2230*r(),y=1320*r()
    zig(c,[x,y,x+1.8+12*r(),y-6*r()],.9+r()*2.6,i%4?'#91bfad12':'#f3dfa622',i,.055)
 }
}
const htmlLetters=w=>Array.from(w).map(s=>'<span>'+s+'</span>').join('')
const lim=(n,max=39)=>Math.min(max,Math.max(0,n)),cache=new Map()
let clear=()=>{},chosen=(small&&/^#reel\/(?:[1-9]|1\d|2[0-4])$/.test(location.hash))?Number(location.hash.split('/')[1])-1:0,quiet=false
function pin(c,x,y,a,b,tone,shade,shine,seed,stroke=3){
 fill(c,ring(x,y,a,b,Math.min(a,b)*.03),[tone,shade,shine],[x-a-2,y-b-2,2*a+4,2*b+4],-.89,seed,stroke,1.2,'#211c19')
}
function ground(w,h,fn){
 const k=document.createElement('canvas');k.width=w;k.height=h
 const c=k.getContext('2d');c.lineJoin=c.lineCap='round';fn(c)
 return k
}
function crank(el){
 const c=el.getContext('2d'),geruo=Sock20.make()
 c.lineJoin=c.lineCap='round'
 const pad=ground(880,536,q=>{
   let petals='M44 463Q-1 325 99 210Q216 92 355 161Q435 88 595 109Q755 120 801 252Q821 334 770 465Q509 443 346 459Z'
   fill(q,petals,['#f7c55b','#f3b635','#ffdb75'],[22,91,792,384],-.88,920,0,1.23)
   let r=rng(618)
   for(let i=0;i<216;i++){
     let x=104+r()*664,y=421+r()*45
     zig(q,[x-28,y,x+74,y-5],5,'#ffdf88',i,.12)
   }
   for(let l of [[49,174,14],[756,133,22],[830,365,8],[391,81,12],[664,58,6]]){
    let [x,y,d]=l;zig(q,[x,y-d,x-2,y+d],4,cream,x)
    zig(q,[x-d*.8,y,x+d*.8,y+2],4,cream,y)
   }
   shadow(q,291,470,211,22,1,.82);shadow(q,558,478,200,18,1,.9)
   fill(q,'M449 468L489 406L623 401L689 470Z',['#24516a','#103852','#49737d'],[443,395,248,88],-.72,443,6)
   fill(q,'M418 453L700 455L706 479L416 482Z',['#293a4f','#142943','#434957'],[409,448,304,41],.03,384,5)
   for(let x of [447,673])pin(q,x,467,6,6,cream,gold,cream,12)
   pin(q,555,299,165,165,'#652a22','#822e20','#cc482b',789,6)
 })
 const rim=ground(340,340,q=>{
   pin(q,170,170,159,157,'#e44828','#c9311f','#ff7842',713,6)
   for(let i=0;i<5;i++){
     let a=i*PI2/5+.1
     let x=170+102*sin(a),y=170-102*cos(a)
     pin(q,x,y,38,39,'#142836','#162539','#274450',505+i,4)
     q.beginPath();q.arc(x,y,40,.48,1.97);q.strokeStyle='#ffae61';q.lineWidth=4;q.stroke()
   }
   for(let i=0;i<56;i++){
     let x=cos(i*PI2/56),y=sin(i*PI2/56)
     zig(q,[170+x*147,170+y*147,170+x*152,170+y*151],2.5,'#ffdd95',i,0)
   }
   pin(q,170,170,47,46,gold,'#d6781d',cream,8)
   pin(q,170,170,11,12,ink,'#102331','#444130',1)
 })
 const handle=ground(152,70,q=>{
   fill(q,'M34 24L117 23L118 48L30 48Z',['#ed9d33','#c5701f','#ffd853'],[27,18,99,33],0,806,5)
   pin(q,115,35,19,19,'#1a3142','#182438','#315650',9)
   pin(q,115,35,7,7,cream,'#efb64a',cream,11)
   pin(q,30,35,26,26,gold,'#e3852d',cream,11)
 })
 function paint(t,pos,moving,back,hover){
   c.clearRect(0,0,880,536);c.drawImage(pad,0,0)
   const a=(1-pos)*-PI2
   c.save();c.translate(554,294);c.rotate(a);c.drawImage(rim,-170,-170);c.drawImage(handle,-115,-35);c.restore()
   const x=554-85*cos(a),y=294-85*sin(a)
   const blink=calm.matches?0:bump(t%5,2.44,2.56,2.62,2.75)
   let look=hover?-.02:moving?.63:-.42
   geruo.draw(c,294,467,433,t,{near:[x,y],far:[110,316],gaze:[.86,look],lean:.025+(1-cos(a))*.073,swing:-sin(a)*.088,blink})
   c.save();c.translate(x,y);c.rotate(a);c.translate(-16,1)
   c.fillStyle=gold;c.beginPath();c.arc(0,0,10,0,PI2);c.fill();c.strokeStyle=ink;c.lineWidth=3;c.stroke()
   c.restore()
   if(!moving||calm.matches){
    c.save();c.translate(557,292)
    if(!back)c.scale(-1,1)
    c.strokeStyle=cream;c.lineWidth=7
    for(let j=0;j<3;j++){
     c.beginPath();c.arc(j-1,j,193+j,-.13,-2.12,true);c.stroke();c.lineWidth=2
    }
    zig(c,[-62,-181,-101,-165,-67,-147],9,cream,33,0)
    c.restore()
   }
 }
 return paint
}
function clicks(){
 let ac,bus
 function note(f=258){
  if(quiet)return
  try{
   if(!ac){ac=new AudioContext();bus=ac.createGain();bus.connect(ac.destination)}
   if(ac.state==='suspended')ac.resume().catch(()=>{})
   const start=ac.currentTime
   const tone=(a,b,v,d,len)=>{
    let o=ac.createOscillator(),g=ac.createGain(),t=start+d
    o.type='sine';o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+len)
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.0025);g.gain.exponentialRampToValueAtTime(.0001,t+len)
    o.connect(g);g.connect(bus);o.start(t);o.stop(t+len+.004)
   }
   tone(f*2.2,f,.055,0,.057);tone(f*.71,f*.4,.052,.007,.079)
   if(f>600)tone(660,645,.027,.062,.21)
  }catch{}
 }
 return {note,mute(){if(bus&&ac)bus.gain.setTargetAtTime(quiet?0:1,ac.currentTime,.004)},close(){if(ac&&ac.state!=='closed')ac.close().catch(()=>{})}}
}
const library=k=>small?window._miniPics[k.id]:'r23/'+k.key+'.webp'
window._roll23=(i,uri)=>{cache.set(i,uri);while(cache.size>3)cache.delete(cache.keys().next().value)}
function filmfile(z){
 if(small)return Promise.resolve(window._slides23[z.id])
 if(cache.has(z.id))return Promise.resolve(cache.get(z.id))
 return new Promise((res,rej)=>{
  let script=document.createElement('script')
  script.src='r23/'+z.key+'.js'
  script.onload=()=>{script.remove();cache.has(z.id)?res(cache.get(z.id)):rej()}
  script.onerror=()=>{script.remove();rej()}
  document.head.append(script)
 })
}
function ticket(photo,z,frame,send){
 const paper=ground(1272,1740,c=>{
  c.fillStyle='#ffefd0';c.fillRect(0,0,1272,1740)
  const R=rng(76)
  for(let i=0;i<8600;i++){
   const x=1272*R(),y=1740*R()
   zig(c,[x,y,x+8*R(),y-4*R()],1.7,i%2?'#ffffff88':'#d9972224',i,.03)
  }
  const navy='#162e47',s='KaiTi,STKaiti,"Kaiti SC",serif'
  const word=(t,x,y,size,shade=navy,how='bold',align='left',face=s,max=1100)=>{
    c.fillStyle=shade;c.textAlign=align;c.font=how+' '+size+'px '+face;c.fillText(t,x,y,max)
  }
  word('格鲁的倒片机',74,114,44)
  word('格鲁莫　 /　第 '+no(z.id+1)+' 场',1198,114,38,wine,'bold','right')
  zig(c,[71,159,1194,162],4.5,navy,810,.045)
  c.fillStyle=navy;c.fillRect(74,207,639,1002)
  for(let i=0;i<22;i++)for(let x of [88,680]){
    c.fillStyle='#ffedce';c.fillRect(x,225+i*45,19,25)
  }
  c.drawImage(photo,123,228,540,960)
 
  const g=Sock20.make()
  shadow(c,971,1173,208,22,0)
  g.draw(c,982,1164,522,1.15,{far:[799,976],near:[1104,924],gaze:[-.9,-.25],lean:-.085})
  word('格鲁',781,573,43);word('Geruo',881,573,37,wine,'italic','left','Georgia')
  word('存下了第',781,337,50)
  word(no(frame+1),776,478,154,wine,'bold','left','Georgia')
  word('格。',972,469,58)
  for(let i=0;i<41;i++)zig(c,[68+28*i,1273,80+28*i,1273],3.5,navy,i,.04)
  word(z.title,70,1407,87,navy,'bold','left',s,1092)
  const phrase=z.copy[2]
  let j=Math.max(phrase.indexOf('。'),phrase.indexOf('，')>-1&&phrase.indexOf('。')<0?phrase.indexOf('，'):-1)
  if(j<3||j===phrase.length-1||j>18)j=phrase.indexOf('，')
  if(j<4&&phrase.indexOf('。')>5&&phrase.indexOf('。')<phrase.length-1)j=phrase.indexOf('。')
  let row=j<0?[phrase]:[phrase.slice(0,j+1),phrase.slice(j+1)]
  const cast=z.actors.map(a=>a.c+' '+a.e),mid=Math.ceil(cast.length/2)
  const rows=cast.length>3?[cast.slice(0,mid),cast.slice(mid)]:[cast]
  row.forEach((str,i)=>word(str,75,(rows.length>1?1490:1510)+i*66,52,navy,'bold','left',s,1107))
  word('GRUMO',75,rows.length>1?1650:1669,39,wine,'bold','left','Georgia')
  rows.forEach((r,i)=>word(r.join('    '),1197,(rows.length>1?1617:1667)+i*54,41,navy,'bold','right',s,902))
 })
 paper.toBlob(b=>{
  if(!b)return
  const el=document.createElement('a');el.href=URL.createObjectURL(b)
  el.download='格鲁 Geruo · '+z.title+' · 第'+no(frame+1)+'格.png'
  send(el,paper)
 })
}
function mount(){
 if(!small&&location.hash==='#main')return
 clear();clear=()=>{}
 const route=location.hash.split('/')
 if(!small&&route[0]==='#watch'){let n=shows.findIndex(v=>v.k===route[1]);if(n>=0)chosen=n}
 if(!root||root.dataset.page!=='cinema'||root.querySelector('.fold23'))return
 const assist=root.querySelector('.night .actions')
 const pick=document.createElement('div');pick.className='fold23'
 pick.innerHTML='<section class="rxDark"><canvas class="rxPaint" aria-hidden="true" width="2220" height="1320"></canvas><div class="rxTop"><span><em>GRUMO</em>　格鲁的倒片机</span><button class="rxList">挑片　↓</button></div>'+
 '<div class="rxPanel"><div class="rxTitle"><h1></h1></div>'+
 '<div class="rxArt"><div class="rxScreen"><i class="rxTrack"></i><div class="rxView"><canvas width="432" height="768" tabindex="0" role="slider" aria-label="左右拖动影片，停在喜欢的一格" aria-valuemin="1" aria-valuemax="40"></canvas></div><i class="rxTrack"></i></div>'+
 '<div class="rxRule" aria-hidden="true"><b></b></div></div>'+
 '<button class="rxTurn" type="button"><canvas width="880" height="536" aria-hidden="true"></canvas><b></b><span class="rxTry">手指也能转红轮</span></button>'+
 '<div class="rxBill"><span class="rxSeq"></span><a class="rxPlay gMovie"></a><button type="button" class="rxTicket">领票 ↗</button></div>'+
 '<div class="rxSwitch"><button class="rxBefore" aria-label="上一部短片">←<i> 上一部</i></button><span aria-live="polite"></span><button class="rxAfter" aria-label="下一部短片"><i>下一部 </i>→</button></div>'+
 '</div><div class="rxFeet"><button class="rxBrowse">24 部片，慢慢挑　↓</button><button class="rxAudio" type="button"></button></div></section>'+
 '<section class="rxShelf" tabindex="-1"><div class="rxHead"><div><em>01　―　24</em><h2>下一部，<i>转哪卷？</i></h2></div><label><input type="search" placeholder="找片名或角色" aria-label="找片名或角色"><span aria-live="polite"></span></label></div>'+
 '<div class="rxStrip"></div><button class="rxReset" hidden>换个名字试试　／　看全部</button></section>'
 root.replaceChildren(pick)
 const q=s=>pick.querySelector(s),many=s=>Array.from(pick.querySelectorAll(s)),on=(a,n,f)=>a.addEventListener(n,f,{signal:aborter.signal})
 const aborter=new AbortController(),page=q('.rxDark'),film=q('.rxView canvas'),view=film.getContext('2d',{alpha:false}),turn=q('.rxTurn'),title=q('.rxTitle h1')
 backdrop(q('.rxPaint'))
 const paint=crank(q('.rxTurn canvas')),roll=q('.rxStrip'),browse=q('.rxShelf'),input=q('input'),go=q('.rxPlay'),store=q('.rxTicket'),fx=clicks(),audio=q('.rxAudio')
 const label=q('.rxSwitch span'),tag=q('.rxSeq'),bar=q('.rxRule b'),hint=turn.querySelector('b')
 if(assist){
   let showsMore=document.createElement('details')
   showsMore.className='rxSpecial';showsMore.innerHTML='<summary>特别放映与互动场　＋</summary>'
   pick.append(showsMore);showsMore.append(assist)
 }
 const signed=small?'<button class="rxReturn">↑　回到倒片机</button>':'<button class="rxReturn">↑　回到倒片机</button><a class="rxPost" href="../../releases/散场以后-23/散场以后.html">拆格鲁的信 ↗</a><a class="rxAway" href="../格鲁的倒片机·随身版.html" download>带走 24 个片段　↓</a>'
 pick.insertAdjacentHTML('beforeend','<div class="rxBottom">'+signed+'</div>')
 let ready=false,seq=0,img=null,current=null,active=false,anim=null,pos=0,dir=1,spin=null,gesture=null,alive=true,request,last=-1e5,now=0,shown=true,focus=false,did=-1
 const columns=small?5:8,w=small?288:432,h=small?512:768
 const draw=v=>{
   v=lim(Math.round(v))
   if(!ready||v===did)return
   const j=small?Math.round(v*19/39):v
   view.drawImage(img,(j%columns)*w,Math.floor(j/columns)*h,w,h,0,0,432,768)
   bar.style.left=(v/39*100)+'%'
   film.setAttribute('aria-valuenow',String(v+1))
   film.setAttribute('aria-valuetext',no(v+1)+' / 40')
   did=v
 }
 const clock=()=>performance.now()
 const speed=()=>calm.matches?16:24
 function button(){
   const auto=anim?.silent,b=dir===-1||auto,stop=active&&!auto
   const caption=anim?.queued?'马上倒放':stop?(b?'暂停倒放':'暂停正放'):b?'倒着放':'正着放'
   turn.setAttribute('aria-label',caption)
   hint.innerHTML=(stop?'Ⅱ':b?'<span>↶</span>':'<span>↷</span>')+' '+caption
   turn.classList.toggle('rxRunning',stop)
   turn.classList.toggle('rxReady',!!auto)
 }
 const hands=()=>{
   paint(now,pos/39,active||!!gesture||!!spin,dir===-1,focus)
 }
 function sync(){
   cancelAnimationFrame(request)
   if(!alive||!shown||document.hidden||win.open)return
   if(!active&&calm.matches){hands();return}
   request=requestAnimationFrame(tick)
 }
 function tick(t){
   if(!shown||!alive||document.hidden)return
   if(t-last>(active?24:126)){
     now+=Math.min(132,t-last)/1000;last=t
     if(active&&anim){
       let next=lim(anim.frame+(t-anim.at)*dir*speed()/1000)
       if((t-anim.at)>=0){
         if(!anim.silent&&Math.floor(pos/6)!==Math.floor(next/6))fx.note(307+next*2)
         pos=next;draw(pos)
         if(dir===-1&&pos<=0||dir===1&&pos>=39){
           active=false;dir*=-1
           if(!anim.silent)fx.note(dir===1?728:525)
           const again=anim.queued;anim=null;button();if(again)start(190,false)
         }
       }
     }
     if(!gesture&&!spin)hands()
   }
   if(active||!calm.matches)request=requestAnimationFrame(tick)
 }
 function halt(){
    active=false;anim=null
    if(pos>=39)dir=-1
    if(pos<=0)dir=1
    button();sync()
 }
 function start(delay=0,silent=false){
   if(!ready)return
   if(active){halt();return}
   if(did===0&&dir<0)dir=1
   if(did===39&&dir>0)dir=-1
   active=true;anim={frame:pos,at:clock()+delay,silent};button()
   if(!silent)fx.note(260)
   sync()
 }
 function choose(n,reason){
   if(!alive)return
   const z=shows[(n+24)%24]
   seq++;const own=seq
   chosen=z.id;current=z;ready=false
   if(!small)q('.rxPost').href='../../releases/散场以后-23/散场以后.html#'+(chosen+1)
   if(small&&document.body.hasAttribute('data-letters')){
      const back=document.querySelector('#rHome a')
      back.href='../../releases/散场以后-23/散场以后.html#'+(chosen+1);back.textContent='← 看信'
      back.setAttribute('aria-label','返回格鲁给《'+z.title+'》的信');back.style.fontSize='16px'
   }
   spin=null;pos=calm.matches?39:0;dir=calm.matches?-1:1
   active=false;anim=null;did=-1;gesture=null;img=null
   turn.disabled=store.disabled=true
   film.removeAttribute('data-movie');film.style.opacity='0';film.parentElement.style.backgroundImage='url("'+library(z)+'")'
   title.innerHTML='<span>'+htmlLetters(z.copy[0])+'</span><em>'+htmlLetters(z.copy[1])+'</em>'
   title.setAttribute('aria-label',z.copy[0]+z.copy[1])
   title.style.setProperty('--words',Math.max(6,z.copy[0].length,z.copy[1].length))
   label.textContent=no(chosen+1)+'　/　24'
   tag.textContent='第 '+no(chosen+1)+' 场'
   if(!small){
     go.href='#watch/'+z.k;go.innerHTML='<b>▶ '+z.title+'</b><span>全片 '+z.time+(z.rough?' · 试剪':'')+'</span>'
     go.setAttribute('aria-label','播放完整短片《'+z.title+'》 '+z.time)
   }else{
     go.removeAttribute('href');go.innerHTML='<b>《'+z.title+'》</b><span>'+z.actors.slice(0,2).map(a=>a.c).join(' · ')+'</span>'
   }
   many('.rxCell').forEach((e,i)=>{if(i===chosen)e.setAttribute('aria-current','true');else e.removeAttribute('aria-current')})
   store.innerHTML='领票 ↗'
   hint.textContent='装片中…'
   hands()
   if(reason)fx.note(322)
   filmfile(z).then(async src=>{
    if(!alive||own!==seq)return
    let b=new Image();b.src=src;await b.decode()
    if(!alive||own!==seq)return
    img=b;ready=true;did=-1;turn.disabled=store.disabled=false
    film.dataset.movie=z.k;draw(pos);film.style.opacity='1'
    film.parentElement.style.backgroundImage=''
    button()
    if(!calm.matches)start(reason?175:310,true)
    else hands()
   }).catch(()=>{
    if(own===seq&&alive){hint.textContent='重新装片';turn.disabled=false}
   })
 }
 function pickIndex(n){
   if(!Number.isInteger(n))return
   window.scrollTo({top:0,behavior:'instant'});choose(n,true);turn.focus({preventScroll:true})
 }
 let suppressClick=false
 function flip(){
   if(!ready){choose(chosen,true);return}
   if(anim?.silent){
     if(did<28){anim.queued=!anim.queued;fx.note(328);button();return}
     halt();dir=-1
   }
   start()
 }
 turn.onclick=e=>{if(suppressClick&&e.detail){suppressClick=false;return}flip()}
 const wheel=turn.querySelector('canvas'),rail=q('.rxRule')
 const polar=e=>{
   const r=wheel.getBoundingClientRect(),dx=(e.clientX-r.left)*880/r.width-554,dy=(e.clientY-r.top)*536/r.height-294
   return [Math.atan2(dy,dx),Math.hypot(dx,dy)]
 }
 turn.onpointerdown=()=>{if(!spin)suppressClick=false}
 wheel.onpointerdown=e=>{
   if(!ready||e.button!==0||!e.isPrimary||gesture)return
   const [a,d]=polar(e);if(d>257||d<16)return
   spin={id:e.pointerId,a,value:pos,start:pos,sign:0,moved:false}
   wheel.setPointerCapture(e.pointerId)
 }
 wheel.onpointermove=e=>{
   if(!spin||e.pointerId!==spin.id)return
   const [a,d]=polar(e)
   if(d<16)return
   const dx=Math.atan2(sin(a-spin.a),cos(a-spin.a))
   if(!spin.moved&&Math.abs(dx)<.06)return
   if(!spin.moved){
     spin.moved=true
     spin.value=pos
     spin.sign=pos<=3?Math.sign(dx):pos>=36?-Math.sign(dx):1
   }
   spin.a=a
   spin.value=lim(spin.value+39*dx/PI2*spin.sign)
   scrub(spin.value)
 }
 wheel.onpointerup=wheel.onpointercancel=e=>{
  if(!spin||e.pointerId!==spin.id)return
  suppressClick=spin.moved;spin=null;sync()
 }
 function seek(e){
   const r=rail.getBoundingClientRect();scrub((e.clientX-r.left)*39/r.width)
 }
 rail.onpointerdown=e=>{if(ready&&e.button===0&&e.isPrimary){rail.setPointerCapture(e.pointerId);seek(e)}}
 rail.onpointermove=e=>{if(rail.hasPointerCapture(e.pointerId))seek(e)}

 turn.onpointerenter=()=>{focus=true};turn.onpointerleave=()=>{focus=false}
 q('.rxBefore').onclick=()=>choose(chosen-1,true);q('.rxAfter').onclick=()=>choose(chosen+1,true)
 const win=document.createElement('dialog')
 win.className='rxPrint23'
 win.setAttribute('aria-label','我的格鲁莫电影票')
 win.innerHTML='<aside><button type="button">×　回去</button><button class="rxAlt" type="button">换格鲁挑的 ↻</button></aside><img alt="格鲁保存的这一格"><div><a>存静态票 ↓</a><a class="rxTakeGif">制作动图…</a></div>'
 pick.appendChild(win)
 const postal=!small||document.body.hasAttribute('data-letters')
 if(postal)win.querySelector('div').insertAdjacentHTML('beforeend','<a class="rxLetter" aria-label="读格鲁给这场电影写的信">拆信 ↗</a>')
 const curated=[4,34,32,13,31,29,36,18,14,12,8,13,25,9,12,16,22,21,35,18,21,33,7,6]
 let blob,gifBlob,run=0,original,swap=false,ref=0
 const alt=win.querySelector('.rxAlt')
 const free=()=>{run++;if(blob){URL.revokeObjectURL(blob);blob=null}if(gifBlob){URL.revokeObjectURL(gifBlob);gifBlob=null}}
 const openPrint=(a,paper,frame,source)=>{
  if(!alive){URL.revokeObjectURL(a.href);return}
  free()
  blob=a.href
  if(postal)win.querySelector('.rxLetter').href=(small?'':'../../releases/散场以后-23/')+'散场以后.html#'+(chosen+1)
  const link=win.querySelector('a')
  link.download=a.download;link.href=a.href
  win.querySelector('img').src=blob
  const mine=run
  const linkGIF=win.querySelector('.rxTakeGif')
  linkGIF.classList.remove('rxReadyGIF');linkGIF.removeAttribute('href');linkGIF.setAttribute('aria-disabled','true')
  linkGIF.textContent='印票中…'
  if(!win.open)win.showModal()
  alt.disabled=false;alt.textContent=swap?'换回我选的 ↻':'换格鲁挑的 ↻'
  sync()
  setTimeout(async()=>{
   const stop=()=>!alive||mine!==run||!win.open
   if(stop())return
   try{
    const gif=await movingPrint(paper,source,frame,small,()=>{},stop)
    if(stop()||!gif)return
    gifBlob=URL.createObjectURL(gif)
    linkGIF.href=gifBlob;linkGIF.download=a.download.slice(0,-3)+'gif'
    linkGIF.textContent='存动图 ↓';linkGIF.removeAttribute('aria-disabled');linkGIF.classList.add('rxReadyGIF')
    if(!calm.matches)win.querySelector('img').src=gifBlob
   }catch(e){if(!stop()){linkGIF.textContent='动图未生成';console.error(e)}}
  },75)
 }
 win.querySelector('button').onclick=()=>win.close()
 win.onclick=e=>{if(e.target===win)win.close()}
 win.onclose=()=>{ref++;free();sync();store.focus({preventScroll:true})}
 const print=v=>{
  const j=small?Math.round(v*19/39):v
  const frame=small?(j===19?39:j*2):j,source=img,group=seq,tag=++ref
  const still=ground(432,768,c=>c.drawImage(source,(j%columns)*w,Math.floor(j/columns)*h,w,h,0,0,432,768))
  store.disabled=alt.disabled=true
  ticket(still,current,frame,(a,paper)=>{
   if(group===seq&&tag===ref){store.disabled=false;openPrint(a,paper,frame,source)}
   else {if(group===seq)store.disabled=false;URL.revokeObjectURL(a.href)}
  })
  fx.note(723)
 }
 store.onclick=()=>{
  if(!ready)return
  halt();original=did;swap=false
  print(original)
 }
 alt.onclick=()=>{
  swap=!swap
  let spot=curated[chosen]
  if(Math.abs(spot-original)<4)spot=original>=18?3:34
  print(swap?spot:original)
 }
 function resetSound(){audio.textContent=quiet?'声音关':'声音开';audio.setAttribute('aria-pressed',String(!quiet))}
 audio.onclick=()=>{quiet=!quiet;fx.mute();resetSound();fx.note(442)}
 resetSound()
 function scrub(n){
   halt()
   const x=lim(Math.round(n))
   if(Math.floor(pos/5)!==Math.floor(x/5))fx.note(288+1.9*x)
   pos=x;draw(pos);dir=x<19?1:-1;button();hands()
 }
 film.onkeydown=e=>{
   if(!ready)return
   const k=e.key
   if(k==='ArrowRight'||k==='ArrowLeft'||k==='End'||k==='Home'||k==='Enter'||k===' '){
    e.preventDefault()
    if(k===' '||k==='Enter')start()
    else scrub(k==='ArrowRight'?did+1:k==='ArrowLeft'?did-1:k==='End'?39:0)
   }
 }
 film.onpointerdown=e=>{
   if(!ready||!e.isPrimary||e.button!==0||spin)return
   const running=active
   halt();gesture={id:e.pointerId,x:e.clientX,n:pos,was:running,moved:false}
   film.setPointerCapture(e.pointerId)
 }
 film.onpointermove=e=>{
   if(!gesture||e.pointerId!==gesture.id)return
   let dx=e.clientX-gesture.x
   if(Math.abs(dx)<4&&!gesture.moved)return
   gesture.moved=true
   scrub(gesture.n+dx*58/film.clientWidth)
 }
 film.onpointerup=e=>{
   if(!gesture||e.pointerId!==gesture.id)return
   const g=gesture;gesture=null
   if(!g.moved&&!g.was)start()
   else sync()
 }
 film.onpointercancel=()=>{const g=gesture;gesture=null;if(g?.was&&!g.moved)start(0,true);else sync()}
 roll.innerHTML=shows.map(z=>'<article class="rxCell"><button data-index="'+z.id+'" aria-label="在倒片机上看《'+z.title+'》片段"><img loading="lazy" alt="" src="'+library(z)+'"><span>'+no(z.id+1)+'</span><b>'+z.title+'</b></button>'+
  (small?'<small>'+z.actors[0].c+' <em>'+z.actors[0].e+'</em></small>':'<a class="gMovie" href="#watch/'+z.k+'" aria-label="看《'+z.title+'》全片">▶　'+z.time+(z.rough?' · 试剪':'')+'</a>')+'</article>').join('')
 roll.onclick=e=>{
  const b=e.target.closest('button[data-index]')
  if(b)pickIndex(+b.dataset.index)
 }
 const find=()=>{
  const s=input.value.toLowerCase().trim()
  let count=0
  many('.rxCell').forEach((e,i)=>{
   const z=shows[i];e.hidden=!!s&&![z.title,...z.actors.flatMap(t=>[t.c,t.e])].join(' ').toLowerCase().includes(s)
   if(!e.hidden)count++
  })
  q('.rxHead label span').textContent=s?count+' 部':''
  q('.rxReset').hidden=count>0
 }
 input.oninput=find
 q('.rxReset').onclick=()=>{input.value='';find();input.focus()}
 function list(){
  browse.scrollIntoView({behavior:calm.matches?'instant':'smooth',block:'start'})
  browse.focus({preventScroll:true})
 }
 q('.rxList').onclick=list;q('.rxBrowse').onclick=list
 q('.rxReturn').onclick=()=>{window.scrollTo({top:0,behavior:'instant'});turn.focus({preventScroll:true})}
 if(small)document.querySelector('#rGo').onclick=list
 function visibility(){
  const at=clock()
  if(active&&anim){anim.frame=pos;anim.at=at}
  sync()
 }
 const io=new IntersectionObserver(([e])=>{
  if(shown!==e.isIntersecting){shown=e.isIntersecting;visibility()}
 })
 io.observe(page)
 on(document,'visibilitychange',visibility)
 on(calm,'change',()=>{if(calm.matches)halt();sync()})
 choose(chosen,false);sync()
 document.title='格鲁的倒片机 · 格鲁莫世界'
 clear=()=>{alive=false;img=null;free();aborter.abort();cancelAnimationFrame(request);io.disconnect();fx.close()}
}
if(!small)window.addEventListener('hashchange',mount)
mount()
})()
