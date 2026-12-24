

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

;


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


;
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
;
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
;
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
 document.addEventListener('keydown',e=>{if(document.querySelector('dialog[open]')||e.defaultPrevented)return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();key(e.key==='ArrowLeft'?-1:1)}},s)
 let start,suppress=0
 node.addEventListener('click',e=>{if(performance.now()<suppress){suppress=0;e.stopImmediatePropagation()}},{capture:true,signal:ac.signal})
 if(swipe){
 node.addEventListener('pointerdown',e=>{start=[e.clientX,e.clientY]},s)
 node.addEventListener('pointerup',e=>{if(start&&abs(e.clientX-start[0])>60&&abs(e.clientY-start[1])<45){key(e.clientX<start[0]?1:-1);start=null;suppress=performance.now()+130}},s)
 }
 return ()=>ac.abort()
}
const listOfWorks=[
 ['作品总览','成果总览.html'],['项目介绍','../../work/18/格鲁莫世界/intro.pdf'],['合作提案','#business'],['城市布展','#city'],['林间乐团','格鲁莫 · 林间乐团.html'],['夜访簿','#lamp/11'],['倒片机','#cut'],['小剧场','打开小剧场.html'],['互动原作','#play'],['全部档案','#archive']
]
function store(node,param,G){
 const bag=node.id==='room-carry'
 node.innerHTML='<canvas class="ink33"></canvas><div class="prop33"><div class="folio33"></div><div class="bill33"></div></div>'
 const shelf=node.querySelector('.folio33'),bill=node.querySelector('.bill33')
 const list=bag?G.downloads:listOfWorks
 const covers=bag?['moon','letters','crowd','rhythm','f-snap']:['film','desk','crowd','map','mix','actor11','film','rhythm','letters','moon']
 const cover=G.el('img');shelf.append(cover)
 bill.append(G.el('h1','',bag?'带走一点月光':'作品与合作'))
 const update=i=>{cover.src='art/'+covers[i]+'.webp';cover.alt=list[i][0]}
 update(0)
 list.forEach(([title,sub,f],i)=>{
   let href=bag?f:sub[0]==='#'?G.home+sub.slice(1):G.wrap+sub
   let a=G.link(title,href,'lines');if(bag){a.append(G.el('small','',sub));if(i!==4)a.download=f.split('/').pop()}
   a.onpointerenter=a.onfocus=()=>update(i)
   bill.append(a)
 })
 bill.append(G.link(bag?'作品与合作':'去行李房',bag?'#studio':'#carry','small'))
 let ro=new ResizeObserver(()=>surface(node,(c,w,h)=>{plains(c,w,h,bag?'#194542':'#723027',['#ffdb83','#0d192f','#312638'],316)}))
 ro.observe(node);G.ambient('paper')
 return ()=>ro.disconnect()
}
G.rooms.carry=G.rooms.studio=store
G.rooms.new=(node,param,G)=>{
 G.fresh();let e=G.getExtras()[+param-1]
 if(e)G.openExtra(e)
 if(!G.getExtras().length)G.go('studio',true)
}
})();

