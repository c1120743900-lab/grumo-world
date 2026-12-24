

;
(()=>{
const G=window.GR,I=G.inkIntro,{sin,cos,PI,max,min}=Math,{zig,E,rng}=I.BeamInk
const look=(x,y)=>{let d=max(35,Math.hypot(x,y));return [x/d,y/d]}
function eyes(c,x,y,r,dir,blink){
 for(let i of [-1,1]){
 let h=r*(1-.98*blink),w=r*(1+i*.05)
 c.save();c.translate(x+i*r*1.06,y+i*r*.12)
 c.fillStyle='#fff1c9';c.beginPath();c.ellipse(0,0,w,h,0,0,PI*2);c.fill()
 if(h>r*.4){c.clip();c.fillStyle='#140f1a';c.beginPath();c.ellipse(dir[0]*r*.54,dir[1]*h*.56,.44*r,.5*h,0,0,PI*2);c.fill()}
 c.restore()
 }
}
function nursery(node,draw,fps=21){
 const can=node.querySelector('.living33')||node.querySelector('canvas'),c=can.getContext('2d')
 let run,last=-1,active=true
 function tick(t){
  if(!active)return
  if(!document.hidden&&!document.querySelector('dialog[open]')&&(last<0||t-last>1000/(G.reduced?9:fps))){
   last=t
   const w=node.clientWidth,h=node.clientHeight,z=min(window.devicePixelRatio||1,2,2100/max(w,h))
   if(can.width!==Math.round(w*z)||can.height!==Math.round(h*z)){can.width=Math.round(w*z);can.height=Math.round(h*z)}
   c.setTransform(z,0,0,z,0,0);c.clearRect(0,0,w,h)
   draw(c,w,h,t,t/1000)
  }
  run=requestAnimationFrame(tick)
 }
 tick(performance.now());return ()=>{active=false;cancelAnimationFrame(run)}
}
Object.assign(G,{eyes,nursery,look})
// The envelope folds along a painted diagonal. Its lower corners remain
// still, even when Pico sneaks a glance at it.
function paperProps(){
 const {plate,fill,line,flat,ring}=I.BeamInk
 const blue='#1a1c2b',cream=['#ffe9b3','#dfac65','#fffcd7']
 const envelope=plate(156,122,c=>{
   c.translate(78,65)
   fill(c,'M-57 -32L53 -33L56 32L-55 35Z',cream,[-58,-34,114,69],-.82,402,5,.98,blue)
   line(c,'M-53 32L-10 -6M54 31L14 -7',3,blue)
   zig(c,[-48,28,-15,2],2.7,'#df9a50',63,.1)
   zig(c,[17,-2,47,26],2.4,'#e8a95f',14,.1)
 },2)
 const flap=plate(142,79,c=>{
   c.translate(71,12)
   fill(c,'M-57 1 L53 0 Q33 20 3 43 Q-1 46 -5 42 Z',['#fff4c9','#f1c575','#fff9d9'],[-58,0,114,47],-.84,54,4,.96,blue)
   fill(c,ring(0,39,10,10,.23),['#d02825','#951e29','#f15b28'],[-11,24,24,24],-.82,32,2,.92,'#742529')
   zig(c,[-5,38,-3,34,1,34],1.8,'#ffd487',8,.08)
 },2)
 // A small strip cut from the theatre's gilt programme.
 const ticket=plate(84,97,c=>{
   c.translate(42,46)
   fill(c,'M-23 -31L24 -29L23 30L-22 30Z',['#202035','#15192a','#3d405a'],[-23,-31,47,62],-.8,53,2.5,1,blue)
   flat(c,'M-8 -14 L13 1L-8 14Z','#ffe39d')
   for(let k=0;k<6;k++)for(let s of [-1,1])flat(c,ring(17*s,-22+k*9,2.1,2.1,.36),'#fff1b7')
 },2)
 const crumbs=plate(146,68,c=>{
   c.translate(73,34)
   const points=[-54,12,-49,8,-43,5,-35,1,-28,2,-22,4,-14,7,-7,11,1,11,10,8,17,5,25,2,31,1]
   for(let j=0;j<points.length-3;j+=4)zig(c,points.slice(j,j+4),3.07,blue,118+j,0)
   zig(c,[39,-4,48,7],4.8,'#c42d23',31,0)
   zig(c,[49,-4,38,7],4.8,'#c42d23',711,0)
 },2)
 const arrive=plate(156,122,c=>{
   c.translate(78,65)
   fill(c,'M-57 -32 L54 -33 L56 32 L-55 34Z',['#f5dba4','#ddb271','#fcebc4'],[-58,-34,114,69],-.78,902,1.27,.98,'#8c5636')
   line(c,'M-54 32L-10 -6 M54 31L14 -7',.78,'#986743')
   for(let i=0;i<2;i++)for(let j=0;j<10;j++){
     const x=i?54:-55
     zig(c,[x-1,-31+j*6,x+1,-28+j*6],1.5,j%2?'#956a5e':'#36627c',j+i,.12)
   }
 },6)
 const delivery=plate(142,79,c=>{
   c.translate(71,12)
   fill(c,'M-57 1 L53 0 Q29 17 1 34 Q-1 35 -5 32 Z',['#ffefbe','#edcb93','#fff9df'],[-57,0,112,36],-.73,58,1.25,.98,'#94613d')
   fill(c,ring(0,30,9,9,.15),['#ba2b22','#951f26','#ec5828'],[-11,18,23,23],-.84,38,.92,.95,'#932625')
   zig(c,[-4,30,-1,26,1,29,3,25],1.55,'#fff1a6',48,.09)
 },6)
 return {envelope,flap,ticket,crumbs,arrive,delivery}

}



const {abs,hypot,floor}=Math
const {bump,mix}=I.BeamInk
// All paper parts share the same registration, whether held by the opening or by the bank.
// Front-of-house coordinates are CSS pixels. Geometry inside the field is original pigment.
const upright={
 W:824,H:1908,moon:[280,356,163],ger:[557,1491,377],bx:169,by:1390,bw:253,stage:[216,1029,86],eyes:[667,1047,17],
 roof:[619,646],mail:[398,671],star:[81,497],drum:[112,108],
 water:'M0 1100L412 1097L458 1082L492 1082L499 1096L824 1100V1410H774V1454L345 1458L310 1480L302 1454L240 1454V1610H309V1554H408V1616H470V1556H610V1616H662V1557H775V1619H824V1630L782 1651L702 1634L728 1688L637 1682L649 1717L564 1744L599 1750L421 1908H288L349 1847L288 1838L348 1802L243 1805L280 1769L198 1778L244 1716L136 1744L205 1679L72 1716L155 1640L35 1681L100 1596L0 1677Z',
 banks:[[105,1098],[168,1098],[270,1098],[333,1098],[273,1609],[436,1616],[633,1614],[802,1614]],
 gold:[[330,1114,114],[326,1138,171],[332,1161,128],[335,1189,158],[331,1213,111],[338,1244,128],[327,1276,87],[335,1304,46]],
 shadow:[310,1418,106],windows:[[558,609],[637,605]],tip:[478,152,236,332,288,392,236,181]
}
const wide={
 W:1672,H:941,moon:[791,215,147],ger:[1093,766,336],bx:306,by:820,bw:293,stage:[310,552,113],eyes:[1482,551,17],
 roof:[1351,350],mail:[1114,346],star:[977,117],drum:[96,90],
 water:'M0 629H502L601 617L609 589L1240 589L1242 622H1672V661H1616V694H1561V720L716 728L685 744L677 715H610V871H681V808L809 811V870H869V813H1074V873H1135V815H1347V876H1407V815H1557V857L1451 835L1502 894L1440 886L1465 917L1351 941H266L292 909L252 908L284 888L193 880L231 850L162 850L185 817L117 825L165 775L63 804L77 740L0 831Z',
 banks:[[169,628],[244,628],[390,627],[470,626],[644,868],[836,868],[1107,872],[1374,869]],
 gold:[[780,589,184],[784,605,274],[776,624,193],[779,641,213],[791,659,149],[789,677,141],[781,696,77],[787,711,34]],
 windows:[[1290,315],[1372,313]],tip:[1112,61,186,258,551,300,186,258]
}
const waterPaths=[new Path2D(wide.water),new Path2D(upright.water)]
function geometry(w,h){
 const m=w/h<=.91,A=m?upright:wide,{W,H}=A
 const pw=m?min(w,h*.574):min(max(w,min(h*W/H,w*1.126)),h*2.18)
 const ph=m?max(h,min(w*H/W,h*1.225)):min(max(h,min(w*H/W,h*1.124)),w*.685)
 const left=(w-pw)/2,top=(h-ph)*(m?.39:.5),sx=pw/W,sy=ph/H,z=min(sx,sy)
 const place=([x,y,r])=>[left+x*sx,top+y*sy,r*z]
 let moon=place(A.moon),ger=place(A.ger),[cx,cy,r]=moon,[gx,gy,gh]=ger
 const notch=[cx-r*.688,cy+r*.665,r*.204],lamp=[gx-gh*.32,gy-gh*.178]
 return {m,w,h,pw,ph,left,top,sx,sy,z,A,moon,ger,notch,lamp}
}
let props,ink={}
const load=name=>{
 if(ink[name])return ink[name].wait
 const img=new Image();img.decoding='async';img.fetchPriority='high'
 img.wait=new Promise(res=>{
  img.onload=async()=>{try{await img.decode()}catch{}img.ok=!!img.naturalWidth;res(img.ok)}
  let retried=false
   img.onerror=()=>{
     if(!retried){
       retried=true
       setTimeout(()=>{img.src='art/shore35/'+name+'.webp?r=361'},550)
       return
     }
     if(ink[name]===img)delete ink[name]
     res(false)
   }
 })
 img.src='art/shore35/'+name+'.webp';ink[name]=img;return img.wait
}
const ready=q=>!!(ink[q.m?'upright':'wide']?.ok&&ink.props?.ok)
function prepare(w,h){
 if(!props)props=paperProps()
 return Promise.all([load(geometry(w,h).m?'upright':'wide'),load('props')]).then(xs=>xs.every(Boolean))
}
function moon(c,x,y,r,bitten=true){
 c.save();c.translate(x,y)
 if(bitten){
   const path=new Path2D();path.arc(-r*.688,r*.665,r*.204,0,2*PI);path.rect(-r*1.14,-r*1.14,2.28*r,2.28*r)
   c.clip(path,'evenodd')
 }
 if(ink.props?.ok)c.drawImage(ink.props,0,0,384,384,-1.103*r,-1.103*r,2.206*r,2.206*r)
 else I.BeamInk.fill(c,I.BeamInk.ring(0,0,r,r,.11),['#ffca53','#dc9025','#fff3ae'],[-r,-r,2*r,2*r],-.7,303,3)
 c.restore()
}
function figure(c,gx,gy,gh,t=0,o={}){
 const swing=o.swing||0,dx=o.dx||0,dy=o.dy||0
 const far=[gx+gh*(-.32+dx),gy+gh*(-.336+dy)]
 I.ger.draw(c,gx,gy,gh,t,{far,near:[gx+gh*.25,gy-gh*.247],lean:-.022+(o.lean||0),gaze:o.gaze||[-.81,.58],blink:o.blink||0,swing})
}
// Broken colour on actual individual paper strips. A ripple cuts only the crossed strip.
function pigments(){
 const chips=[]
 for(let j=0;j<16;j++){
   let p=document.createElement('canvas');p.width=204;p.height=16
   const c=p.getContext('2d'),r=rng(328+j)
   const col=j<8?['#fec05c','#ffcd6f','#fcba4b','#efaa38','#ffed9a','#f8da78']:['#289494','#4fa7a4','#358892','#1b6984','#6ac6bf','#e3df9f']
   for(let i=0;i<260;i++){
     let k=r()*2-1,a=95*k+99,b=8+(r()-.5)*(14-12*abs(k)),len=1+r()**2*22
     c.fillStyle=col[floor(r()*5.32)];c.globalAlpha=.54+.45*r();c.fillRect(a-len/2,b,len,1.2+r()*2.2)
   }
   chips.push(p)
 }
 return chips
}
let pigments35
const low=(navigator.deviceMemory||8)<=3||navigator.hardwareConcurrency<4
function dab(c,x,y,w,h,k,alpha=1){
 if(!pigments35)pigments35=pigments()
 c.globalAlpha=max(0,min(1,alpha));c.drawImage(pigments35[k%16],x-w/2,y-h/2,w,h)
}
function sliver(c,x,y,rx,ry,phase,strength,s,back=false){
 const count=low?10:16
 for(let i=0;i<count;i++){
   const a=i*2*PI/count,b=(i+.57+.26*sin(i*9+.7))*2*PI/count
   if(back&&sin(a)>.3||!back&&sin(a)<-.1)continue
   const u=cos(a)*rx,v=cos(b)*rx,l=sin(a)*ry,p=sin(b)*ry
   const d=1.6*sin(5*a+phase)+1.2*sin(a*9-phase)
   const k=.81+.3*(sin(a*5+s))
   c.globalAlpha=strength*(.68+.26*cos(i+phase))
   zig(c,[x+u,y+l+d,x+(u+v)/2,y+(l+p)/2+d+.54,x+v,y+p+d],s*k,i%3?'#7bd3b9':'#ffeb92',i+43,.095)
 }
 c.globalAlpha=1
}
function response(waves,x,y,dist=0){
 let z=0
 for(let q of waves){
   const d=hypot(x-q.x,(y-q.y)/q.ratio)-dist
   if(d>q.range||abs(q.r-max(0,d))>49)continue
   z=max(z,(1-E(abs(q.r-max(0,d)),0,49))*(1-E(q.r,q.range*.74,q.range)))
 }
 return z
}
const bands=[[],[]]
for(let m=0;m<2;m++){
 const A=m?upright:wide,r=rng(220+m)
 for(let i=0;i<(m?46:53);i++){
   const k=(i+.4)/(m?46:53),x=(r()*.87+.045)*A.W,y=m?1100+k*703:595+k*345
   bands[m].push([x,y,(m?52:64)+(47+37*k)*r(),3+6*k+3*r(),r()*4,r()*6,k])
 }
}
function river(c,q,s){
 const {m,A}=q,{bx,by,bw}=A,{waves=[],t=0,boat=0,light=1,turn=0,chart=0}=s
 const ux=m?6:6,rx=bx+ux*sin(t*1.65)-boat*10+chart*9,ry=by+(m?4.5:3.7)*sin(t*2.15)-boat*8-10*turn
 c.save();c.clip(waterPaths[+m])
 const rows=bands[+m]
 for(let j=0;j<rows.length;j++){
   if(low&&j%3===1)continue
   const [x,y,len,h,k,b,d]=rows[j]
   const cross=response(waves,x,y,8),zz=d*.9+.4
   const f=(t*(.73+d*.63)+k)%6.28,v=.60+.39*sin(f+b)
   dab(c,x-(3+d*17)*cos(f)-cross*13,y+1.5*sin(f+b)+cross*3,len*v,h*1.32,8+(j%8),.57+.28*sin(b*.21+t*.73)+.15*cross)
 }
 A.gold.forEach(([x,y,w],i)=>{
  const ang=.75*t+.7*i,k=m?1.5:1
  for(let j=0;j<3;j++){
    const yy=y+(j-1)*k*4+sin(t*1.9+j+i)*k
    const xx=x+(j-1)*w*.205+cos(ang*2+j+i)*k*(3+i*1.14)
    const hit=response(waves,xx,yy,0)
    const a=.78+.18*sin(t*2.5-i+j)
    let width=(.59+.20*cos(t*2.12+1.63*i+.48*j))*w
    if(hit>.002){
     dab(c,xx-width*.25-hit*10,yy-hit*4,width*.53,k*8,(i+j)%8,a-.12*hit)
     dab(c,xx+width*.25+hit*11,yy+hit*4,width*.53,k*8,(i+j)%8,a-.12*hit)
    }else dab(c,xx,yy,width,k*8,(i+j)%8,a)
  }
 })
 A.banks.forEach(([x,y],i)=>{
   for(let j=0;j<4;j++){
     let a=1.6*t+i+j*.75
     dab(c,x+4*sin(a),y+6+j*(i<4?7:10),(.87+.13*cos(a))*(i<4?22:46)*(1-j*.16),j===0?8:6,(i+j)%8,(.78-j*.13)*(.9+.1*cos(a*.72)))
   }
 })
 let lx=(q.lamp[0]-q.left)/q.sx+(s.dl||0),ly=m?1583:810
 for(let i=0;i<6;i++){
   let a=t*1.12+i
   dab(c,lx+sin(a)*(m?7:12),ly+(m?19:12)*i,(74-i*8)*(1+.17*cos(a*1.7)),m?13:10,i,(.93-i*.092)*light)
 }
 for(let w of waves){
   for(let i=0;i<2;i++){
     const rr=w.r-i*26
     if(rr<5)continue
     for(let back of [true,false])sliver(c,w.x,w.y,rr,rr*w.ratio,t,((1-E(rr,w.range*.60,w.range))*(i?.54:1)),4,back)
   }
 }
 const ring=bw*(.58+.04*cos(t*1.75)+.082*boat+.14*chart)
 sliver(c,rx,ry,ring,ring*.18,t,.88,4.8,true)
 dab(c,rx-5,ry+11,bw*.76,9,10,.66);dab(c,rx,ry+23,bw*.35,9,2,.52)
 c.restore()
 c.save();c.translate(rx,ry);c.rotate(.027*sin(t*2+.3)-.049*boat-.048*chart+.015*turn)
 c.drawImage(ink.props,0,399,280,162,-bw*.5,-bw*.554,bw,bw*162/280)
 c.translate(-.006*bw,-.081*bw);c.rotate(-.07+.11*chart);c.scale(m?.8:.92,m?.8:.92)
 c.globalAlpha=1-turn
 props.crumbs(c,-73,-34)
 if(chart>.01&&turn<.18){
   let r=m?47:61
   c.globalAlpha=chart
   for(let i=0;i<5;i++)zig(c,[r+i*16,5-.46*i*i,r+10+i*16,5-.46*(i+.62)**2],3.2,'#311922',i,.04)
 }
 c.restore()
 c.save();c.clip(waterPaths[+m])
 sliver(c,rx,ry,ring,ring*.18,t,.83,4.6,false)
 if(boat>.05||chart>.05)sliver(c,rx,ry,ring+30,ring*.22,t,.84*max(chart,boat),3.4,false)
 c.restore()
}
function windows(c,A,lit){
 const m=A===upright
 for(const [i,[x,y]] of A.windows.entries()){
   c.save();c.translate(x,y);c.rotate(-.015)
   for(let j=0;j<2;j++)for(let l=0;l<2;l++){
      c.fillStyle=i?'#322a36':'#493643';c.fillRect(j*21,l*22,17.5,18)
      const warm=i?.10:.096+lit*.904
      c.globalAlpha=warm
      for(let k=0;k<6;k++)zig(c,[j*21+1,l*22+3+k*2.7,j*21+16,l*22+1.8+k*2.7],3.7,k%2?'#ffbd39':'#ffe78f',k+j+33,.053)
      c.globalAlpha=1
   }
   if(!i&&lit>.62){
     c.save();c.globalAlpha=E(lit,.62,1)
     c.fillStyle='#4e2e2c';c.beginPath();c.ellipse(10,34,6.5,7,0,0,PI*2);c.fill()
     zig(c,[17,36,27,31,33,34],3,'#5b3229',139,0)
     zig(c,[22,31,29,30],2.4,'#fff5c7',111,0)
     c.restore()
   }
   c.restore()
 }
}
function mail(c,q,s){
 const {A,m}=q,{t=0,letter=0,wind=0,lit=0,post=0}=s
 const [x,y,w,h,sx,sy,sw,sh]=A.tip
 // The stem stays planted; paint the willow tips in short strips, with more travel at their ends.
 if(wind===0)c.drawImage(ink.props,sx,sy,sw,sh,x,y,w,h)
 else for(let i=0;i<23;i++){
   let f=i/23,dx=9*wind*f*f
   c.drawImage(ink.props,sx,sy+sh*f,sw,sh/23,x+dx,y+h*f,w,h/23+.63)
 }
 windows(c,A,lit)
 if(post>0)return
 c.save();c.translate(A.mail[0]-13*letter-19*post,A.mail[1]-7*letter-35*post);c.rotate(-.258+.039*letter+.18*post)
 let z=(m?.97:.98)+.4*post
 c.scale(z,z);props.envelope(c,-78,-65)
 c.translate(0,-33);c.scale(1,1-.53*letter-1.43*post)
 props.flap(c,-71,-12)
 c.restore()
}
function stage(c,q,s){
 const {A,m,z,sx,sy}=q,{t=0,film=0,peek=0,hide=0,wink=0,blink=0,lit=0,wind=0}=s
 const [tx,ty,h]=A.stage,[ex,ey,r]=A.eyes
 // Pico comes from inside the side curtain. Only after the red hem has moved can he see out.
 c.save()
 
 const arch=m?'M146 916L269 916L299 982L281 1033L131 1033L136 988Z':'M225 416H384L425 496L409 557H209L192 498Z'
 c.clip(new Path2D(arch))
 c.translate(tx+(m?59:78)*(1-film-peek*.95),ty+4*hide)
 c.scale(z/sx,z/sy)
 G.actorDraw(c,16,0,0,h*1.06,h,t,-1,film>0?[.1,-.12]:[-.85,.44],blink)
 c.restore()
 c.save();c.translate(m?316:449,m?982:494);c.rotate(-.16*film+.104*peek-.02*hide)
 const hem=m?'M-8 0 Q-35 18 -36 51 L0 51 L1 0Z':'M-17 0 Q-27 37 -42 65L0 65L3 0Z'
 I.BeamInk.flat(c,hem,'#b83523')
 c.save();c.clip(new Path2D(hem))
 for(let i=0;i<14;i++)zig(c,[-5+i*1.2,5,-51+3*i,65],3.5,i%2?'#e04b2b':'#8c2022',49+i,.03)
 c.restore()
 I.BeamInk.line(c,hem,2.3,'#261317');c.restore()
 c.save();c.translate(m?291:440,(m?918:426)-3*film);c.rotate(.19-.19*film)
 if(m)c.scale(.81,.81)
 zig(c,[0,-25,-6,-39,-4,-51],3,'#29191d',47,0)
 zig(c,[1,-23,-4,-36,-2,-51],1.8,'#ffedac',28,0)
 props.ticket(c,-42,-46);c.restore()
 c.save();c.translate(ex,ey)
 c.beginPath();c.ellipse(1,7,m?68:76,m?38:47,0,0,2*PI);c.clip()
 if(wink>.002){
   c.translate(-5*wink,50-29*wink)
   c.fillStyle='#09253a';c.beginPath();c.ellipse(0,-7,46,36,0,0,PI*2);c.fill()
   for(let i=0;i<33;i++){let a=i*.175+3;zig(c,[26*cos(a),19*sin(a)-7,39*cos(a),35*sin(a)-7],2.6,i%4?'#0b2a43':'#164360',i,.06)}
   c.translate(5*wink,-50+29*wink)
 }
 eyes(c,-4*wink,3-wink*13,r,lit>.04||wind>.05?[-.64,-.87]:wink>.1?[-.06,-.18]:[-.97,.23],blink)
 c.restore()
 if(wink>0){
   c.save();c.translate(ex+55,ey+24);c.rotate(.22*wink)
   let p='M-37 17Q-39 -28 -3 -46Q-19 -9 -37 17Z'
   I.BeamInk.flat(c,p,'#147e73');I.BeamInk.line(c,p,2.5,'#071e36')
   zig(c,[-34,9,-27,-19,-9,-36],2.4,'#8ecca3',124,.18);c.restore()
 }
}
function gold(c,q,light,sway=0){
 const [gx,gy,gh]=q.ger,[lx]=q.lamp,z=gh/377
 c.save();c.translate(gx,gy);c.scale(z,z)
 for(let j=0;j<6;j++)zig(c,[-99+7*j,-3+j*2,53,-6+j*2,87,-5+j*2],3,'#201e2999',32+j,.23)
 c.translate((lx-gx)/z+sway,0)
 for(let j=0;j<6;j++)dab(c,3*cos(j*.61),-7+j*4,65+27*cos(j*1.5),4,j,.74*light)
 c.restore()
}
// Tall picture books use a hand-drawn wing on either side of the page. On phones the trees stay out of frame.
let wings
function paintedEdges(c,q){
 if(q.left<.7)return
 const key=q.w+'x'+q.h
 if(wings?.key===key){c.drawImage(wings.canvas,0,0,q.w,q.h);return}
 const a=document.createElement('canvas')
 a.width=q.w;a.height=q.h
 const g=a.getContext('2d'),u=q.left,r=rng(1324),{h,w}=q
 g.fillStyle='#0c2346';g.fillRect(0,0,w,h)
 const bark=['#0b1c35','#0a1635','#172d4b','#204055']
 for(let side of [1,-1]){
  g.save();g.translate(side===1?0:w,0);g.scale(side,1);g.lineCap='round'
  let dx=1.2*u
  for(let k=0;k<9;k++){
    let px=k*(dx/7)
    for(let j=0;j<2;j++){
     let yy=33*k
     zig(g,[px+12,-4,px-3,h*.22,px+4,h*.38,px+1,h*.55,px-8,h*.9,px-11,h],24,bark[(k+j)%4],74+k,.003)
    }
  }
  for(let j=0;j<180;j++){
    let px=r()*dx,y=r()*h
    zig(g,[px,y,px-4,52+y,px+1,106+y],1+r()*4.5,j%8?'#2851665e':'#2a5e7472',j,.183)
  }
  g.restore()
 }
 g.save();g.globalCompositeOperation='destination-out';g.fillStyle='#000'
 const open=new Path2D()
 for(let k=0;k<58;k++){const y=k*h/57,dx=u+5+6*r()+sin(13*y/h)*4;open[k?'lineTo':'moveTo'](dx,y)}
 for(let k=57;k>=0;k--){const y=k*h/57,dx=u+5+6*r()+sin(15*y/h)*4;open.lineTo(w-dx,y)}
 open.closePath();g.fill(open);g.restore()
 for(let side of [1,-1]){
   g.save();g.translate(side===1?0:w,0);g.scale(side,1)
   // A few clumps flank the postcard. Each stem grows from the old bank at a different height.
   for(let y of (side===1?[.11,.66,.95]:[.04,.39,.76])){
     for(let j=0;j<6;j++){
       let length=u*(.99+.51*r()),height=u*(.14+.09*r())
       g.save();g.translate(-u*.09,h*y+j*3);g.rotate((j-2.5)*.21+(r()-.5)*.12)
       g.scale(length/100,height/25)
       let L='M-4 6Q40 -23 103 -12Q78 -12 44 7Q20 15 -4 6'
       g.fillStyle='#0d304a';g.fill(new Path2D(L));g.clip(new Path2D(L))
       for(let i=0;i<16;i++){
         let u=i*1.32-11
         zig(g,[-4,8+u,34,-1+u,65,-6+u,103,-9+u],2.44,['#14495b','#145563','#0c394f','#1f6667'][i%4],j*17+i,.14)
       }
       zig(g,[0,6,21,1,72,-10,99,-11],1.4,'#5a8883',j,.18)
       g.restore()
     }
   }
   g.restore()
 }

 wings={canvas:a,key};c.drawImage(a,0,0)
}


function drawAll(c,q,s){
 c.save();c.translate(q.left,q.top);c.scale(q.sx,q.sy)
 const b=ink[q.m?'upright':'wide']
 c.drawImage(b,0,0)
 c.lineCap=c.lineJoin='round'
 river(c,q,s);mail(c,q,s);stage(c,q,s)
 c.restore();paintedEdges(c,q);gold(c,q,s.light??1,s.dl||0)
}
function draw(c,w,h,p=1){
 const q=geometry(w,h)
 if(!ready(q))return false
 drawAll(c,q,{light:.85+.15*p})
 return true
}
G.bay35={geometry,prepare,draw,moon,figure,handoff:false}



// A handoff belongs to the object. The camera never zooms the entire bank.
// Geometry of the folded map matches its closed pose in rooms.map.
function foldDest(w,h){
 const land=h<535&&w>h,wide=!land&&w/h>=1.2&&w>=785
 const ui=land?17:wide?min(h*.137,130):min(166,max(130,.185*h)),ceil=min(h*.084,69)
 const side=wide?min(460,max(269,w*.308)):0
 const width=min(w*.906,(h-ui-ceil)/1.18,wide?w-side-56:land?w*.54:w)
 const top=(h-ceil-ui-width*1.18)*.56+ceil+width*.505
 return [w/2-width*.034,top+width*(.286+.091),width/3]
}
function wayTicket(c,q,s,x,y,W,H,a){
 c.save();c.translate(x,y);c.rotate(a);c.scale(W/112,H/64)
 c.fillStyle='#ffedc5';c.fillRect(-56,-32,112,64);zig(c,[-55,-32,56,-32,56,32,-56,32,-55,-32],1.41,'#ac6d4d',33,.018)
 c.globalAlpha=.48
 for(let j=0;j<18;j++)zig(c,[-53,-22+2.4*j,-16,-17+2.4*j,47,-22+2.4*j],.89,'#ecbd81',j,.23)
 c.globalAlpha=1
 c.save();c.translate(-6,3);c.rotate(-.06);c.scale(1-s*.74,1-s*.74);c.globalAlpha=1-s;props.crumbs(c,-73,-34);c.restore()
 c.fillStyle='#d94c24';c.beginPath();c.arc(1,12,10,.4,5.32);c.lineTo(5,11);c.fill()
 c.restore()
}
function pass(c,q,i,p){
 if(p<=0||i===4)return
 const {w,h,m,A,z,sx,sy,left,top}=q
 if(i===0){
   const f=E(p,.18,.9)
   const d=m?w*.15:min(w*.263,(w-h*.56)*.48),y0=h*(m?.71:.745)
   for(let side of [1,-1]){
     c.save();c.translate(side===1?-d*(1-f):w+d*(1-f),0);c.scale(d/320*side,y0/580)
     let cut='M-32 -12H335Q292 139 209 252Q154 344 94 376Q159 503 185 570Q141 567 115 584Q85 567 56 586Q5 575 -45 583Z'
     I.BeamInk.flat(c,cut,'#8f3034')
     c.clip(new Path2D(cut))
     for(let j=0;j<28;j++){
        let x=12+13*j
        zig(c,[x,-4,x*.88,123,.31*x-11,373,.47*x,581],12,['#5c1f30','#762a35','#ac463a','#661f2c'][j%4],42+j,.11)
     }
     zig(c,[-13,414,49,394,95,375],19,'#c4792c',12,0)
     zig(c,[-13,414,49,394,95,375],6,'#ffda7d',19,0)
     c.restore()
   }
   c.save();let hg=min(h*.107,w*.16)
   c.translate(0,-hg*(1-E(p,.36,1)))
   c.scale(w/1100,hg/85)
   let cut='M-12 -6H1110V79Q910 111 805 31Q717 94 605 43Q508 91 403 32Q202 124 0 79Z'
   I.BeamInk.flat(c,cut,'#67222e')
   c.clip(new Path2D(cut))
   for(let i=0;i<63;i++)zig(c,[i*18,0,i*18+28,89],12+i%4,i%3?'#792f37':'#9e3934',i,.11)
   I.BeamInk.line(c,cut,9,'#efab5b')
   c.restore()
 }else if(i===1){
   const a=E(p,.16,.96)
   const [x,y,W]=foldDest(w,h)
   const seedX=A.bx*sx+left,seedY=(A.by-43)*sy+top
   wayTicket(c,q,p,mix(seedX,x,a),mix(seedY,y,a)-44*sin(PI*a),mix(54*z,W,a),mix(13*z,W*.551,a),-.16*(1-a))
 }else if(i===2){
   const f=E(p,.19,.94),seal=bump(p,.04,.21,.37,.83)
   const [x,y]=A.mail,target=min(w*.873,h*.9)
   c.save();c.translate(mix(x*sx+left,w*.5,f),mix(y*sy+top,h*(m?.412:.434),f)-23*sin(PI*f))
   c.rotate(mix(-.258,-.067,f))
   const scale=mix(z,target/115,f);c.scale(scale,scale*(1+.11*f))
   props.arrive(c,-78,-65);c.translate(0,-33);c.scale(1,1-.53*seal);props.delivery(c,-71,-12)
   c.restore()
 }else if(i===3){
   const [x,y]=A.eyes
   c.save();c.translate(x*sx+left,y*sy+top)
   for(let side of [-1,1]){
     c.save();c.scale(z*side,z);c.translate(80,26);c.rotate(.42*p)
     let path='M-9 16Q-57 -26 -41 -84Q-18 -27 4 -15L18 5Z'
     I.BeamInk.flat(c,path,'#134d58')
     c.clip(new Path2D(path))
     for(let j=0;j<12;j++)zig(c,[-47+j,-85,-39+2*j,-50,-21+3*j,16],3.8,['#176a6a','#204257','#228179','#11445a'][j%4],77+j,.06)
     c.restore()
   }
   c.restore()
 }else if(i===5){
   const [gx,gy,gh]=q.ger
   const side=w>h*1.25&&h<625,dim=side?min(h*.59,w*.36):min(w*.746,h*.49,(h-212)/1.3),paperY=side?h*.772:Math.round(max(63,min(h*.12,98))+dim+max(0,h-dim-285)*.234)
   const f=E(p,.16,.96),W=min(251,max(149,dim*.61)),x=mix(q.lamp[0],w*(side?.315:.5),f),y=mix(gy,paperY+dim*.027,f)
   c.save();c.translate(x,y);c.rotate(-.17*f)
   const a=(.06+.94*f)*W*.5,b=5+.15*f*W
   c.fillStyle='#ffdf8e';c.beginPath();c.moveTo(-a,-b+3);c.lineTo(a,-b-1);c.lineTo(a*.975,2);c.lineTo(a,b);c.lineTo(-a,b-2);c.lineTo(-a*.962,2);c.closePath();c.fill();c.clip()
   for(let j=0;j<15;j++)dab(c,0,(j-7)*b*.143,2*a,5+7*f,j%7,.54)
   c.restore()
 }
}



function drumPosition(q){
 const [x,y,r]=q.notch,[len,d]=q.A.drum
 return {x,y:y+len*q.z,d:d*q.z,ax:x+.28*r,ay:y-.932*r}
}
function drum(c,q,s){
 const {x,y,d,ax,ay}=drumPosition(q),{drop=1,kick=0,angle=0,t=0}=s
 c.save();c.translate(ax,ay);c.rotate(angle)
 const ry=y-ay-d*.23,rx=x-ax
 c.scale(q.z,q.z)
 const cx=rx/q.z,cy=ry/q.z*drop
 zig(c,[-5,-7,3,-6,5,1,-5,3,-4,-2,3,-2],5,'#331f23',27,0)
 zig(c,[-5,-7,3,-6,5,1,-5,3,-4,-2,3,-2],2.4,'#fff7c3',27,0)
 for(let [w,color] of [[5,'#281e22'],[2.5,'#ffd263']])zig(c,[2,1,cx*.3-2,cy*.51,cx,cy],w,color,3,0)
 c.translate(cx,cy);c.rotate(-.05+angle*.32)
 const D=d/q.z*min(1,drop*1.6)
 c.drawImage(ink.props,390,0,216,216,-D/2,-D*.272,D,D)
 zig(c,[-3,-3,4,-2,0,3,-4,-3],2.6,'#fff0ad',2,0)
 if(kick>.02){
   dab(c,0,D*.154+kick*3,D*.68,5,1,kick)
   for(let j of [-1,1])zig(c,[.1*D*j,9,35*j,-11-8*kick],5,'#8f4926',3,0)
 }
 c.restore()
}
const destinations=[['shows','看动画','curtain','帘后的戏台'],['map','世界地图','water','纸船上的小航线'],['shelf','读故事','paper','树屋寄来的信'],['cast','遇见居民','wood','灌木里的眼睛'],['play','玩游戏','light','月亮和小鼓都通往游乐场'],['cast/11','格鲁','step','格鲁在等你']]
let previous
const still35=["art/shore35/rest-d03361f51874.webp", "art/shore35/rest-f5f7b04d5f96.webp"]
G.rooms.world=(el,_,G)=>{
 el.innerHTML='<div class="paint33"><img alt="" class="still35"><canvas aria-hidden="true"></canvas></div>'
 const field=el.firstChild,img=field.querySelector('img'),can=field.querySelector('canvas'),c=can.getContext('2d')
 const handoff=G.bay35.handoff
 G.bay35.handoff=false
 const returnKind=G.returnLetter35?2:G.returnFilm35?0:previous?.index
 G.returnLetter35=0;G.returnFilm35=0
 const prev=previous;previous=null
 let q,dpr,dead=false,raf=0,last=-1,clock=0,clockBase=-1,loaded=false,touched=-1e6,frozen=false,route=null
 let glow=-1,focus=-1,hover=-1,entered=0,story=0,auto=0,next=1.18,stopped=-10,star=-100,rings=[],held,flash=-1e4,focusIn=null
 const links=[],tag=G.el('i','drum34'),house=G.el('i','eaves35'),line=G.el('i','cord35')
 ;[tag,house,line].forEach(el=>el.setAttribute('aria-hidden','true'))
 let leaveSign
 const dialog=document.getElementById('panel')
 function navigate(){
   if(!route||dead||dialog?.open||document.hidden){cancel();return}
   const i=route.i
   previous={index:i,keyboard:route.keyboard}
   if(i===4){let {x,y,d}=drumPosition(q);G.drum35={x,y,d,stamp:performance.now()}}
   G.go(destinations[i][0])
 }
 function cancel(){
   clearTimeout(leaveSign);if(route)clearTimeout(route.clock)
   route=null;glow=-1;hover=-1;held=null;flash=-1e4
   field.classList.remove('marked35')
   for(let i of links)i.classList.remove('whisper')
 }
 function interrupt(){
   touched=clock;stopped=clock
   if(clock<next)next=max(next,clock+3.6)
 }
 function jog(){
   if(dead||frozen||document.hidden||dialog?.open||!loaded)return
   last=-1
   if(!raf)raf=requestAnimationFrame(loop)
 }
 function choose(i,instant=false){
   if(route||dead)return
   clearTimeout(leaveSign);if(hover===i&&glow===i)return
   hover=i;entered=clock-(instant?1:0)
   if(glow!==i){
     glow=-1
     for(let b of links)b.classList.remove('whisper')
   }
   if(i>=0)interrupt()
   if(G.reduced||instant)label(i)
   jog()
 }
 function label(i){if(glow===i)return;glow=i;links.forEach((b,j)=>b.classList.toggle('whisper',j===i))}
 function enter(i,e){
   if(route||dead||e.detail&&performance.now()<G.ignoreBankUntil)return
   interrupt()
   const keyboard=e.detail===0
   G.tone(destinations[i][2])
   const delay=G.reduced||!loaded?0:[425,490,456,395,312,460][i]
   route={i,keyboard,start:clock,dur:delay*.001}
   field.classList.add('marked35')
   label(-1);hover=-1
   if(delay)route.clock=setTimeout(()=>{if(dead||!route)return;route.start=clock-route.dur;paint();route.clock=setTimeout(navigate,29)},delay)
   else navigate()
   jog()
 }
 for(let i=0;i<destinations.length;i++){
   const b=G.button('',e=>enter(i,e),'pier33')
   b.setAttribute('aria-label',destinations[i][1])
   b.setAttribute('aria-description',destinations[i][3])
   b.append(G.el('span','',destinations[i][1]))
   if(i===4)b.append(tag,line)
   if(i===2)b.append(house)
   b.onfocus=()=>{if(b.matches(':focus-visible')){focus=i;choose(i,true)}}
   b.onblur=()=>{if(focus===i)focus=-1;choose(-1)}
   b.onpointerenter=e=>{if(e.pointerType==='mouse')choose(i)}
   b.onpointerleave=e=>{if(e.pointerType==='mouse'){clearTimeout(leaveSign);leaveSign=setTimeout(()=>choose(focus),130)}}
   b.onpointerdown=()=>{flash=clock;held=i;interrupt();jog()}
   b.onpointercancel=()=>{held=null}
   links.push(b);field.append(b)
 }
 const sky=G.button('',()=>{
   if(clock-star>2.8&&!route){interrupt();star=clock;G.tone('bell',1.46,.55);jog()}
 },'drop33')
 sky.setAttribute('aria-label','碰一下星星');field.append(sky)
 function position(){
   const w=el.clientWidth,h=el.clientHeight
   if(w<1||h<1)return
   dpr=min(window.devicePixelRatio||1,low?1.38:2,2140/max(w,h))
   const old=q
   q=geometry(w,h)
   const {left,top,pw,ph,sx,sy,m,A,z}=q
   const [mx,my,r]=q.moon,[gx,gy,gh]=q.ger
   field.classList.toggle('pillar35',pw<w-.5||ph<h-.5)
   img.style.cssText='left:'+left+'px;top:'+top+'px;width:'+pw+'px;height:'+ph+'px'
   if(!old||old.m!==m)rings=[]
   if(!ready(q)){
     const warm=window.grPlate36
     const asCover=warm?.scene==='world'&&Math.abs(w/h-warm.ar)<.06
     if(asCover)img.style.cssText='inset:0;width:100%;height:100%;object-fit:cover'
     const poster=asCover?warm.plate:still35[+m]
     if(img.getAttribute('src')!==poster){
       img.onerror=()=>{img.onerror=null;img.src=asCover?still35[+m]:'art/river/'+(m?'tall':'river')+'.webp'}
       img.src=poster
     }
   }
   const rect=(n,x,y,bw,bh)=>Object.assign(n.style,{left:x+'px',top:y+'px',width:bw+'px',height:bh+'px'})
   const part=(n,[x,y],bw,bh)=>rect(n,x*sx+left,y*sy+top,bw*sx,bh*sy)
   part(links[0],m?[216,958]:[320,477],m?279:381,m?249:291)
   part(links[1],[A.bx,A.by-.244*A.bw],A.bw*1.06,A.bw*.76)
   part(links[2],A.mail,185,145)
   rect(house,(A.roof[0]-A.mail[0]+92.5)*sx,(A.roof[1]-A.mail[1]+72.5)*sy,229*sx,214*sy)
   part(links[3],A.eyes,m?178:193,m?151:142)
   rect(links[4],mx,my,r*2.03,r*2.03)
   const {x,y,d,ay,ax}=drumPosition(q)
   rect(tag,r*1.015+x-mx,r*1.015+y-my,max(44,d*1.16),max(44,d*1.2))
   rect(line,r*1.015+ax-mx,r*1.015+(ay+y)*.5-my,max(17,d*.36),y-ay)
   rect(links[5],gx-.03*gh,gy-.48*gh,.781*gh,gh*1.06)
   part(sky,A.star,61,62)
   const labelPos=[[A.stage[0],A.stage[1]-(m?226:263)],[A.bx,A.by-A.bw*.66],[A.mail[0],A.mail[1]-107],[A.eyes[0],A.eyes[1]-102],null,[A.ger[0]+(m?148:170),A.ger[1]-A.ger[2]*.60]]
   const parent=field.getBoundingClientRect()
   links.forEach((b,i)=>{
     const k=b.querySelector('span'),br=b.getBoundingClientRect(),margin=max(44,k.offsetWidth/2+6)
     let xy=labelPos[i],X=xy?xy[0]*sx+left:x+d*.66+margin,Y=xy?xy[1]*sy+top:y
     X=min(w-margin,max(X,margin));Y=min(h-25,max(Y,65))
     Object.assign(k.style,{left:X-br.left+parent.left+'px',top:Y-br.top+parent.top+'px'})
   })
   const get=q
   if(ready(get)){
      loaded=true;paint()
   }else{
      loaded=false;img.hidden=false;can.style.visibility='hidden'
      prepare(w,h).then(ok=>{
       if(dead||q!==get||!ok)return
       loaded=true;paint();jog()
      })
   }
   jog()
 }
 function ripple(x,y,source='tap'){
   if(!q||G.reduced||dead||route)return
   const m=q.m,ratio=m?.414:.326
   const range=source==='first'?(m?337:604):(m?283:395)
   const v=source==='first'?range/1.75:range/1.66
   let w={x,y,start:clock,r:0,ratio,range,v,source}
   const {bx,by,bw}=q.A
   w.contact=max(0,hypot(x-bx,(y-by)/ratio)-.397*bw)
   if(w.contact>range*.93)w.contact=Infinity
   if(rings.length>=3)rings.shift()
   rings.push(w)
 }
 function down(e){
   if(e.pointerType==='mouse'&&e.button!==0||e.target.closest('button')||!e.isPrimary)return
   focusIn=[e.pointerId,e.clientX,e.clientY]
 }
 function up(e){
   if(!focusIn||e.pointerId!==focusIn[0])return
   const [,x,y]=focusIn;focusIn=null
   if(hypot(e.clientX-x,e.clientY-y)>10||e.target.closest('button'))return
   const r=field.getBoundingClientRect(),u=(x-r.left-q.left)/q.sx,v=(y-r.top-q.top)/q.sy
   c.save();c.resetTransform()
   const ok=c.isPointInPath(waterPaths[+q.m],u,v)
   c.restore()
   if(ok){interrupt();ripple(u,v);jog()}
 }
 field.addEventListener('pointerdown',down,{passive:true})
 field.addEventListener('pointerup',up,{passive:true})
 field.addEventListener('pointercancel',()=>{focusIn=null})
 function paint(){
   if(dead||!loaded||!q)return
   const {w,h,m,A,z,sx,sy}=q,[gx,gy,gh]=q.ger
   if(can.width!==Math.round(w*dpr)||can.height!==Math.round(h*dpr)){can.width=Math.round(w*dpr);can.height=Math.round(h*dpr)}
   c.setTransform(dpr,0,0,dpr,0,0)
   const t=G.reduced?0:clock
   if(hover!==glow&&t-entered>.14)label(hover)
   const depart=route?.dur?E(t-route.start,0,route.dur):0
   const emphasis=i=>G.reduced?0:route?.i===i?depart:glow===i?E(t-entered,.154,.46):held===i&&t-flash<.21?.22:0
   const fly=i=>route?.i===i?depart:0
   const waiting=returnKind!==undefined
   const arrival=waiting&&!G.reduced&&!route&&touched<0?t:-20
   
   const open=handoff&&!G.reduced?E(t,0,.415):1
   let event=0
   if(t>next&&!route&&glow===-1&&t>touched+1.1&&!G.reduced){
     event=auto++;story=t
     if(event===0){
       ripple(m?364:757,m?1305:704,'first')
       next=t+3.04
     }else next=t+(event%2?7.51:8.97)+.81*sin(event*11.63)
   }
   const st=story<stopped||route||glow>=0?-99:t-story
   const breeze=auto>1&&auto%2===0?st:-10
   const stageAct=auto>1&&auto%2===1?st:-10
   // Let the small actor introduce his own door once, after the boat and the wind.
   const cue=m&&!G.reduced&&!waiting&&auto===3&&stageAct>.56&&stageAct<2.57&&hover===-1&&focus===-1&&touched<0
   if(links[0].classList.contains('named35')!==cue)links[0].classList.toggle('named35',cue)
   let boat=0
   rings=rings.filter(w=>{w.r=(t-w.start)*w.v;return w.r<w.range})
   for(let w of rings){
     const dt=t-w.start-w.contact/w.v
     boat+=bump(dt,0,.27,.29,.67)-.35*bump(dt,.48,.77,.84,1.12)
   }
   boat=max(-.45,min(1,boat))
   const lamp=B=>B<0?0:bump(B,.27,.55,1.93,2.76)
   const letter=max(emphasis(2),bump(breeze,.66,1.02,1.22,1.86),returnKind===2?bump(arrival,.4,.82,.97,1.46):0)
   const wind=bump(breeze,0,.63,.69,1.15)-.28*bump(breeze,.98,1.23,1.28,1.57)
   const lit=max(returnKind===2?lamp(arrival):0,lamp(breeze-1),.48*emphasis(2))
   const film=max(emphasis(0),returnKind===0?bump(arrival,.23,.85,1.19,1.76):0)
   const peek=bump(stageAct,0,.74,.98,1.33)
   const hide=bump(stageAct,1.15,1.45,1.52,1.94)
   const wink=max(emphasis(3),returnKind===3?bump(arrival,.29,.65,.87,1.56):0)
   const blink=bump(breeze,1.44,1.54,1.57,1.68)
   const chart=max(emphasis(1),returnKind===1?bump(arrival,.18,.49,.68,1.13):0)
   const lampChoice=emphasis(5)
   const glance=hover>=0?hover:(auto===1&&st>=.1&&st<2.46||abs(boat)>.10?1:-1)
   const dir=[[-.93,-.39],[-.97,.21],[-.35,-.89],[.82,-.56],[-.68,-.83],[-.62,.72]]
   const toNotice=glance===1?E(st,.2,.66)*(1-E(st,1.95,2.45)):0; let gaze=glance===-1?[-.81,.58]:glance===1&&hover!==1?[mix(-.81,-.97,toNotice),mix(.58,.13,toNotice)]:dir[glance],light=.93+.07*cos(t*2.1)
   const swing=.035*sin(t*1.86)+.09*lampChoice*sin(depart*PI)
   const dl=-sin(swing)*A.ger[2]*.158
   let angle=(handoff?.205:.084)*sin(t*8.1)*Math.exp(-t*2.6)
   if(returnKind===4)angle+=.25*sin(t*8.96)*Math.exp(-t*2.3)
   angle+=.136*emphasis(4)*sin(6*(route?t-route.start:t-entered))*(route?1-depart:1-E(t-entered,.34,1.1))
   if(G.reduced)angle=0
   const kick=fly(4)?bump(depart,0,.27,.44,1):0
   if(q.pw<w-.5||q.ph<h-.5){c.fillStyle='#0b2145';c.fillRect(0,0,w,h)}
   drawAll(c,q,{t,light,dl,boat,turn:fly(1),chart,waves:rings,wind,letter,lit,post:fly(2),film,peek,hide,wink,blink})
   moon(c,...q.moon)
   drum(c,q,{t,angle,kick,drop:open})
   const seen=bump(t-star,0,.39,.81,1.71)
   if(seen>.001){
     const [x,y]=A.star
     c.save();c.translate(x*sx+q.left,y*sy+q.top);c.scale(z,z)
     for(let j=0;j<5;j++){let a=1.25*j-.3,dx=cos(a),dy=sin(a)
       c.globalAlpha=seen;zig(c,[24*dx,24*dy,(25+11*seen)*dx,(25+11*seen)*dy],3,'#ffd987',27+j,.12)}
     c.restore()
   }
   const hand=.052*lampChoice,lean=-.02*lampChoice-.012*toNotice
   figure(c,gx,gy,gh,t,{gaze,swing,blink:bump(t,1.21,1.29,1.31,1.38),lean,dx:-hand*.6,dy:-hand})
   if(route)pass(c,q,route.i,depart)
   img.hidden=true;can.style.visibility='visible'
 }
 function loop(ts){
   raf=0
   if(dead||frozen||document.hidden||dialog?.open||!loaded)return
   const tick=last<0||ts-last>1000/(low?17:24)-3
   if(tick){
      if(clockBase>0)clock+=min(.14,max(0,(ts-clockBase)/1000))
      clockBase=last=ts;paint()
   }
   if(!G.reduced)raf=requestAnimationFrame(loop)
 }
 function suspend(){
   frozen=!!(document.hidden||dialog?.open)
   if(frozen){cancel();cancelAnimationFrame(raf);raf=0;clockBase=-1;rings=[];stopped=clock;next=max(next,clock+4)}
   else jog()
 }
 function preference(){rings=[];jog()}
 if(returnKind!==undefined)next+=2.31
 const ob=new MutationObserver(suspend)
 if(dialog)ob.observe(dialog,{attributes:true,attributeFilter:['open']})
 const ro=new ResizeObserver(position)
 position();ro.observe(el)
 document.addEventListener('visibilitychange',suspend)
 window.addEventListener('gr-settings',preference)
 if(prev?.keyboard)links[prev.index].focus({preventScroll:true})
 G.ambient('river')
 return ()=>{dead=true;cancel();cancelAnimationFrame(raf);ob.disconnect();ro.disconnect();window.removeEventListener('gr-settings',preference);document.removeEventListener('visibilitychange',suspend);rings=[]}
}
})();

