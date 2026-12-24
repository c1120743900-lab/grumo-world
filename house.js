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
