

;
/* The night atlas. Coordinates use the original artwork's 915 x 610 study grid. */
;(()=>{
const memo={names:false,visits:[0,0,0,0,0,0]}
const W=915,H=610,PI=Math.PI,TAU=PI*2
const loci=[
 [177,156,342,288,'light','stage','散场后，有把椅子还热着。','shadow',3],
 [462,105,262,210,'paper','paper','一封信又往天上掉了。','snips',2],
 [744,138,313,274,'bell','wood','右手套在找左手。','found',6],
 [770,423,284,243,'wind','night','别出声。山睡着了。','pop',5],
 [403,521,369,165,'wood','river','有谁在身后多走了半步。','tide',4],
 [118,416,224,310,'water','river','线头从这儿溜走了。','lap',1]
]
const games=['月亮，借我一下','字跑了！','格鲁，别打拍子！','各响各的','还没落地','别眨眼！']
const clamp=(a,l=0,r=1)=>Math.max(l,Math.min(r,a))
const ease=n=>{n=clamp(n);return n*n*(3-2*n)}
const arc=(n,a,b,c,d)=>ease((n-a)/(b-a))-ease((n-c)/(d-c))
const random=seed=>()=>((seed=Math.imul(1664525,seed)+1013904223>>>0) /4294967296)
function path(c,xy,fill,outline,weight=1){
 c.beginPath()
 for(let i=0;i<xy.length;i+=2)c[i?'lineTo':'moveTo'](xy[i],xy[i+1])
 if(fill){c.closePath();c.fillStyle=fill;c.fill()}
 if(outline){c.strokeStyle=outline;c.lineWidth=weight;c.stroke()}
}
function pastel(c,pts,color,w,n=3,seed=3,amp=.32){
 const rand=random(seed)
 c.save(); c.lineJoin='round';c.lineCap='round';c.globalAlpha*=.77
 for(let h=0;h<n;h++){
  let line=[]
  for(let j=2;j<pts.length;j+=2){
   const len=Math.max(2,Math.floor(Math.hypot(pts[j]-pts[j-2],pts[j+1]-pts[j-1])/4))
   for(let i=0;i<=len;i++){
    if(i===0&&j>2)continue
    const t=i/len
    for(let k=0;k<2;k++)line.push(pts[j-2+k]*(1-t)+pts[j+k]*t+(rand()-.5)*w*amp)
   }
  }
  path(c,line,null,color,w*(h?.21+rand()*.32:.58))
 }
 c.restore()
}
function oval(c,x,y,w,h,col){
 c.beginPath();c.ellipse(x,y,w,h,-.086,0,TAU);c.fillStyle=col;c.fill()
}
function spark(c,x,y,r,color){
 c.save();c.translate(x,y);c.rotate(.14)
 path(c,[.3,-r,-r*.22,-r*.19,-r*.76,0,-r*.14,r*.2,0,r,r*.18,r*.19,r*.7,0,r*.16,-r*.14],color)
 c.restore()
}
/* At the end of the pier. The hill, broken star trails, reeds and banks
   are registered on one still plate at the resolution of this display. */
function cove(c,w,h,x,cy,r,deck,moon,palette){
 const {fill,ring,zig,rng}=window.GR.inkIntro.BeamInk
 const R=rng(78937), ink='#0b1830', blue='#0c2c5b', gold='#f9b229'
 const s=clamp(Math.min(w,h)/460,.79,1.5)
 const y0=Math.round(deck?deck-(deck-cy)*.35:cy+r*.89)
 const chalk=(p,z,k,j=0)=>zig(c,p,z*s,k,j||1+Math.floor(R()*777),.106)
 function disc(x,y,r,pigment){
   c.save();c.translate(x,y)
   fill(c,ring(0,0,r,r*1.01,r*.013),pigment,[-r,-r,2*r,2.05*r],-.67,7880,3,1,'#d69e53')
   c.restore()
 }
 c.save();c.lineJoin='round';c.lineCap='round'
 c.fillStyle=palette?.[0]||'#0a2854';c.fillRect(0,0,w,h)
 function hatch(x,y,dx,dy,tone,d,alpha){
  c.globalAlpha=alpha
  path(c,[x,y,x+dx*.54,y+dy*.5+R()*2,x+dx,y+dy],null,tone,d)
 }
 for(let i=0;i<w*y0/96;i++){
  let a=R()*w-20,b=R()*(y0+90),len=s*(40+R()*107)
  hatch(a,b,len,-len*(.65+R()*.25),i%2?(palette?.[1]||'#114989'):ink,s*(1+R()*7),.05+R()*.29)
  hatch(a,b,4*s,-4*s,'#85abbd',.5+s*R(),R()*.35)
 }
 c.globalAlpha=1
 for(let i=0;i<w*y0/3500;i++){
  let a=R()*w,b=R()*y0
  if(Math.hypot(a-x,b-cy)<r+9*s)continue
  if(i%12===0){
   let q=6*s+R()*3*s,pts=[]
   for(let j=0;j<=10;j++)pts.push(a+Math.cos(j*.2*PI-1.38)*q*(j%2?.4:1),b+Math.sin(j*.2*PI-1.38)*q*(j%2?.4:1))
   path(c,pts,gold);chalk(pts,1.4,'#f9bf42')
   chalk([a-q*.6,b,a+q*.5,b-q*.32],1,'#fff1bb')
  }else chalk([a,b,a+1+R()*2,b-1-R()*2],.6+R()*2.4,i%3===1?'#ffe59d':'#84acc6')
 }
 disc(x,cy,r,moon)
 const bank=y0
 for(let side of [1,-1]){
  c.save();c.translate(side>0?0:w,0);c.scale(side,1)
  const half=side>0?x:w-x,end=Math.min(w*.41,Math.max(w*.25,half-r*.7))
  // distant strokes follow the slant of the hills, not the paper grain.
  for(let l=0;l<3;l++){
   const amp=(.25-l*.064)*y0
   const base=bank-(2-l)*.037*y0
   const stop=end*(1.09-l*.085)
   for(let u=-70*s;u<stop;u+=4*s){
    const m=amp*(1-u/stop)*(.73+.33*Math.sin(11*u/end+side*.4)+R()*.35)
    let d=Math.min((stop-u),m*.58+6*s)
    const y=base-m
    chalk([u,bank+7,u+d*.5,base-m*.56,u+d,y],7+R()*5,['#0f5162','#0b3b4e','#092540'][l])
    if(R()<.74)chalk([u+d*.3,y+.63*m,u+d*.7,y+.25*m,u+d-2,y+4],.7+R()*2,['#499c91','#1a695f','#0c3e50'][l])
   }
  }
  // Repeated pairs of strokes form the hanging willow rather than a flat frame.
  let stem=Math.max(0,Math.min(w*.145,half-r*1.25))
  if(stem>32){
   for(let b=0;b<11;b++){
    let u=stem*.48+R()*34*s
    chalk([u,bank+2,u-18*s,bank*.91,u-21*s,bank*.84,u-12*s,bank*.71,u+4*s,bank*.52,u-stem*.86,-4],6+5*R(),b%6?'#0c2032':'#172e45')
    chalk([u,bank,u-18*s,bank*.91,u-21*s,bank*.84,u-12*s,bank*.71,u+4*s,bank*.52,u-stem*.86,-4],.72+R()*.64,b%2?'#ba8c54':'#618587')
   }
  }
  const canopy=Math.min(half-r*.60,w*.302)
  const leaf=(sx,sy,d,v,n,k)=>{
    c.save();c.translate(sx,sy)
    const width=R()*4*s+3*s,curve=v*(.09+.13*R())
    const edge=new Path2D()
    edge.moveTo(-width*.76,-2)
    edge.bezierCurveTo(.55*d-curve-width,.18*v,.98*d-curve*.43-width,.55*v,d,v)
    edge.bezierCurveTo(.98*d-curve*.43+width,.55*v,.55*d-curve+width,.18*v,width*.42,0)
    edge.closePath()
    c.fillStyle=['#0b665b','#0d7661','#164957','#0b5356'][n%4];c.fill(edge)
    c.lineWidth=1.8*s;c.strokeStyle=ink;c.stroke(edge)
    const mid=u=>{
      const q=1-u
      return [3*q*q*u*(.55*d-curve)+3*q*u*u*(.98*d-curve*.43)+u*u*u*d,v*(3*q*q*u*.18+3*q*u*u*.55+u*u*u)]
    }
    const arc=new Path2D()
    for(let j=0;j<=15;j++){
      const t=j/15,[a,b]=mid(t)
      arc.lineTo(a+R()*s,b)
      if(j&&j<15){
       const e=R()-.33,l=Math.min(1,t+R()*.1)
       const [m,o]=mid(l)
       c.globalAlpha=.5+.4*R()
       path(c,[a+e*width,b,m+e*width,o],null,j%2?'#5eb585':'#f5db7f',.65+R()*.8)
      }
    }
    c.globalAlpha=.83;c.lineWidth=s*(k%3?.94:1.35);c.strokeStyle=k%3?'#65ad8c':'#efd785';c.stroke(arc)
    c.restore()
  }
  if(canopy>27){
   const reach=Math.max(deck?48:76,Math.min(y0*.58,cy-r*.38))
   for(let k=0;k<3;k++){
    let cx=canopy*(k===0?.18:k===1?.52:.82), sy=-20+reach*(k===0?.32:k===1?.1:0)
    for(let j=-5;j<=5;j++)leaf(cx,sy,j*.035*canopy*2.73,reach*(.92-.086*Math.abs(j)+R()*.24)*(1-k*.172),k+j+5,j+k)
   }
  }
  c.restore()
 }
 if(deck){
  c.fillStyle='#0a2349';c.fillRect(0,y0,w,h-y0)
  for(let i=0;i<w*(h-y0)/86;i++){
   let a=R()*w-60,b=y0+R()*(h-y0),len=s*(21+R()*70)
   hatch(a,b,len,-s*R()*5,[blue,'#23519a',ink,'#172e6a','#155479'][i%5],s*(.6+R()*5),R()*.28+.1)
   hatch(a,b,3*s,-.4,'#c3d7cc',.9,R()*.25)
  }
  c.globalAlpha=1
  for(let i=0;i<w*(h-y0)/2200;i++){
   let a=R()*w-25,b=y0+R()*(h-y0),len=s*(7+R()*45)
   chalk([a,b,a+.42*len,b-1.4,a+len,b-2.6],.6+R()*1.8,i%4?'#12717b':'#659c97')
  }
  for(let i=0;i<95;i++){
   const b=y0+R()*(h-y0),a=x-r*.47+R()*r*.59,L=R()*r*.44
   chalk([a,b,a+.54*L,b+.3,a+L,b-2.5],R()*2+1,i%5?'#cb8a39':'#f9cf67')
  }
  const bh=19*s,rail=deck+3*s
  c.fillStyle=ink;c.fillRect(0,rail,w,bh+5)
  for(let k=0;k<2;k++){
   const top=rail+bh*(k*1.05-.98)
   for(let u=0;u<bh;u+=1.31)chalk([-10,top+u,.37*w,top+u+.9,w+10,top+u-1],2,k?['#672e23','#974425','#9b5333'][u%3|0]:['#db7e27','#e09035','#bc6628'][u%3|0])
   for(let j=0;j<w/9;j++){
    const a=R()*w,b=top+bh*R()
    chalk([a,b,a+R()*70,b-1.1],.6,k?'#e88c38':'#f5cd7b')
   }
   chalk([-4,top-1,w*.32,top+.7,w,top-1],2.5,ink)
  }
  for(const u of [w*.09,w*.89]){
   const y=rail+bh*1.4,r=14*s
   fill(c,'M'+(u-r)+' '+y+'h'+(r*2)+'v'+bh*3+'h'+(-r*2)+'Z',['#8b4529','#492a29','#c6864a'],[u-r,y,r*2,bh*3],-1.51,u|0,1.8,1,ink)
   fill(c,ring(u,y,r,4*s,1),['#e59e4d','#de8c3c','#f8cf7b'],[u-r,y-6*s,r*2,12*s],-.5,119,2,1,ink)
   for(let j=0;j<8;j++)chalk([u-r*1.24,y+bh*3-j*.74*s,u+r*1.26,y+bh*3-(j+1)*.74*s],1.8,j%3?blue:'#185a75')
  }
 }
 c.restore()
}
function rushes(c,w,h,limit){
 const R=random(6708)
 for(const side of [0,1]){
  c.save()
  if(side){c.translate(w,0);c.scale(-1,1)}
  for(let i=0;i<34;i++){
   let a=w*limit*R(),ht=(1-a/w/limit*.7)*h*(.07+.16*R()),b=a+(R()-.3)*ht*.85
   const al=R()*.29+.18
   const p=[a,h+12,a+(b-a)*.07-ht*al,h-ht*.38,b-ht*al*.6,h-ht*.92,b,h-ht]
   const outline=new Path2D()
   outline.moveTo(a-8,h+13)
   outline.bezierCurveTo(p[2]-12,p[3],p[4]-8,p[5],b,p[7])
   outline.bezierCurveTo(p[4]+6,p[5],p[2]+12,p[3],a+9,h+13)
   c.fillStyle=i%2?'#095451':'#103645';c.fill(outline)
   c.strokeStyle='#041b32';c.lineWidth=2.65;c.stroke(outline)
   const mid=new Path2D()
   mid.moveTo(a,h+10);mid.bezierCurveTo(...p.slice(2))
   c.lineWidth=1.4;c.strokeStyle=i%4?'#58b297':'#c8c577';c.stroke(mid)
   c.save();c.clip(outline)
   for(let j=0;j<27;j++){
    let t=R(),r=1-t,m=r*r*r*a+r*r*t*3*p[2]+3*r*t*t*p[4]+t*t*t*b+R()*10-5,o=r*r*r*(h+10)+3*r*r*t*p[3]+3*r*t*t*p[5]+t*t*t*p[7]
    path(c,[m,o,m-1+R()*4,o-6*R()],null,j%4?'#47a990':'#bdb364',1.2)
   }
   c.restore()
  }
  c.restore()
 }
}
window.GR.bank34={cove,rushes}
// The right curtain is pulled back along one cord. The empty chair
// and the left chair never translate with the fabric.
function curtain(c,u,bounce=0){
 const {fill,zig}=window.GR.inkIntro.BeamInk
 const lead=176+78*u
 c.save()
 const p='M222 97L255 89Q243 154 268 213Q'+(lead+14)+' 228 '+lead+' 215Q'+(lead+12)+' 142 222 97Z'
 fill(c,p,['#166354','#0d4840','#378066'],[170,87,101,143],-1.54,771,1.6,1,'#202d2e')
 c.clip(new Path2D(p))
 for(let j=0;j<9;j++){
  const x=lead+(263-lead)*(j+.32)/9
  zig(c,[224+j*3,90,(228+j*3)*.33+x*.67-4,154,x,221],j%3?1.73:3,['#9cc484','#102f32','#499469'][j%3],j+89,.25)
 }
 c.restore()
 if(u>.54){
  c.save();c.globalAlpha=ease((u-.54)/.37)
  c.translate(0,bounce*3.8)
  path(c,[197,194,201,191,218,191,224,193,222,200,198,200,197,194],'#942a23','#311d24',1)
  path(c,[198,192,222,193,220,196,222,199,198,198,201,195,198,192],'#edb439','#311d24',.8)
  zig(c,[215,193,215,198],1.1,'#c44428',554,.15)
  c.restore()
 }
}
function animate(c,img,i,p,forced){
 // A single local event. Nothing elsewhere on the sheet is displaced.
 const oat='#ffedc3',coal='#282329',blue='#1a448d',yellow='#f9bc35'
 const seed=13+Math.floor(p*22)%3
 function piece(pts,dx,dy,a,x,y,mask){
  if(!img.naturalWidth)return
  c.save();path(c,pts,null,null);c.closePath();c.clip();mask();c.restore()
  c.save();c.translate(x+dx,y+dy);c.rotate(a);c.translate(-x,-y);path(c,pts,null,null)
  c.closePath();c.clip();c.drawImage(img,0,0,W,H);c.restore()
 }
 function letter(x,y,s,a){
  c.save();c.translate(x,y);c.rotate(a);c.scale(s,s)
  let shape=[-14,-8,13,-9,14,7,-12,8,-14,-8]
  path(c,shape,oat);pastel(c,shape,coal,1.6,3,seed)
  pastel(c,[-13,-7,-1,2,13,-8],coal,1.4,3,seed)
  c.restore()
 }
 function wave(x,y,width,n,strength){
  c.save();c.globalAlpha=strength
  for(let k=0;k<n;k++){
   const j=k%2?1:-1,l=width*(.65+.13*k)
   pastel(c,[x-l/2,y+j*k*3,x-l*.23,y+j*k*3-1,x+l*.1,y+j*k*3+2,x+l/2,y+j*k*3],k%3?oat:blue,1.7,3,k)
  }
  c.restore()
 }
 if(i===0){
  const a=arc(p,.07,.34,.78,1),offset=a*6
  curtain(c,arc(p,.02,.39,.76,.98),arc(p,.25,.34,.35,.44)-.72*arc(p,.39,.49,.5,.66)+.29*arc(p,.61,.66,.67,.75))
  c.save();c.globalAlpha=a*.45
  for(let k=0;k<22;k++){
   const x=134+k*1.94
   pastel(c,[182+k*.18,113,x,199,x+4,208],k%5?'#ffd363':'#ffe48b',1.9,2,k,1.2)
  }
  c.globalAlpha=a*.72
  for(let k=0;k<7;k++)pastel(c,[124+k,210+k*.77,155,212+k,184-k*2,211+k*.6],yellow,1.7,3,k,.9)
  for(let j=0;j<12;j++){
   const t=(j/12+p*.72)%1
   const x=189-t*22+Math.sin(t*11+j*.7)*t*18
   oval(c,x,124+t*77,1.04,.7,'#fff5c4')
  }
  c.restore()
  c.save();c.globalAlpha=a
  for(let j=0;j<6;j++)pastel(c,[92+j*3,92,78+j*5+offset,155,89+j*3,216],j%2?'#357660':'#84b89a',2,2,j)
  c.restore()
 }else if(i===1){
  const a=ease(p*1.12),b=arc(p,.04,.13,.77,.94)
  c.save();c.globalAlpha=b
  const x=487+137*a+15*Math.sin(a*TAU),y=134-114*a-13*Math.sin(4*a)
  letter(x,y,1.04,-.12-.38*Math.sin(a*8))
  if(forced){
   const f=clamp(1.3*p-.2)
   letter(524+126*f,132-121*f,.76,-.21+.46*Math.cos(f*TAU))
  }
  c.restore()
 }else if(i===2){
  let a=arc(p,.02,.2,.71,.99),b=Math.sin(14*p)*a
  piece([800,256,807,239,800,223,800,213,807,208,814,211,820,190,837,186,855,190,865,203,862,221,847,244,844,264,819,262],-a*4+b*2,-a*(forced?6:3),b*.14,823,245,()=>{
    c.fillStyle='#edaf32';c.fillRect(792,177,87,96)
    for(let k=0;k<37;k++)pastel(c,[760+k*4,270,812+k*4,177],k%5===0?oat:k%3?'#e29e19':'#ffce47',3,3,k,1.2)
  })
  if(a>.1){
   c.save();c.globalAlpha=a
   for(let k=0;k<3;k++)pastel(c,[802+k*8,188-k*6,796+k*9,179-k*9],'#b73f26',2,3,k)
   c.restore()
  }
 }else if(i===3){
  const eyes=[[645,488],[687,454],[724,467],[772,428],[774,517],[833,494],[849,392],[886,428]]
  for(let j=0;j<eyes.length;j++){
   if(!forced&&j!==6&&j!==7)continue
   const [x,y]=eyes[j],m=j*.035,t=arc(p,m,m+.09,.64+(j%3)*.052,.82+(j%3)*.06)
   if(!t)continue
   c.save();c.translate(x,y);c.rotate(-.14)
   c.beginPath();c.ellipse(0,0,15.7,7.4,-.04,0,TAU);c.clip()
   c.beginPath();c.rect(-15,-10,31,10*t);c.rect(-15,10*(1-t),31,10*t);c.clip()
   for(let k=0;k<9;k++)pastel(c,[-17,-10+k*2.6,3,-11+k*2.6,17,-10+k*2.6],k%3?'#241f25':'#171820',5,3,k)
   for(let k=0;k<5;k++)pastel(c,[-12+4*k,5,-6+4*k,-4],k===2?'#574c4d':'#372f33',.8,2,k)
   c.restore()
   if(t>.7)pastel(c,[x-10,y-1,x-3,y+1,x+5,y,x+11,y-3],oat,1.7,2,j)
  }
  if(forced){c.save();c.globalAlpha=arc(p,.33,.4,.74,.95);spark(c,784-133*ease((p-.37)*2),314+75*ease((p-.37)*2),7,'#ffc53a');c.restore()}
 }else if(i===4){
  const a=arc(p,.01,.19,.44,.62),wet=arc(p,.44,.54,.68,1)
  wave(593-201*ease(p*2.1),553,59,4,a)
  const b=Math.sin((p-.445)*16.4)*wet
  piece([233,572,250,558,253,533,289,521,291,482,304,480,304,518,366,497,367,451,382,451,379,491,388,490,387,475,398,475,395,490,441,490,441,468,456,467,454,491,474,496,465,506,452,507,451,545,442,544,442,510,391,526,385,568,370,570,369,543,346,551,339,579,329,578,328,554,282,587,249,586],0,b*2.25,b*.042,325,545,()=>{
   c.fillStyle=oat;c.fillRect(212,437,281,148)
   for(let k=0;k<26;k++)pastel(c,[262,517+k*3,371,515+k*3,487,512+k*3],k%4?'#244384':oat,4,2,k)
  })
  piece([575,535,599,539,613,522,626,539,650,533,634,561,589,562],0,b*3,b*.15,611,551,()=>{
   for(let k=0;k<22;k++)pastel(c,[568,520+k*2.3,610,518+k*2.3,656,521+k*2.3],k%7?blue:'#d9daac',5,3,k)
  })
  wave(606,561,79,3,wet)
 }else if(i===5){
  const curl=arc(p,.05,.37,.64,.96)
  if(curl>.001){
    c.save();c.translate(2,605);c.scale(curl,curl)
    path(c,[-5,-91,9,-82,35,-44,93,8,-7,8],'#20315a')
    path(c,[0,-92,16,-76,40,-44,71,-15,94,6,-1,5],'#0e3151')
    path(c,[0,-91,19,-63,45,-40,87,1,70,-27,66,-60,69,-79,48,-72,22,-76,0,-91],oat,'#654832',1.4)
    c.beginPath();path(c,[0,-91,19,-63,45,-40,87,1,70,-27,66,-60,69,-79,48,-72,22,-76,0,-91]);c.clip()
    for(let k=0;k<29;k++)pastel(c,[k*2,-95,9+k*2,-68,45+k*1.4,-34,80,-7-k*.92],k%5?'#ebcc91':'#fff9d8',1.9,2,k,.34)
    c.restore()
  }
  let y=289+214*p,near=arc(p,.02,.19,.79,.98),x=72+38*Math.sin(p*5.7-1.55)
  c.save();c.globalAlpha=near
  const shape=[-22,-5,-4,1,5,-7,10,0,22,-5,13,10,-11,11,-22,-5]
  c.translate(x,y);c.rotate(-.11+.17*Math.sin(13*p))
  path(c,shape,oat);pastel(c,shape,coal,1.55,2,seed)
  pastel(c,[-18,-4,3,5,17,-3],coal,1.15,2,3);pastel(c,[4,-6,4,5],coal,1,2,2)
  if(forced)path(c,[10,0,21,-5,14,6],'#bd3926')
  c.restore();wave(x,y+11,53,2,near)
 }else if(i===6){
  // The cut-out piece of the moon repeatedly tries to settle back in its old place.
  const u=arc(p,.03,.29,.67,.98)
  c.save();c.globalAlpha=arc(p,0,.12,.88,1)
  for(let k=0;k<26;k++){
   const t=k/26*TAU
   let x=472+(1-u)*42,y=252-(1-u)*18-18*Math.sin(u*PI)
   pastel(c,[x,y,x+11*Math.cos(t),y+11*Math.sin(t)],k%3?'#e74721':'#fe763f',3,2,k)
  }
  c.restore()
 }
}
window.GR.rooms.map=(el,param,G)=>{
 const Hmap='work/18/格鲁莫世界/assets/map.webp'
 const icon=k=>G.icon(k),go=(to)=>G.go(to),title='夜游图'
 const areas=G.zones.map(([name],i)=>{
  const [x,y,w,h]=loci[i]
  return '<button type="button" class="am-area" data-area="'+i+'" aria-label="'+name+'" style="left:'+x/W*100+'%;top:'+y/H*100+'%;width:'+w/W*100+'%;height:'+h/H*100+'%"><span>'+name+'</span></button>'
 }).join('')
 el.innerHTML=`<div class="am-well">
  <canvas class="am-night" aria-hidden="true"></canvas>
  <div class="am-frame" role="region" aria-label="手绘夜游图。可拖动地图、双指缩放，用 Tab 选择地点">
   <canvas class="am-actor living33" aria-hidden="true"></canvas>
   <button type="button" class="am-sky" aria-label="跟格鲁去幕布林"></button>
   <div class="am-window">
   <div class="am-stage">
    <div class="am-leaf">
     <img alt="幕布林的两把椅子，朝天的信，金色山坡，睁着眼睛的山，码头和白纸河" draggable="false" src="art/map.webp" width="920" height="613" fetchpriority="high">
     <img class="am-hi" alt="" draggable="false">
     <canvas class="am-motion" aria-hidden="true"></canvas>
     <i class="am-crease" aria-hidden="true"></i>
     <div class="am-sign" aria-hidden="true">${title}</div>
    </div>
    ${areas}
    <button type="button" class="am-moon" aria-label="碰一下缺了一口的月亮" data-area="6"></button>
   </div>
   </div>
   <canvas class="am-grip" aria-hidden="true"></canvas>
  </div>
  <div class="am-tools">
   <button class="am-minus" aria-label="缩小地图">${icon('minus')}</button>
   <button class="am-plus" aria-label="放大地图">${icon('plus')}</button>
   <button class="am-reset" aria-label="回到全图">${icon('fold')}<span>全图</span></button>
   <button class="am-names" aria-pressed="false">显示地名</button>
   <button class="am-index35" aria-label="地点列表" aria-haspopup="dialog">${icon('list')}</button>
  </div>
  <dialog class="am-register35" aria-label="地点列表">
   <header><h2>夜游图</h2><button aria-label="收起地点列表">${icon('close')}</button></header>
   <nav aria-label="按地点浏览">${G.zones.map(([name],i)=>'<button data-place="'+i+'">'+name+icon('next')+'</button>').join('')}</nav>
  </dialog>
  <div class="am-clue" hidden>
   <button class="am-read" aria-label="展开地点手记"><b></b><span></span><i>故事和放映${icon('next')}</i></button>
   <div class="am-peers35" role="group" aria-label="这里的居民"></div>
   <button class="am-leave" aria-label="回到刚才的地图">${icon('close')}</button>
  </div>
  <div class="am-page" hidden>
    <h2 id="am-where"></h2>
    <section role="region" class="am-scroll" tabindex="0" aria-labelledby="am-where"></section>
    <button class="am-kicker35" hidden><span>往下翻</span>${icon('fold')}</button>
    <button class="am-shut" aria-label="收起手记，回到地图">${icon('close')}</button>
  </div>
  <div class="am-announce" aria-live="polite"></div>
 </div>`
 const $=s=>el.querySelector(s), on=[],hooks=(target,name,fn,options)=>{target.addEventListener(name,fn,options);on.push(()=>target.removeEventListener(name,fn,options))}
 const well=$('.am-well'),layer=$('.am-frame'),sheet=$('.am-stage'),head=$('.am-sky'),clue=$('.am-clue'),drawer=$('.am-page'),tools=$('.am-tools'),motion=$('.am-motion'),ctx=motion.getContext('2d'),img=$('.am-leaf img'),large=$('.am-hi'),places=[...el.querySelectorAll('[data-area]')]
 let life=true,w=0,h=0,width=0,baseY=0,baseX=0,scale=1,tx=0,ty=0,animation=0,pinned=-1,prior=null,episode=null,alarm=0,timer=0,upgraded=false,lastPlay=-1,grace=0,restoreFocus=false,reference=null,rotating=false
 let dragging=false,pinch=null,single=null,ignoreClick=0,spots=new Map()
 let restoreChild35=null
 const register=$('.am-register35'),peers=$('.am-peers35'),book=$('.am-scroll'),kicker=$('.am-kicker35')
 const now=()=>performance.now(),visible=()=>life&&!el.hidden&&!document.hidden&&!document.querySelector('dialog[open]')
 const page=()=>!drawer.hidden
 const cue=(kind,p=1,f=.65)=>G.tone(kind,p,f)
 const note=text=>{$('.am-announce').textContent=text}
 const applyNames=()=>{
   well.classList.toggle('am-named',memo.names)
   $('.am-names').textContent=memo.names?'收起地名':'显示地名'
   $('.am-names').setAttribute('aria-pressed',String(memo.names))
 }
 const I=G.inkIntro, ger=I.BeamBlack.make(),front=$('.am-grip'),grip=front.getContext('2d')
 const pane=$('.am-window'), begin=now()
 let seen=G.reduced||/^[1-6]$/.test(param),age0=0,closing=0,exitTimer,watch,drawTime=-1,handStamp=-1,eyeX=.2,eyeY=.88
 let top=0,s=1,lastRatio=0
 function foldPose(t){
  // Two independent hinges keep a small delay between the leaves. On
  // putting the map away a cuff catches the right leaf for half a beat.
  const phase=(a,b)=>ease((t-a)/(b-a))
  const raise=phase(0,570),f=phase(404,1030),g=phase(478,1120)+(closing?.097*arc(t,290,356,402,505):0)
  const breath=phase(1050,1810)
  const lift=arc(t,315,760,903,1610)
  const straighten=arc(t,1330,1500,1500,1780)
  const low=.33*(1-raise)+.41*arc(t,435,846,1075,1590)
  const minEdge=1/6, left=minEdge+Math.max(0,-Math.cos(f*PI))/3,right=minEdge+Math.max(0,-Math.cos(g*PI))/3
  const xx=baseX+width*(-.034*(1-raise)+.006*straighten)
  const yy=top+width*(.286*(1-raise)-.119*lift+.009*straighten)
  const hgt=width*(1/3+phase(357,721)/3)
  return {xx,yy,f,g,left,right,low,hgt,lift,breath,raise}
 }
 function unfold(c,p){
  // Always draw the centre panel first. Negative cosine shows the
  // verso. A narrow dark crease survives the transition to the real sheet.
  const {xx,yy,hgt,f,g}=p,ww=width/3,hh=width*2/3
  const pic=large.naturalWidth?large:img
  c.save();c.translate(xx,yy)
  function part(i,u){
   const k=i===1?1:-Math.cos(PI*u)
   if(Math.abs(k)<.001)return
   c.save()
   c.translate(i===2?ww/2:-ww/2,0)
   c.transform(k,Math.sin(PI*u)*(i===2?-.062:.044),0,1,0,0)
   const a=i===0?-ww:0
   c.beginPath();c.rect(a,0,ww+.5,hgt);c.clip()
   c.fillStyle='#fff0cd';c.fillRect(a,0,ww+.5,hgt)
   if(k>=0&&pic.naturalWidth)c.drawImage(pic,pic.naturalWidth*i/3,0,pic.naturalWidth/3,pic.naturalHeight,a,0,ww+.5,hh)
   if(k<0){
    c.translate(a,0);c.scale(ww/300,ww/300)
    for(let j=0;j<100;j++){
     let x=j*37%300,y=j*71%630
     pastel(c,[x-68,y+31,x,y],j%4?'#f9dfad':'#ecd19b',2.8,2,j)
    }
    for(let j=0;j<3;j++)pastel(c,[63,160+j*7,71,134+j*4,111,123,180,131,228,114],j%2?'#db9445':'#d4aa6c',3,3,j)
    oval(c,143,116,31,32,'#dd4529');oval(c,120,98,12,12,'#ffedc3')
    c.scale(300/ww,300/ww);c.translate(-a,0)
   }
   c.fillStyle='rgba(85,49,24,'+(Math.sin(PI*u)*.19)+')';c.fillRect(a,0,ww,hgt)
   pastel(c,[a+1,1,a+1,hgt-2,a+ww-.5,hgt-.8,a+ww-.5,0],'#b2875d',.96,2,41)
   // The centre retains the two existing folds on its printed side.
   if(k>0&&i===1){
     c.save();c.globalAlpha=.43
     for(const x of [a+1.4,a+ww-1.1])pastel(c,[x,0,x+1.2,hgt*.52,x,hgt],'#a58254',2,3,173)
     c.restore()
   }
   c.restore()
  }
  part(1,1);part(2,g);part(0,f)
  c.restore()
 }
 function skip(){
  if(closing){clearTimeout(exitTimer);closing=0;well.classList.add('am-folding')}
  if(!seen||well.classList.contains('am-folding')){
   seen=true;well.classList.remove('am-folding');pane.style.removeProperty('transform');drawTime=-1
  }
 }
 function watchPlace(i){
   const [x,y]=loci[i]||[464,246]
   watch=[x/W-.5,y/H*2/3,now()+3800]
 }
 function performance34(c,w,h,t){
  if(!width||!life||h===0||w===0)return
  if(!seen&&!img.naturalWidth&&t-begin<640)age0=t
  if(!age0)age0=t
  if(!closing&&(G.reduced||t-age0>2040))skip()
  const ms=closing?1820-clamp((t-closing)/860)*1820:seen?1820:Math.max(0,t-age0-220)
  const p=foldPose(ms),H=width*1.123
  const y=top+.575*H
  const dx=watch&&t<watch[2]?watch[0]:pinned>=0?loci[pinned][0]/W-.5:0
  const dy=watch&&t<watch[2]?watch[1]:pinned>=0?loci[pinned][1]/610*2/3:.075
  const to=G.look((dx-.057)*width,Math.max(dy+.082,.02)*width)
  const look=p.breath<.74?[.48*(1-p.raise)-.45*arc(ms,395,640,640,780)+.49*arc(ms,721,929,1010,1330),.88]:to
  const blink=G.reduced?0:Math.max(0,1-Math.abs((t-begin)%5100-3810)/104)
  const gaze=G.reduced||drawTime<0?1:Math.min(1,(t-drawTime)/103)
  eyeX+=gaze*(look[0]-eyeX);eyeY+=gaze*(look[1]-eyeY)
  let lean=G.reduced?0:-.083*(1-p.raise)+.025*arc(ms,1200,1510,1550,1820)
  const palmY=p.yy+width*.061
  const roll=u=>Math.sin(PI*u)*ease((u-.47)*5)
  const pose={far:[p.xx-width*p.left+width*.015,palmY-.01467*width*roll(p.f)],near:[p.xx+width*p.right-width*.015,palmY-.02067*width*roll(p.g)],lean,low:p.low,gaze:[eyeX,eyeY],blink}
  const clock=G.reduced?0:t/1000
  ger.draw(c,baseX,y,H,clock,pose)
  const unfolded=seen&&!closing
  if(!unfolded){
   well.classList.toggle('am-folding',ms<1120)
   pane.style.transform=ms>=1120?'translate3d(calc(-50% + '+(p.xx-baseX)+'px),'+(p.yy-top)+'px,0)':''
  }
  if(!unfolded&&ms<1120){
   // A short line of raised nap is the mouth of the pocket. As the
   // folded paper rises the lower half disappears behind this lip.
   const pocket=top+width*.468
   c.save();c.beginPath();c.rect(0,0,w,pocket+width*.61*ease((ms-358)/148));c.clip()
   unfold(c,p);c.restore()
   if(ms<530){
    c.save();c.globalAlpha=1-ease((ms-374)/147)
    for(let i=0;i<15;i++){
     let y=pocket+width*(.001*i+.004*Math.sin(i))
     pastel(c,[baseX-.225*width,y,baseX-.035*width,y+.008*width,baseX+.146*width,y-.007*width],i%8?'#181b17':'#6b5d42',width*.005,2,i)
    }
    c.restore()
   }
  }
  // Paint the folding arms behind the sheet. Only the rolled furry tips 
  // wrap over its edge. The same endpoints drive both passes.
  const stamp=G.reduced?0:Math.floor(t*.007)
  if(handStamp!==stamp||!unfolded||drawTime<0){
   grip.setTransform(s,0,0,s,0,0);grip.clearRect(0,0,w,h)
   for(const [side,[a,b]] of [[-1,pose.far],[1,pose.near]]){
    grip.save()
    const d=width*.092
    grip.translate(a,b);grip.scale(-side,1)
    grip.scale(d/66,d/66)
    const pad='M-44 4C-43 -28 -28 -40 -11 -40Q11 -38 27 -23Q46 -6 42 12Q39 35 10 29C-9 23 -24 31 -36 24Z'
    const {fill,zig,rng}=I.BeamInk
    fill(grip,pad,['#171919','#131615','#342e28'],[-45,-41,89,76],.69,467,1.65,1,'#161517')
    grip.clip(new Path2D(pad))
    const R=rng(181)
    for(let j=0;j<130;j++){
      let x=R()*97-67,y=R()*79-52,L=8+27*R(),a=(j+stamp)%4
      zig(grip,[x,y,x+L*.49,y+L*.16,x+L,y+L*.57],1.25+R()*.63,j%8===2?'#453930':j%4?'#151715':'#2c2b25',j+1,.14)
      if(j%2&&(j%5||a!==3))zig(grip,[x,y,x+R()*5+1,y+2],.7+R()*.56,j%3?'#a99c77':'#f6e0b2',j+12,.16)
    }
    grip.restore()
   }
   handStamp=stamp
  }
  drawTime=t
 }
 hooks(img,'error',()=>{if(!upgraded)loadLarge()})
 hooks(layer,'pointermove',e=>{
   if(e.pointerType==='mouse'&&!spots.size&&pinned<0&&!G.reduced){
     const box=pane.getBoundingClientRect()
     watch=[(e.clientX-box.left)/width-.5,(e.clientY-box.top)/width,now()+2300]
   }
 })
 head.onclick=ev=>{if(!ev.detail||now()>ignoreClick){skip();pin(0,{keyboard:!ev.detail})}}
 hooks(well,'pointerdown',skip,{capture:true})
 hooks(well,'focusin',skip)
 hooks(well,'wheel',skip,{capture:true,passive:true})
 function loadLarge(){
  if(upgraded||!life)return
  upgraded=true;large.src=Hmap
 }
 hooks(large,'load',()=>{large.style.opacity=1})
 function draw(){
  const xx=tx+width*(1-scale)*.5,yy=ty+width*(1-scale)/3
  sheet.style.transform='translate3d('+xx+'px,'+yy+'px,0)'
  sheet.style.width=width*scale+'px';sheet.style.height=width*scale*2/3+'px'
  sheet.style.setProperty('--am-dim',1)
  
  $('.am-minus').disabled=scale<=1.002
  $('.am-plus').disabled=scale>=4.48
  well.classList.toggle('am-away',scale>1.13)
  if(scale>1.15||width*(window.devicePixelRatio||1)>1100)loadLarge()
 }
 function bound(s,dx,dy){
  s=clamp(s,1,4.5)
  const A=(s-1)*width/2,B=A*2/3
  return [s,clamp(dx,-A,A),clamp(dy,-B,B)]
 }
 function stopMotion(){
  cancelAnimationFrame(animation);animation=0
 }
 function setView(s,dx,dy,duration=0){
  const end=bound(s,dx,dy),start=[scale,tx,ty]
  stopMotion()
  if(!duration||G.reduced){[scale,tx,ty]=end;draw();return}
  const t0=now()
  function change(t){
   const v=ease((t-t0)/duration)
   ;[scale,tx,ty]=start.map((a,i)=>a+(end[i]-a)*v)
   draw()
   animation=v<1?requestAnimationFrame(change):0
  }
  animation=requestAnimationFrame(change)
 }
 function align(i,ms){
   const [cx,cy]=loci[i],z=width<430?2.23:1.91
   const x=(.5-cx/W)*width*z,y=(.5-cy/H)*width*z*2/3
   setView(z,x,y,ms)
 }
 function layout(){
  const oldWidth=width
  const box=well.getBoundingClientRect()
  if(!box.width||!box.height)return
  if(w===box.width&&h===box.height&&lastRatio===devicePixelRatio)return
  w=box.width;h=box.height;lastRatio=devicePixelRatio
  const land=h<535&&w>h,tall=w/h<1.2,wide=!land&&!tall&&w>=785
  const ui=land?17:wide?Math.min(h*.137,130):clamp(.185*h,130,166),ceil=Math.min(h*.084,69)
  const side=wide?clamp(w*.308,269,460):0
  width=Math.min(w*.906,(h-ui-ceil)/1.18,wide?w-side-56:land?w*.54:w)
  baseX=w/2
  top=(h-ceil-ui-width*1.18)*.56+ceil+width*.505
  baseY=top+width/3
  s=Math.min(2,devicePixelRatio||1,2100/Math.max(w,h))
  front.width=Math.round(w*s);front.height=Math.round(h*s)
  handStamp=-1
  well.classList.toggle('am-tall',tall)
  well.classList.toggle('am-wide',wide)
  well.classList.toggle('am-flat',land)
  Object.assign(head.style,{left:baseX+'px',top:(top-width*.422)+'px',width:width*.575+'px',height:width*.395+'px'})
  pane.style.width=sheet.style.width=width+'px'
  pane.style.height=sheet.style.height=width*2/3+'px'
  const ax=top+width*2/3
  well.style.setProperty('--am-axis',baseY+'px')
  well.style.setProperty('--am-top',top+'px')
  well.style.setProperty('--am-hw',width+'px')
  well.style.setProperty('--am-limit',Math.max(ax+28,Math.min(h-78,ax+43))+'px')
  well.style.setProperty('--am-name',clamp(width*.033,15,23)+'px')
  well.style.setProperty('--am-writing',width*.063+'px')
  well.style.setProperty('--am-travel',wide?(-side*.5-4)+'px':'0px')
  well.style.setProperty('--am-side',side+'px')
  const can=$('.am-night'),r=Math.min(1.5,devicePixelRatio||1,1920/Math.max(w,h))
  can.width=Math.round(w*r);can.height=Math.round(h*r)
  const c=can.getContext('2d');c.scale(r,r)
  cove(c,w,h,baseX-width*.044,top-width*.073,width*.359,ax+4,['#ffbd3b','#e78627','#ffe390'])
  if(w>1050&&h>=570){
   const X=baseX-width*.67,Y=ax-3,q=width*.00126
   c.save();c.translate(X,Y);c.scale(q,q)
   for(let k=0;k<18;k++){
    const d=k*PI*.103+.19
    pastel(c,[91*Math.cos(d),-80+94*Math.sin(d),116*Math.cos(d),-80+114*Math.sin(d)],'#f8aa36',3.5,2,k)
   }
   I.BeamLight.make().lamp(c,0,0,0,{paper:false});c.restore()
  }
  rushes(c,w,h,.23)
  well.style.setProperty('--am-shelf35',ax+'px')
  const factor=Math.min(1.86,Math.max(1,((window.devicePixelRatio||1)*width/W)))
  motion.width=Math.round(W*factor);motion.height=Math.round(H*factor)
  ctx.setTransform(motion.width/W,0,0,motion.height/H,0,0);curtain(ctx,0)
  if(oldWidth&&prior){prior[1]*=width/oldWidth;prior[2]*=width/oldWidth}
  if(oldWidth)setView(scale,tx*width/oldWidth,ty*width/oldWidth)
  else setView(1,0,0)
 }
 const fit=new ResizeObserver(()=>{if(life&&!rotating){rotating=true;requestAnimationFrame(()=>{rotating=false;if(life)layout()})}})
 fit.observe(well)
 function idle(delay=3100){
  clearTimeout(alarm)
  if(!life||G.reduced)return
  alarm=setTimeout(()=>{
   if(!visible()||page()||pinned>=0||spots.size||animation||!img.naturalWidth){idle(2700);return}
   const pool=[0,1,2,3,4,5].filter(i=>{
    const r=places[i].getBoundingClientRect()
    return r.left<w&&r.right>0&&r.top<h&&r.bottom>0&&i!==lastPlay
   })
   const i=pool[Math.floor(Math.random()*pool.length)]
   if(i==null){idle();return}
   lastPlay=i
   play(i,false)
  },delay)
 }
 function hush(){
  clearTimeout(timer);clearTimeout(alarm);episode=null;ctx.clearRect(0,0,W,H);curtain(ctx,0)
 }
 function play(i,force){
   if(!life||(!force&&G.reduced))return
   if(force)watchPlace(i)
   hush()
   const start=now(),length=G.reduced?550:[2380,1800,1390,1790,1960,2460,1640][i]
   episode={i,start,force}
   if(force){
     cue(loci[i]?.[4]||'light',i===5?.83:1)
     if(i===4)setTimeout(()=>{if(visible()&&episode?.start===start&&pinned===4)cue('step',.83,.55)},448)
   }
   const tick=()=>{
    if(!life)return
    const p=(now()-start)/length
    ctx.clearRect(0,0,W,H)
    if(p>1||!visible()) {curtain(ctx,0);episode=null;idle(2300+Math.random()*3100);return}
    if(i!==0)curtain(ctx,0)
    animate(ctx,large.naturalWidth?large:img,i,G.reduced?.44:p,force)
    if(G.reduced)timer=setTimeout(tick,600)
    else timer=setTimeout(tick,force?54:90)
   }
   tick()
 }
 function closePlace(restore=true){
   restoreChild35=null
   if(pinned<0)return false
   const was=pinned
   drawer.hidden=true;well.classList.remove('am-detail','am-inside')
   layer.inert=false;clue.hidden=true;tools.hidden=false
   hush();pinned=-1;places[was].removeAttribute('aria-current');peers.replaceChildren()
   if(restore&&prior)setView(...prior,460)
   prior=null;G.set('map');G.ambient('night');idle()
   if(restoreFocus||clue.contains(document.activeElement))places[was].focus({preventScroll:true})
   restoreFocus=false
   return true
 }
 function pin(i,opts={}){
   restoreChild35=null
   skip()
   if(i===6){play(i,true);return}
   if(pinned===i){details();return}
   if(pinned<0)prior=[scale,tx,ty]
   restoreFocus=!!opts.keyboard
   if(pinned>=0)places[pinned].removeAttribute('aria-current')
   pinned=i;places[i].setAttribute('aria-current','location');G.set('map/'+(i+1))
   memo.visits[i]++
   G.ambient(loci[i][5])
   const z=G.zones[i]
   $('.am-read b').textContent=z[0]
   $('.am-read span').textContent=i===0||memo.visits[i]>1?loci[i][6]:z[4]
   $('.am-read').setAttribute('aria-label',z[0]+'，'+$('.am-read span').textContent+' 展开故事和放映')
   const residents=G.cast.filter(w=>w.place===z[0])
   peers.replaceChildren(...residents.map(w=>{
    const button=G.button('',()=>go('cast/'+w.id))
    button.dataset.peer=w.id
    button.setAttribute('aria-label','认识'+w.cn)
    button.innerHTML='<img alt="" src="'+G.actor(w.id)+'"><span>'+w.cn+'</span>'
    return button
   }))
   peers.scrollLeft=0
   note(z[0]+'。'+$('.am-read span').textContent)
   well.classList.add('am-inside')
   tools.hidden=true;clue.hidden=false
   align(i,opts.instant?0:620)
   play(i,true)
   if(opts.keyboard)$('.am-read').focus({preventScroll:true})
 }
 function details(){
   if(pinned<0)return
   const i=pinned,[name,id,,,,intro]=G.zones[i]
   const people=G.cast.filter(p=>p.place===name)
   const home='work/27/格鲁莫世界/index.html#atlas/'+id
   const titles=G.films.filter(f=>f.actors.some(k=>people.some(v=>v.id===k)))
   titles.sort((a,b)=>(b.id===loci[i][7])-(a.id===loci[i][7])||b.actors.filter(k=>people.some(v=>v.id===k)).length-a.actors.filter(k=>people.some(v=>v.id===k)).length)
   const game=loci[i][8],a=$('.am-scroll')
   $('#am-where').textContent=name
   a.innerHTML='<p>'+intro+'</p><div class="am-faces">'+
    people.map(p=>'<button data-who="'+p.id+'" aria-label="认识'+p.cn+'"><img src="'+G.actor(p.id)+'" alt="">'+p.cn+'</button>').join('')+
    '</div><h3>这里的故事</h3><div class="am-tales">'+people.map(p=>'<a href="#shelf/'+p.id+'">'+p.title+'</a>').join('')+
    '</div><h3>放映</h3><div class="am-films">'+titles.map(f=>'<a href="#shows/'+f.id+'">'+f.title+'</a>').join('')+
    '</div><h3>玩一场</h3><a href="#play/'+game+'">'+games[game-1]+'</a><div class="am-end"><a href="'+home+'">翻看地点原册</a><button class="am-share">分享此地</button></div>'
   a.querySelectorAll('[data-who]').forEach(b=>b.onclick=()=>G.detail(+b.dataset.who))
   $('.am-share').onclick=()=>G.share('map/'+(i+1),name)
   drawer.classList.remove('am-west')
   cue('paper');well.classList.add('am-detail')
   drawer.hidden=false;clue.hidden=true;layer.inert=true
   a.scrollTop=0;measureBook();$('.am-shut').focus({preventScroll:true})
   requestAnimationFrame(()=>{if(life&&page())measureBook()})
 }
 // Keep the deckle outside the reading frame. The fold prompt stays in its own
 // margin, never on top of the last line. Use actual row positions, not a line estimate.
 function measureBook(){
   if(!life||!page())return
   book.style.removeProperty('--rowgap35')
   const y=book.getBoundingClientRect().top,max=book.clientHeight
   let trim=0
   for(const line of book.querySelectorAll('p, h3, .am-faces button, .am-tales a, .am-films a, .am-end, .am-scroll > a')){
     const rect=line.getBoundingClientRect(),a=rect.top-y+book.scrollTop,b=rect.bottom-y+book.scrollTop
     if(a<max&&b>max&&max-a<max*.27)trim=Math.max(trim,max-a+4)
   }
   if(trim)book.style.setProperty('--rowgap35',Math.ceil(trim)+'px')
   markBook()
 }
 function markBook(){
  if(!life||!page())return
  const end=book.scrollHeight-book.clientHeight-book.scrollTop<=5
  if(!end&&book.scrollHeight>book.clientHeight)kicker.hidden=false
  if(end&&book.scrollTop<3)kicker.hidden=true
  if(kicker.classList.contains('atEnd35')!==end){
   kicker.classList.toggle('atEnd35',end)
   kicker.querySelector('span').textContent=end?'回到页首':'往下翻'
  }
 }
 hooks(book,'scroll',markBook,{passive:true})
 const fitSheet=new ResizeObserver(()=>{if(life&&page())measureBook()});fitSheet.observe(drawer)
 hooks(kicker,'click',()=>{
   const end=kicker.classList.contains('atEnd35')
   book.scrollTo({top:end?0:book.scrollTop+Math.max(92,book.clientHeight-46),behavior:G.reduced?'instant':'smooth'})
 })
 hooks($('.am-index35'),'click',()=>{register.showModal();register.querySelector('nav button').focus({preventScroll:true})})
 hooks(register,'click',e=>{
  const n=e.target.closest('[data-place]')
  if(n){register.close();pin(+n.dataset.place,{keyboard:!e.detail});return}
  if(e.target.closest('header button')||e.target===register)register.close()
 })
 function leave(){
   if(register.open){register.close();return true}
   if(page()){
    drawer.hidden=true;clue.hidden=false;layer.inert=false
    well.classList.remove('am-detail')
    if(restoreFocus||document.activeElement===document.body)$('.am-read').focus({preventScroll:true})
    cue('paper',.91)
    return true
   }
   if(closePlace())return true
   if(closing||G.reduced||!seen)return false
   closing=now();stopMotion();hush();setView(1,0,0,172)
   cue("paper",.8);exitTimer=setTimeout(()=>{if(!life)return;if(visible())G.back();else skip()},882)
   return true
 }
 G.localBack=leave
 $('.am-read').onclick=details;$('.am-shut').onclick=leave;$('.am-leave').onclick=leave
 $('.am-names').onclick=()=>{memo.names=!memo.names;applyNames();cue('paper')}
 function resizeCam(s,x,y,ms=0,from=scale,oldX=tx,oldY=ty){
   const to=clamp(s,1,4.5),f=to/from
   setView(to,x-baseX-(x-baseX-oldX)*f,y-baseY-(y-baseY-oldY)*f,ms)
 }
 $('.am-plus').onclick=()=>{resizeCam(scale*1.5,baseX,baseY,255);cue('paper',1.14)}
 $('.am-minus').onclick=()=>{resizeCam(scale/1.5,baseX,baseY,255);cue('paper',.84)}
 $('.am-reset').onclick=()=>{setView(1,0,0,370);cue('paper')}
 places.forEach((b,i)=>{
  b.addEventListener('click',ev=>{
   if(!life||page()||(ev.detail&&now()<ignoreClick))return
   pin(i,{keyboard:ev.detail===0})
  })
  b.onpointerenter=e=>{
   if(e.pointerType!=='mouse'||spots.size||page()||pinned>=0||animation||G.reduced)return
   if(now()-grace>900){grace=now();play(i,false)}
  }
  b.onfocus=()=>{
    if(!b.matches(':focus-visible')||page()||pinned===i||spots.size)return
    watchPlace(i)
    if(scale<1.1)return
    if(pinned>=0){restoreFocus=false;closePlace(false)}
    const r=b.getBoundingClientRect(),m=pane.getBoundingClientRect()
    const x=(r.left+r.right)/2,y=(r.top+r.bottom)/2
    if(x<m.left+19||x>m.right-19||y<m.top+19||y>m.bottom-19){
      const [cx,cy]=loci[i]||[457,264]
      setView(scale,(.5-cx/W)*width*scale,(.5-cy/H)*width*scale*2/3,180)
    }
  }
 })
 function point(e){
  const rect=layer.getBoundingClientRect()
  return {x:e.clientX-rect.left,y:e.clientY-rect.top}
 }
 function duo(){
   const [a,b]=[...spots.values()]
   return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))}
 }
 hooks(layer,'pointerdown',e=>{
   if(page()||e.button!==0||spots.size>=2)return
   const p=point(e)
   if(!spots.size){
    dragging=false;ignoreClick=0;single={...p,tx,ty,target:e.target.closest('[data-area]')};stopMotion()
   }
   spots.set(e.pointerId,p)
   const target=e.target.closest('[data-area],.am-sky')||layer
   try{target.setPointerCapture(e.pointerId)}catch{}
   if(spots.size===2){
    dragging=true;pinch={...duo(),tx,ty,scale}
    if(pinned>=0)closePlace(false)
   }
 })
 hooks(layer,'pointermove',e=>{
   if(!spots.has(e.pointerId))return
   const pos=point(e);spots.set(e.pointerId,pos)
   if(spots.size>1&&pinch){
     const p=duo(),s=clamp(pinch.scale*p.d/pinch.d,1,4.5)
     setView(s,p.x-baseX-(pinch.x-baseX-pinch.tx)*s/pinch.scale,p.y-baseY-(pinch.y-baseY-pinch.ty)*s/pinch.scale)
   }else if(single){
     const dx=pos.x-single.x,dy=pos.y-single.y
     if(!dragging&&Math.hypot(dx,dy)>7){
       dragging=true
       if(scale<1.03)single.lift=true
       if(pinned>=0)closePlace(false)
     }
     if(dragging){
      layer.classList.add('am-drag')
      const z=single.lift?1+.58*ease(Math.hypot(dx,dy)/Math.min(180,width*.32)):scale
      setView(z,single.tx+dx,single.ty+dy)
     }
   }
 })
 function release(e){
  if(!spots.has(e.pointerId))return
  const spot=single?.target,shortTap=spot&&spots.size===1&&!dragging&&e.type==='pointerup'&&e.pointerType==='touch'
  spots.delete(e.pointerId)
  if(dragging||e.type==='pointercancel')ignoreClick=now()+130
  if(spots.size===1){single={...[...spots.values()][0],tx,ty};pinch=null}
  else {single=null;dragging=false;pinch=null;layer.classList.remove('am-drag')}
  // After panning, touch browsers can withhold the very next synthetic click.
  if(shortTap){ignoreClick=now()+490;pin(+spot.dataset.area)}
 }
 hooks(layer,'pointerup',release);hooks(layer,'pointercancel',release);hooks(layer,'lostpointercapture',release)
 hooks(layer,'click',e=>{
   if(now()<ignoreClick||e.target.closest('[data-area],.am-sky'))return
   if(pinned>=0){leave();return}
   if(!e.target.closest('.am-window'))return
   const pos=point(e)
   if(scale<1.005)resizeCam(1.55,pos.x,pos.y,355)
 })
 hooks(layer,'wheel',e=>{
   if(page())return
   e.preventDefault()
   if(pinned>=0)closePlace(false)
   const {x,y}=point(e)
   resizeCam(scale*Math.exp(-clamp(e.deltaY*(e.deltaMode===1?14:1),-280,280)*.0025),x,y)
 },{passive:false})
 hooks(document,'keydown',e=>{
  if(e.defaultPrevented||e.isComposing||document.querySelector('dialog[open]')||page()||!life||e.altKey||e.ctrlKey||e.metaKey)return
  if(!['+','-','=','0','ArrowDown','ArrowUp','ArrowLeft','ArrowRight'].includes(e.key))return
  if(pinned>=0)closePlace(false)
  e.preventDefault()
  const dx=(e.key==='ArrowLeft'?1:e.key==='ArrowRight'?-1:0)
  const dy=(e.key==='ArrowUp'?1:e.key==='ArrowDown'?-1:0)
  if(dx||dy){setView(Math.max(1.55,scale),tx+dx*width*.13,ty+dy*width*.13,160);return}
  if(e.key==='0')$('.am-reset').click()
  else $(e.key==='-'?'.am-minus':'.am-plus').click()
 })
 // A keyboard visitor following a resident or a title should come back to that line.
 hooks(well,'click',e=>{
  const link=e.target.closest('[data-peer],.am-scroll a')
  if(!link)return
  restoreFocus=e.detail===0
  restoreChild35=link.dataset.peer?{peer:link.dataset.peer}:{href:link.getAttribute('href')}
 },{capture:true})
 hooks(well,'click',e=>{if(page()&&now()>=ignoreClick&&!drawer.contains(e.target)&&!clue.contains(e.target))leave()})
 hooks(window,'gr-settings',()=>{well.classList.toggle('am-still',G.reduced);if(G.reduced)skip();if(G.reduced){hush();if(pinned>=0)align(pinned,0)}else idle()})
 hooks(document,'visibilitychange',()=>{if(!visible()){hush();if(closing)skip()}else idle()})
 well.classList.toggle('am-still',G.reduced)
 well.classList.toggle("am-folding",!seen)
 applyNames();layout()
 const stopGer=G.nursery(layer,performance34,24)
 G.ambient('night')
 if(/^[1-6]$/.test(param)){
  const resume=memo.resume,i=+param-1
  if(resume?.pin===i){
    if(resume.prior)setView(resume.prior[0],resume.prior[1]*width,resume.prior[2]*width)
    memo.visits[i]--
    pin(i,{instant:true})
    setView(resume.val[0],resume.val[1]*width,resume.val[2]*width)
    if(resume.open){
      details()
      $('.am-scroll').scrollTop=resume.scroll
      requestAnimationFrame(()=>{if(life&&page())$('.am-scroll').scrollTop=resume.scroll})
    }
    restoreFocus=!!resume.focus
    restoreChild35=resume.child
    if(restoreFocus){
     const target=resume.open
      ? [...book.querySelectorAll('a')].find(a=>a.getAttribute('href')===resume.child?.href)
      : [...peers.querySelectorAll('[data-peer]')].find(b=>b.dataset.peer===resume.child?.peer)
     ;(target||$(resume.open?'.am-shut':'.am-read')).focus({preventScroll:true})
    }
  }else pin(i,{instant:true})
 }else idle(2200)
 return ()=>{
   if(pinned>=0)memo.resume={pin:pinned,focus:restoreFocus,child:restoreChild35,prior:prior&&[prior[0],prior[1]/width,prior[2]/width],val:[scale,tx/width,ty/width],open:page(),scroll:page()?$(".am-scroll").scrollTop:0}
   else memo.resume=null
   life=false;stopGer();clearTimeout(exitTimer)
   stopMotion();hush()
   fitSheet.disconnect();if(register.open)register.close();fit.disconnect();on.forEach(off=>off())
   if(G.localBack===leave)G.localBack=null
   spots.clear()
   for(const el of [motion,$('.am-night'),$('.am-actor'),front]){el.width=1;el.height=1}
 }
}
})()
