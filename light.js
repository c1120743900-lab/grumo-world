(()=>{
'use strict'
const G=window.GR,$=s=>document.querySelector(s),I=G.inkIntro
const read=k=>{try{return localStorage.getItem(k)}catch{}},save=(k,v)=>{try{localStorage.setItem(k,v)}catch{}}
const media=matchMedia('(prefers-reduced-motion: reduce)')
let ac,bus,loop,medium='silence',hiss,muted=read('gr33.hush')==='1',still=read('gr33.still')==='1',pop
const dialog=$('#panel'),v=$('#view')
const sync=()=>{
 if(!ac)return
 bus.gain.setTargetAtTime(document.hidden||dialog.open||muted?0:.64,ac.currentTime,.05)
}
function wake(){
 try{
 if(!ac&&!muted){
   ac=new (window.AudioContext||window.webkitAudioContext)()
   bus=ac.createGain();bus.connect(ac.destination);sync()
   hiss=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate)
   let a=hiss.getChannelData(0)
   for(let i=0;i<a.length;i++)a[i]=Math.random()-.5
   ambient(medium)
 }
 if(ac?.state==='suspended'&&!muted)ac.resume().catch(()=>{})
 }catch{}
}
function wind(hz,q=1){
 let w=ac.createBufferSource(),filter=ac.createBiquadFilter()
 w.buffer=hiss;filter.type='bandpass';filter.frequency.value=hz;filter.Q.value=q
 w.connect(filter);return [w,filter]
}
function ambient(t){
 medium=t
 if(!ac)return
 if(loop)loop()
 loop=null
 if(t==='silence')return
 const m={river:[425,.067],night:[650,.033],stage:[195,.062],paper:[710,.018],wood:[300,.047]}[t]||[340,.033]
 const [w,f]=wind(m[0],.75),l=ac.createOscillator(),gain=ac.createGain(),d=ac.createGain(),now=ac.currentTime
 w.loop=true;l.frequency.value=.137;d.gain.value=m[0]*.35;l.connect(d);d.connect(f.frequency)
 f.connect(gain);gain.gain.value=0;gain.gain.setTargetAtTime(m[1],now,.34);gain.connect(bus);l.start();w.start()
 loop=()=>{gain.gain.setTargetAtTime(0,ac.currentTime,.085);w.stop(ac.currentTime+.6);l.stop(ac.currentTime+.6)}
}
function tone(tag='tap',p=1,level=1){
 if(!ac||muted||document.hidden)return
 const a=ac.currentTime
 function note(f,end,dt,amp,wait=0,kind='sine'){
  let s,b
  if(kind==='rustle')[s,b]=wind(f*p)
  else {s=b=ac.createOscillator();s.type=kind}
  let g=ac.createGain(),t=a+wait
  b.frequency.setValueAtTime(f*p,t);b.frequency.exponentialRampToValueAtTime(end*p,t+dt)
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0001,amp*level),t+Math.min(.024,dt*.09));g.gain.exponentialRampToValueAtTime(.0001,t+dt)
  b.connect(g);g.connect(bus);s.start(t);s.stop(t+dt+.1)
 }
 if(tag==='bell'||tag==='light'){note(660,658,1.35,.137);note(994,990,.82,.047);note(1317,1319,.65,.036,.085)}
 else if(tag==='paper'||tag==='curtain'||tag==='wind'){let n={paper:.4,curtain:1,wind:1.95}[tag];note(615,1832,n,.28,0,'rustle');note(1933,245,n*.69,.13,n*.12,'rustle')}
 else if(tag==='water'){note(340,1280,.23,.13);note(154,255,.3,.09,.053);note(860,235,.35,.09,0,'rustle')}
 else if(tag==='clock'){note(933,800,.075,.083,0,'triangle');note(525,702,.064,.052,.151,'triangle')}
 else{note(173,91,.244,.19,0,'triangle');note(650,419,.17,.195,0,'rustle');if(tag==='wood')note(278,255,.26,.059,.018)}
}
window.addEventListener('pointerdown',wake,true);window.addEventListener('keydown',wake,true)
document.addEventListener('visibilitychange',sync)
new MutationObserver(sync).observe(dialog,{attributes:true,attributeFilter:['open']})
const strokes={next:'M10 5Q15 10 23 15L10 27M13 7L22 15 11 25',prev:'M22 5L8 16 22 27M20 6L8 15 20 25',back:'M14 6L4 16 14 25M5 16Q17 14 28 16M9 18L26 16',play:'M9 4L27 15 8 28Z M10 7L24 15 10 25Z',close:'M6 5L26 27M26 6L5 26M24 5L7 25M7 5L23 24',plus:'M4 16L28 15M16 4L15 28M6 17L14 16',minus:'M5 16L27 15M8 17L25 16',list:'M5 7L26 6M5 16L27 15M5 25L26 24M10 8L22 7M10 17L22 16',sound:'M4 12L10 12 18 5 18 27 10 20 4 20Z M22 10Q28 15 22 22 M26 7Q33 15 26 25',star:'M15 3L19 12 29 12 22 19 24 29 16 23 6 28 9 18 2 11 12 11Z',share:'M15 20L16 3 10 9M16 3L22 9M8 13L4 14 5 27 26 28 27 13 24 13',book:'M3 6Q11 5 16 9Q22 5 29 6L28 24Q21 24 16 27Q10 23 3 24ZM16 9L16 26',fold:'M6 11L16 21 26 11'}
function icon(n){return '<svg aria-hidden="true" width="1.5em" height="1.5em" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="'+(strokes[n]||strokes.star)+'"/></svg>'}
function notice(msg){const el=$('#notice');(dialog.open?dialog:document.body).append(el);el.textContent=msg;el.classList.add('on');clearTimeout(pop);pop=setTimeout(()=>el.classList.remove('on'),2100)}
async function share(route,title){
 const url=new URL(location.href);url.hash=route
 if(url.protocol==='file:'||/^(localhost|127\.0\.0\.1)$/.test(url.hostname)){notice('本地预览，发布后即可分享');return}
 try{
 if(navigator.share)await navigator.share({url:String(url),title:'格鲁莫 · '+title})
 else{await navigator.clipboard.writeText(String(url));notice('已复制链接')}
 }catch(e){if(e.name!=='AbortError')window.prompt('复制作品链接',String(url))}
}
function actorDraw(c,id,x,foot,w,h,sec,ms=-1,look=null,blink=0){
 const [dx,dy,bw,bh]=I.body26[id],size=Math.min(w/bw,h/bh)
 const a=I.step26({id,x,y:foot-bh*size/2},ms,x+40,foot-h*.95)
 if(id===20)a.u=ms<0?1:1-I.BeamInk.E(ms,60,340)+I.BeamInk.E(ms,2010,2700)
 c.save();c.translate(x,foot);c.rotate(a.r);c.scale(size,size);c.translate(-dx+a.tx,-dy-bh/2-a.h)
 I.crit26(c,id,a.u,look||a.look,blink,sec,a.pass);c.restore()
}
function coda(movie){
 if(movie.querySelector('.ear'))return
 const el=document.createElement('canvas');el.className='ear';el.width=330;el.height=130;movie.append(el)
 const c=el.getContext('2d')
 I.ger.draw(c,165,393,390,0,{gaze:[.1,-1],lean:0,swing:0,blink:0})
}
function sheet(cls){G.sheet(cls)}
const el=(tag,cl,txt)=>{const a=document.createElement(tag);if(cl)a.className=cl;if(txt!=null)a.textContent=txt;return a}
function button(txt,fn,cls){const a=el('button',cls,txt);a.onclick=fn;return a}
function link(txt,href,cls){const a=el('a',cls,txt);a.href=href;return a}
function detail(id){
 const b=G.books[id],p=G.cast[id-1];if(!p)return
 sheet('portrait');dialog.setAttribute('aria-label',p.cn)
 const art=el('img');art.src=G.actor(id);art.alt=p.cn;const copy=el('div')
 copy.append(el('h2','',p.cn+'  '+p.en),link(p.place,'#map/'+(1+G.zones.findIndex(z=>z[0]===p.place)),'spot'),el('p','',b.habit))
 copy.append(link('读《'+p.title+'》','#shelf/'+id,'lines'))
 for(let f of G.films.filter(f=>f.actors.includes(id)))copy.append(link('看《'+f.title+'》','#shows/'+f.id,'lines'))
 copy.append(link('夜访簿',G.home+'lamp/'+id,'small'),link('居民档案',G.home+'person/'+id,'small'),button('分享',()=>share('cast/'+id,p.cn),'small'))
 v.append(art,copy)
}
function directory(mode=''){
 sheet('directory');dialog.setAttribute('aria-label','格鲁莫目录')
 const rows=[['河岸','world'],['看动画','shows'],['玩游戏','play'],['遇见居民','cast'],['读故事','shelf'],['世界地图','map'],['下载','carry'],['后台','studio']]
 if(G.getExtras().length)rows.push(['新到','new'])
 const clean=s=>String(s).normalize('NFKC').replace(/[\s，,。？！、!?·]/g,'').toLowerCase()
 const all=[...(window.exhibits33||[]).map(([t,h])=>[t,h,'原作']),...rows.map(([x,y])=>[x,'#'+y,'去']),...G.games.map(([t,d,h])=>[t,h,'游戏',d]),...G.films.map(f=>[f.title,'#shows/'+f.id,'放映',f.actors.map(i=>G.cast[i-1].cn).join('')]),
 ...G.cast.map(c=>[c.cn+'  '+c.en,'#cast/'+c.id,'居民',c.place]),...G.cast.map(c=>[c.title,'#shelf/'+c.id,'故事',c.cn+' '+c.en+' '+G.books[c.id].story]),...G.zones.map((z,i)=>[z[0],'#map/'+(i+1),'地点']),...G.other.slice(4).map(([t,d,h])=>[t,h,'后台',d]),...G.downloads.map(([t,d,h])=>[t,h,'下载',d]),...G.getExtras().map((e,i)=>[e.title,'#new/'+(i+1),'新到']) ]
 const head=el('header');const q=el('input');q.type='search';q.placeholder='找角色、片名、故事…';q.setAttribute('aria-label','搜索全部作品')
 const top=button('GRUMO',()=>{q.value='';show('')},'brand');head.append(top,q)
 const pad=el('div','pad'),foot=el('footer')
 function flag(kind){
   const m=kind==='声音',isOn=m?!muted:!still
   const b=button(kind+(isOn?'开':'关'),()=>{
    if(m){muted=!muted;save('gr33.hush',+muted);wake();sync()}
    else {still=!still;save('gr33.still',+still)}
    settings();b.replaceWith(flag(kind))
   })
   b.setAttribute('aria-pressed',isOn);return b
 }
 foot.append(flag('声音'),flag('动效'),button('重看开场',()=>G.go('intro')),button('分享',()=>share(location.hash.slice(1)||'world','格鲁莫世界')))
 v.append(head,pad,foot)
 function show(cat){
   pad.replaceChildren();pad.scrollTop=0
   const needle=clean(q.value)
   if(!needle&&!cat){
    const idx=el('div','jump')
    for(let [t,a] of rows)idx.append(link(t,'#'+a))
    const short=el('div','indexlinks')
    for(let name of ['放映','居民','故事','游戏','原作'])short.append(button(({放映:'全片单',居民:'居民簿',故事:'故事集',游戏:'游戏',原作:'原作'})[name],()=>show(name)))
    pad.append(idx,short)
    const last=G.films.find(f=>f.id===G.lastFilm())
    const tail=link('',last?'#shows/'+last.id:'#cast/1','stub33')
    tail.setAttribute('aria-label',last?'上次看的《'+last.title+'》':'认识检票员布莱')
    const canvas=el('canvas');canvas.width=306;canvas.height=142
    const ctx=canvas.getContext('2d')
    ctx.translate(5,5)
    actorDraw(ctx,1,135,245,253,262,0,-1,[.84,.47],0)
    tail.append(canvas,el('span','',last?'上回那场 · '+last.title:'检票员　布莱'))
    pad.append(tail)
    return
   }
   const hits=all.filter(([t,h,a,x])=>cat?a===cat:clean(t+' '+a+' '+(x||'')).includes(needle)).sort((a,b)=>cat?0:Number(a[2]==='原作')-Number(b[2]==='原作'))
   pad.append(button('回到目录',()=>{q.value='';show('')},'reset'))
   if(!cat)pad.setAttribute('aria-label','搜索结果');if(!hits.length)pad.append(el('p','','没找到。换个字试试？'))
   for(const [t,h,a] of hits){
      const to=link(t,h,'entry');to.append(el('small','',a));pad.append(to)
   }
 }
 q.oninput=()=>show('');show(mode)
}
function settings(){document.documentElement.classList.toggle('quiet',G.reduced);dispatchEvent(new Event('gr-settings'))}
Object.assign(G,{tone,ambient,icon,read,save,share,notice,actorDraw,coda,el,button,link,directory,detail,lastFilm:()=>read('grumo.last28')||''})
Object.defineProperties(G,{muted:{get:()=>muted},reduced:{get:()=>media.matches||still}})
media.addEventListener?.('change',settings);settings()
$('.cross').innerHTML=icon('close');$('.cross').onclick=()=>dialog.close()
dialog.addEventListener('close',()=>{if(!dialog.open){G.clearView();document.body.append($('#notice'))}})
dialog.addEventListener('click',e=>{
 if(e.target===dialog){let b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()}
 if(e.target.closest('a[href^="#"]'))dialog.close()
})
$('#directory').onclick=()=>{directory();tone('paper')}
})();
;
// 格鲁莫 · 前排的角。近景以黑毛分束，转头不做纸片翻转。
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
   dots(g,x,Y,19,12,ink);dots(g,x,Y-7,12,10,'#e97b27')
   dots(g,x,Y-8,8.9,8.6,'#ffdc81');dots(g,x-2,Y-9,4,6,'#fff5be')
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
 const frame=unit(W,682,g=>{
  // Wooden proscenium and seam of scalloped cloth.
  for(let j=0;j<2;j++){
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
  }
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
  for(let j=0;j<2;j++){
   on(g,0,0,0,j?-1:1,1)
   const x=min(60,pro*.1)-pro
   const d='M'+(x-40)+' -16 L'+(x-4)+' 12 Q'+(x-10)+' 195 '+(x-45)+' 569 L'+(x-121)+' 576Z'
   wax(g,d,x-119,0,122,567,['#161930','#472440','#0d1b32','#182b42','#bc8a65'],41,1.71,1.5,1.1,6)
   rough(g,'M'+(x-4)+' 105 Q'+(x-23)+' 468 '+(x-47)+' 542','#8a623e',3)
   g.restore()
  }
  // Forest ceiling, an irregular opening cut in dark paper.
  const roof='M'+(-hW-3)+' -14 H'+(hW+4)+' V64 Q'+(.84*pro)+' '+(arch+13)+' '+(.65*pro)+' '+(arch-9)+' Q0 '+(arch+20)+' '+(-.63*pro)+' '+(arch-14)+' Q'+(-.98*pro)+' '+(arch+1)+' '+(-hW-4)+' 50Z'
  wax(g,roof,-hW,-10,W,150,['#101b33','#3a2637','#15213a','#0a152c','#76504a'],73,-.74,1.3,.98,4)
 })
 return {background,halves,frame,y,pro,ratio}
}

function audience(W,unit,art){
 const h=W/2,mob=W<877,k=mob?.85:1.12
 const gallery=unit(W,604,g=>{
  g.translate(0,118)
  const r=rng(123)
  function backHead(x,y,radius,i){
   const hues=['#0d2544','#111831','#271a31','#193240','#3b2433','#754030']
   const tone=hues[i%hues.length]
   const top='M-67 111 Q-72 -9 -1 0 Q72 -1 68 108Z'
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
 const cast=[]
 // A few familiar neighbours turn sideways. Keep their original drawings, not generic faces.
 function neighbour(id,x,y,height,look,dark=.3,flip=1){
  const [x0,y0,,h]=art.body26[id]
  function stamp(u,dir,blink=0){
    const c=document.createElement('canvas');c.width=c.height=458
    const a={actor:c.getContext('2d'),id}
    return art.skin26(a,dark,u,dir,blink,0,-1)
  }
  const b=stamp(0,look)
  const glance=id===1?stamp(0,[.95,.22]):id===20?stamp(.97,look):id===16?stamp(.14,[.92,.33]):null
  cast.push({id,x,y,b,glance,flip,k:height/(1.08*h),x0,y0})
 }
 if(mob){
   neighbour(1,-.423*W,690,min(182,.397*W),[.77,-.53],.32)
   neighbour(20,.419*W,683,min(253,.471*W),[-.81,-.46],.29)
   neighbour(16,-.427*W,743,min(128,.244*W),[.69,-.53],.09)
 } else{
   neighbour(1,-W*.303,690,280,[.8,-.4],.27)
   neighbour(20,W*.305,683,308,[-.87,-.27],.32)
   neighbour(16,-.42*W,718,143,[.57,-.72],.16)
   neighbour(19,W*.407,748,158,[-.59,-.72],.18)
   neighbour(34,-.47*W,862,298,[.58,-.89],.41)
   neighbour(7,W*.495,873,342,[-.69,-.66],.48)
 }
 const close=unit(W,402,g=>{
  const s=mob?W*.422:min(.226*W,342)
  for(let j=-1;j<=1;j+=2)for(let i=0;i<(mob?1:2);i++){
     const x=j*(h-(i+.36)*s)
     back(g,x,88-i*24,s,266,false)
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
      let peek=swing((t+j*3.6)%9.9,.45,1.27,2.46)
      if(u>=0)peek=swing(u,.21,.7,1.46)
      let tilt=(id===1?.17:id===20?-.078:id===16?.12:0)*peek
      let v=(id===19||id===16)?(u>=0?swing(u,0,.4,.75):swing(t%6.1,1.69,2.14,3.14))*k*(mob?128:96):0
      if(id===16&&u<0)v-=14*k*swing(t%6.1,1.44,1.64,1.81)
      on(g,x,y-v,tilt,k*flip,k)
      g.translate(-(229+x0*1.08),-(229+y0*1.08))
      let turns=id===20?(u>1.42||u<0&&t%7.7>3.38):id===16?(u<0&&t%6.1>2.42||u>=0&&u<.83):u>=0?u<1.11:peek>.54
      g.drawImage(turns&&glance||b,0,0)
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
 const coat=unit(440,679,g=>{
   g.translate(0,-53)
   const d='M-177 730 L-184 474 Q-180 290 -141 216 C-127 199 -107 124 -59 118 Q4 93 67 125 Q124 149 148 238 Q189 358 192 472 L177 730 Z'
   wax(g,d,-190,106,380,350,['#151717','#151712','#2b2827','#2d2c2c','#ffefc5'],618,1.56,.7,1)
   // Curved, overlapping locks, with chips of unpainted paper on the stroke.
   const r=rng(1178)
   function fibre(x,y,ux,uy,vx,vy,q){
     const curve=new Path2D();curve.moveTo(x,y);curve.quadraticCurveTo(ux,uy,vx,vy)
     const tint=q%19===1?'#3b3331':q%5===1?'#201f1e':q%3?'#131516':'#1b1b19'
     line(g,curve,tint,1.3+6*r())
     g.save();g.setLineDash([.23+r()*1.3,.7+r()*6,1.41*r(),1.5+8*r(),1+r(),4+27*r()])
     g.globalAlpha=.18+.62*r()
     line(g,curve,q%5?'#efdfbf':'#a7b4c2',.32+r()**4*1.41)
     g.restore()
   }
   for(let i=0;i<530;i++){
      const t=392+312*r(),z=2*r()-1,x=z*182
      fibre(x,t,x+z*6,t+59,x+z*12+7*r(),t+80+r()*57,i)
   }
   for(let i=0;i<1020;i++){
      const t=124+322*r(),w=66+86*e(t,121,247)+19*e(t,260,380),basis=r()*2-1
      const x=basis*w,ds=7+18*r(),dx=18+31*r(),dy=29+r()*69
      fibre(x,t,x+basis*ds*.83-3,t+dy*.41,x+basis*dx*.55+(r()-.5)*4,t+dy,i)
   }
   for(let i=0;i<275;i++){
     const s=i%2?-1:1
     const x=86*(r()-.17)*s,y=110+.0036*x*x+r()*13
     const f=x+(12+r()*36)*s
     fibre(x,y,f,y+1+r()*8,f+s*(7+r()*23),y+17+r()*42,i)
   }
   for(let j of [-1,1])for(let i=0;i<107;i++){
     const t=146+r()*204,x=j*(84+72*e(t,135,267)+8*r())
     fibre(x,t,x+j*(13+r()*9),t+24,x+j*(13+r()*23),t+37+r()*60,i)
   }
   for(let s=0;s<14;s++){
     const x=-48+57*r(),y=103+r()*19
     fibre(x,y+14,x+12,y-2,x+22+r()*10,y-4+r()*6,s+2)
   }
 },.5,2.56)
 const lid=unit(62,62,g=>{
   const d=oval(0,31,22,23,.043)
   wax(g,d,-24,7,50,51,['#fff1cf','#fff9da','#f1dfbc','#f4e4bc','#fff6e1'],77,-1.05,.28,1.6,4)
 },.5,3.1)
 return function drawHead(g,t,u,mob,w,hint,taps){
   const answer=e(u,.12,.81)
   const hop=swing(u,.02,.12,.28)
   const dip=e(u,1.37,2.23)
   const anticipate=swing(u,1.08,1.37,1.69)
   const turn=answer+swing(u,.5,.81,1.1)*.047
   const profile=sin(PI*turn)
   const stroke=p(hint/.4)*e(hint,1.6,.9)
   const x=(mob?.008*w:max(-.028*w,-52))+profile*(mob?20:47)+dip*(mob?21:41)
   const y=(mob?522:508)+dip*838-26*anticipate-hop*15+8*profile
   const scale=min(w*(mob?.0021:.00189),2.66)
   const theta=(mob?.013:.041)+hop*.055-profile*.135+.065*e(u,.78,1.02)+.135*dip
   on(g,x,y,theta,scale)
   g.translate(0,-119)
   const shake=stroke*sin(21*hint)*(.044+.015*taps)+hop*.098
   for(let j=0;j<2;j++){
     const z=j?1:-1
     const location=z*(50-24*profile)+profile*17
     const curve=1+z*profile*.16+.1*e(u,1.32,1.64)
     // Horn bases follow the skull. The tips lag by two frames.
     const tilt=shake*(j?-1:.55)+profile*.086*z+.076*swing(u,1.44+j*.07,1.69+j*.07,2.13)
     on(g,location,137,tilt,curve,1-dip*.21)
     horns[j](g,0,-138);g.restore()
   }
   coat(g,0,53)
   // A few fresh wax breaks in the dark fur. The paper and silhouette stay locked.
   const r=rng((floor(t*6)%4)*31+826)
   g.save();g.globalAlpha=.57
   for(let j=0;j<122;j++){
     let a=(r()-.5)*1.8,b=145+r()*198,x=a*(84+60*e(b,140,242))
     seg(g,x,b,x+a*(r()*2),b+1.84*r(),j%3?'#b7a281':'#e8daba',r()*.77+.33)
   }
   g.restore()
   let blink=max(swing(u,.76,.82,.91),swing(u,1.34,1.41,1.49),taps>0?swing(hint,0,.09,.2):0)
   let z=1-e(u,.61,.98),look= .13*e(u,.87,1.12)+e(u,1.1,1.45)*.68
   let latch=turn>.16
   if(latch){
     const tx=111-107*e(turn,.25,1)
     for(let j=0;j<2;j++){
       const show=e(turn,j?.47:.14,j?.79:.47)
       if(show<.02)continue
       on(g,tx+(j?27:-27)*(.63+turn*.37),180+profile*8+(j?-1:1),-.018,show*(j?1:1.05),1-.92*blink)
       lid(g,0,-31)
       dots(g,z*13,look*14,7.7,8.5,'#161816',.16)
       g.restore()
     }
     const f=e(turn,.46,.87)
     if(f>.08){
       on(g,tx+1,219+.75*profile,0,f,1)
       let bend=2+e(u,.87,1.27)*6-2*hop-7*swing(hint,.02,.21,.4)*(taps>0)
       rough(g,'M-14 -1 Q0 '+bend+' 13 -1','#ffefce',2.13)
       g.restore()
     }
   }
   // A lock brushes past the cheek on the turn.
   if(profile>.1){
    g.save();g.globalAlpha=p(profile*1.49)
    for(let m=0;m<8;m++){
       let nx=110-117*turn-36-1.43*m
       rough(g,'M'+nx+' 128 q-18 21 -27 '+(88-4*m),m%3?'#181918':'#1d1e1c',4.2)
    }
    g.restore()
   }
   g.restore()
 }
}

function grove(W,unit,art){
 const h=W*.5,mobile=W<930
 const r=rng(1175),y=mobile?300:313
 const radius=min(238,W*.373),H=min(522,W*.951),height=mobile?815:835
 const hx=mobile?W*.056:W*.052,hy=height,x=hx-(mobile?.085:.177)*radius
 const deep=['#0e2341','#12345b','#143e68','#234361','#85a4ad']
 const jade=['#16424a','#0f3345','#2b6063','#265959','#a2b176']
 const flat=['#08192f','#0a1727','#122847','#203446','#566c6f']
 function groveSide(g,j){
    for(let m of [-1,1]){
      on(g,0,0,0,m,1)
      const length=~~(2+h/204)
      for(let i=0;i<length;i++){
        const d=h*(.52+.63*r())
        on(g,d,0,0,1,.79+.3*r())
        const path='M-28 851 Q-48 560 2 322 L-173 13 L-122 -60 L48 255 L191 77 L219 85 L65 370 Q6 513 90 899Z'
        wax(g,path,-171,0,370,950,j?flat:deep,i+8,1.34,1.6,.53,0)
        rough(g,'M29 592 L15 348 L-89 173',j?'#132849':'#295074',5.52,42)
        rough(g,'M45 383 L115 240 L100 171',j?'#071a30':'#143751',9.2,32)
        g.restore()
      }
      g.restore()
    }
 }
 function spray(g,x,y,w,b,pal){
   const bank=new Path2D()
   bank.moveTo(x-w,y+b*.2)
   for(let i=0;i<=26;i++){
    let u=i/26,v=sin(u*PI),X=x+w*(u*2-1),Y=y-b*(.3+r()*.4)*v
    bank.lineTo(X,Y)
    bank.lineTo(X+w*(.04+.18*r()),Y-b*(.09+r()*.36))
   }
   bank.lineTo(x+w,y+b*.46);bank.lineTo(x-w,y+b*.42);bank.closePath()
   wax(g,bank,x-w,y-b,w*2,b*1.4,pal,~~(r()*6125),-.88,1.25,.83)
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
 const cover=unit(W,1000,g=>{
   wax(g,'M'+(-h-1)+' -5h'+(W+2)+'v1010H'+(-h-2)+'Z',-h,0,W,1002,['#173c62','#254967','#528094','#0e294b','#a1bac3'],473,-.71,1.32,1.2)
   for(let i=0;i<97;i++){
     const X=(r()-.5)*W,Y=r()*610
     if(i%15)seg(g,X,Y,X+1+r()*3,Y-1-r()*3,'#ffdd9b',r()*1.6+.55)
     else asterisk(g,X,Y,6+6*r(),'#f6d380',i)
   }
   groveSide(g,0)
   for(let j=-2;j<=2;j++)spray(g,j*W/4,757,W*.29,268+164*r(),jade)
   const ground='M'+(-h-3)+' 880 Q-81 633 '+(h+3)+' 766 V1100 H'+(-h-4)+'Z'
   wax(g,ground,-h,708,W,343,['#1d3951','#162d46','#306067','#264747','#eacf84'],470,-.05,1.07,1.61)
   // Ridges of the clearing descend diagonally away from the light.
   for(let i=0;i<312;i++){
     let X=(r()-.5)*W*.65,Y=767+138*r(),z=7+33*r()
     seg(g,X,Y,X+z,Y-z*.18,i%4?'#517975':'#e8c36a',r()*2.48)
   }
 })
 const screen=unit(W,1000,g=>{
   // The tallest trees turn inward like the last pair of curtains.
   for(let j of [-1,1]){
     on(g,j*(h*.96),0,0,j,1)
     const d='M-48 850 Q19 482 -31 247 L-198 -10 L-10 -26 L58 77 L115 812Z'
     wax(g,d,-210,0,300,809,flat,2153+j,1.25,1.45,1.24)
     g.restore()
     on(g,0,0,0,1,-1)
     for(let i=0;i<=3;i++)spray(g,j*(h*(.41+.18*i)),-3-6*i,min(h*.29,137+75*r()),(41+23*i+29*r())*(mobile?1.04:1),flat)
     g.restore()
     for(let i=0;i<3;i++)spray(g,j*(h-.074*h*i),802,min(312,h*.455),230*r()+224,flat)
     for(let i=0;i<4;i++)sprig(g,j*h*.94,730,.04*i-j*.78,.94)
     for(let i=0;i<4;i++)sprig(g,j*h*(.43+.23*r()),883,1.02*(r()-.5),.69+.37*r())
   }
   for(let j=0;j<7;j++)spray(g,(j*.17-.5)*W,1030,W*.34,118+r()*79,flat)
   for(let j of [-1,1])spray(g,j*h*.76,970,W*.32,170,flat)
 })
 const flats=unit(302,1012,g=>{
   wax(g,oval(0,473,690,850),-152,0,304,1012,flat,858,-.72,1.5,1)
   const tree='M-24 1000Q-119 625 -66 327L-138 3L-99 -18L-39 203L62 26L73 57L-17 332Q-71 602 24 988Z'
   wax(g,tree,-142,0,233,1000,deep,1238,1.36,1.6,1)
   spray(g,27,890,187,461,flat)
   sprig(g,-24,822,.47,.93)
 })
 const moon=unit(radius*2+32,radius*2+32,g=>{
   g.translate(0,radius+14)
   wax(g,oval(0,0,radius,radius*.996),-radius,-radius,radius*2,radius*2,['#ffdb79','#efab38','#ffef9c','#f6c053','#fff5be'],744,-.72,.81,2.11)
   let v=rng(444)
   for(let k=0;k<900;k++){
     let a=v()*TAU,X=radius*cos(a),Y=radius*sin(a)
     seg(g,X-4,Y+3,X+5,Y-5,k%3?'#ffda75':'#f7c152',v()*2)
   }
 })
 const side=-.688*radius,bite=[x+side,y+radius*.665]
 const black=art.BeamBlack.make(),light=art.BeamLight.make()
 const arc=min(75,W*.138)
 const allEyes=mobile?[[-.42,485,10],[.414,455,10],[.441,613,10],[-.424,739,10],[.38,780,12]]:[[-.391,468,10],[.415,482,11],[-.265,619,17],[.302,654,14],[.256,774,15]]
 const bleed=unit(536,536,g=>{
   wax(g,oval(0,268,254,254),-268,0,536,536,['#ffdb78','#fbd47d','#f6c968','#ffe596','#fff4bf'],733,-.9,1.09,1.15)
   const a=rng(819)
   for(let j=0;j<495;j++){
    const k=a()*TAU,X=254*cos(k),Y=268+254*sin(k)
    seg(g,X-6,Y+7,X+5,Y-5,'#ffdc83',2.8*a()+.4)
   }
 })
 function lightXY(t,f,hand){
    const a=.093*sin(3.1*t)+.028*sin(t*4.52)+swing(f,.38,.55,.98)*.245
    return [hand[0]-sin(a)*H*.158,hand[1]+cos(a)*H*.158,a]
 }
 function draw(g,t,f,ready,reduced,u){
   const lit=e(f,.52,.73),merging=e(f,2.28,2.9)
   if(ready<1){
     for(let j of [-1,1]){
       on(g,h*j,0,0,h*j/300,1);flats(g,148,0);g.restore()
     }
   }
   cover(g,0,0)
   const check=e(u,2.91,3.5),lift=swing(f,.13,.56,1.18)
   const hand=[hx-H*(.279+.035*lift-.025*(1-check)),hy-H*(.311+.043*lift-.023*(1-check))]
   const [X,Y,angle]=lightXY(t,f,hand)
   g.save()
   if(f>=0){
     let cut=oval(bite[0],bite[1],radius*.203*e(f,0,.12),radius*.203*e(f,0,.12))
     cut.rect(-h-3,-1,W+8,1005);g.clip(cut,'evenodd')
   }
   moon(g,x,y-radius-14)
   g.restore()
   screen(g,0,0)
   // The flock blinks from the bottom up. One neighbour cannot resist looking back.
   allEyes.forEach(([px,py,q],i)=>{
     let u=1-e(f,.71-.027*i,.84-.027*i)
     if(i===4)u+=e(f,1.03,1.14)
     if(f<0)u=1-swing((t+1.9*i)%9.4,.13,.22,.33)
     if(u<.03)return
     const xx=W*px
     for(let j of [-1,1]){
       let a=xx+q*j*1.14,b=py+(i%2?1:-1)*1.85*j
       dots(g,a,b,q*.95,q*1.13*u,white,.015)
       dots(g,a+q*.45*Math.sign(X-xx),b+Math.sign(Y-b)*u*q*.41,q*.37,q*.43*u,ink)
     }
   })
   // Brush shadow and lower light pool stay pinned to the ground, the lamp swings by its handle.
   dots(g,hx,hy+2,H*.294,H*.025,'#0c1a29',-.022)
   g.save();g.globalAlpha=lit*.88
   if(lit>0)light.glow(g,X,hy-5,.98)
   g.restore()
   let turn=e(f,.01,.23)*(1-e(f,.39,.62)),startle=swing(f,.58,.67,.91)
   const opt={far:hand,near:[hx+.271*H,hy-.275*H],lean:-.067*check+.069*turn-.011*lift,
     gaze:[-.87*check+.93*e(f,1.08,1.47),.65*check-turn*1.61-.43*e(f,1.08,1.47)],blink:max(startle,swing((t+.31)%5.21,1.3,1.37,1.48)),unsure:.24}
   function lamp(front){
     on(g,...hand,angle,H/744)
     if(front){const lower=new Path2D();lower.rect(-84,37,171,172);g.clip(lower)}
     light.lamp(g,0,172,t,{brightness:.025+lit*.975,paper:false,cap:1})
     g.restore()
   }
   lamp(false);black.draw(g,hx,hy,H,t,opt);lamp(true)
   let wink=f<0?.53+.37*sin(t*3):.44+lit*.56
   g.save();g.globalAlpha=wink
   for(let j=0;j<(lit?9:5);j++){
     let a=(lit?-.12:1.64)+j*(lit?.68:.51),Z=min(73,H*.123),l=Z*.26
     if(cos(a)>.51||sin(a)<-.85)continue
     seg(g,X+cos(a)*Z,Y+sin(a)*Z,X+cos(a)*(Z+l),Y+sin(a)*(Z+l),gold,3.6)
   }
   g.restore()
   if(f>0&&f<.73){
     const v=e(f,.01,.625),xx=bite[0]*(1-v)+X*v-arc*sin(v*PI),yy=bite[1]*(1-v)+Y*v
     on(g,xx,yy,2.5*v,1-.67*v)
     g.clip(oval(0,0,radius*.203,radius*.203));moon(g,-side,-radius*1.665-14)
     rough(g,'M-6 3L0 -9L1 9L6 -2','#fff1b3',4)
     g.restore()
     for(let i=0;i<7;i++){
       const g1=max(0,v-.029*i)
       let x1=bite[0]*(1-g1)+X*g1-arc*sin(g1*PI),y1=bite[1]*(1-g1)+Y*g1
       seg(g,x1,y1,x1-3,y1+6,gold,4-i*.43)
     }
   }
   if(merging>0&&!reduced){
     let s=merging*hypot(h+abs(X),Y)*.005
     on(g,X,Y,0,s);bleed(g,0,-268);g.restore()
   }
 }
 return {draw}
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
 const front=unit(W,230,g=>{
   const q=min(1.77,W/525)
   on(g,mob?W*.006:-W*.026,28,-.039,q,q)
   back(g,0,0,392,324,false)
   g.restore()
 })
 let wood
 const prepare=()=>{if(!wood)wood=grove(W,unit,art)}
 function paint(t,u,f,hint,taps,reduce){
   const g=C,zoom=e(u,2.41,3.47),reveal=e(u,1.85,3.04)
   g.setTransform(C.canvas.width/W,0,0,C.canvas.height/1000,C.canvas.width*.5,0)
   g.lineCap='round';g.lineJoin='round'
   if(zoom<1)theater.background(g,0,0)
   if(reveal>0){
      prepare()
      g.save()
      const k=.51+.49*zoom,cy=(1-zoom)*69,hole=new Path2D()
      hole.rect(-X,0,W,theater.y-43+495*zoom);g.clip(hole)
      g.fillStyle='#132542';g.fillRect(-X,0,W,1000)
      on(g,0,cy,0,k);wood.draw(g,t,f,zoom,reduce,u);g.restore()
      g.restore()
   }
   if(zoom<1){
      let slot=theater.pro*(.03+.012*(1+sin(t*1.5))),v=theater.y
      if(reveal<.16){
       g.save();g.globalAlpha=1-e(u,1.8,2.14);g.beginPath();g.rect(-theater.pro*.73,78,theater.pro*1.46,v-115);g.clip()
       g.fillStyle='#ffda78';g.fillRect(-theater.pro*.79,0,theater.pro*1.58,v)
       g.restore()
      }
      for(let j=0;j<2;j++){
         let side=j?1:-1
         on(g,(slot+theater.pro*(1.24*reveal)+X*zoom)*side,0,0,side,1)
         theater.halves[j](g,0,0)
         g.restore()
      }
      // Light from a pair of old tin reflectors breaks along the folds.
      if(zoom<.95){
       const z=theater.pro
       for(let j of [-1,1]){
        let A=z*.76*j
        g.save();g.globalAlpha=.14*(1-reveal)
        fill(g,'M'+A+' 67 L'+(-j*.26*z)+' '+(v-25)+' Q0 '+(v+46)+' '+(j*.32*z)+' '+(v-19)+' Z','#ffda82')
        g.restore()
       }
      }
      on(g,0,-zoom*348,0,1+zoom*1.51,1+zoom*.34)
      theater.frame(g,0,0)
      g.restore()
      on(g,0,zoom*697,0,1+zoom*.22,1)
      crowd(g,t,u)
      g.restore()
      if(u<2.34)drawHead(g,t,u,mob,W,hint,taps)
      front(g,0,(mob?845:880)+zoom*347)
   }
 }
 return {prepare,paint,dispose(){layers.forEach(a=>{a.width=1;a.height=1});layers.length=0}}
}
window.GR.rooms.intro=(el,param,G)=>{
 el.innerHTML='<button type="button" class="arrival33" aria-label="轻碰格鲁，让他低一点"><canvas aria-hidden="true"></canvas><span class="prompt33"></span></button>'
 const button=el.firstChild,c=button.firstChild,C=c.getContext('2d',{alpha:false}),caption=button.lastChild
 let geometry,dead=false,frame=0,waiting=0,step=0,u=-1,f=-1,last=0,painted=-1,t=0,
   taps=0,hint=1.4,evt=0,audio=0,pt,quiet=G.reduced,ww=0,hh=0
 function build(){
    if(dead)return
    let box=button.getBoundingClientRect(),w=box.width,h=box.height
    if(!w||!h||(abs(w-ww)<1&&abs(h-hh)<2))return
    ww=w;hh=h
    const low=navigator.deviceMemory<=3||navigator.hardwareConcurrency<=3
    const ratio=min(devicePixelRatio||1,low?1.45:2.2,Math.sqrt((low?1320000:2240000)/(w*h)))
    c.width=round(w*ratio);c.height=round(h*ratio)
    geometry?.dispose()
    geometry=makeScene(w,h,C,G.inkIntro)
    geometry.paint(quiet?0:t,u,f,hint,taps,quiet)
    clearTimeout(waiting)
    waiting=setTimeout(()=>{if(!dead)geometry.prepare()},290)
 }
 function words(text,role=''){
   if(caption.textContent!==text)caption.textContent=text
   if(caption.className!=='prompt33 '+role)caption.className='prompt33 '+role
 }
 function act(){
   if(dead||document.querySelector('dialog[open]'))return
   if(!step){
     u=0;step=1
     words('')
     G.ambient('stage');G.tone('tap',.84,.7)
     button.setAttribute('aria-label','格鲁回过头，看了你一眼')
   }else if(step===1&&u<1.33){
     taps=min(3,taps+1);hint=0
     G.tone('wood',1+taps*.17,.36)
   }else if(step===2||step===1&&u>3.06){
     if(audio<4){G.ambient('night');audio=4}
     step=3;f=0;u=4
     button.setAttribute('aria-label','月光落进了格鲁的提灯')
     G.tone('bell',1.33,.46);words('')
   }
 }
 function input(e){if(e.detail===0||performance.now()-evt>460)act()}
 function down(e){if(e.isPrimary!==false&&e.button===0)pt=e.pointerId}
 function up(e){
    if(pt!==e.pointerId)return
    pt=null;evt=performance.now();act()
 }
 function focus(){last=0;quiet=G.reduced;painted=NaN}
 function play(ms){
   if(dead)return
   frame=requestAnimationFrame(play)
   const progress=step===1||step===3
   if(last&&ms-last<(progress?30:step===2?44:64))return
   if(document.hidden||document.querySelector('dialog[open]')){last=ms;return}
   if(!geometry){build();return}
   let dt=last?min(.16,(ms-last)/1000):0
   last=ms;t+=dt;hint+=dt
   if(step===0){
     if(t>3.13&&hint>4.19)hint=0
     if(t>6.2)words('格鲁，低一点。','ask')
   }
   if(step===1){
     u+=dt*(quiet?2.72:1)
     if(u>.37&&audio===0){G.tone('wood',.8,.49);audio++}
     if(u>1.7&&audio===1){G.tone('step',.78,.47);audio++}
     if(u>2.06&&audio===2){G.tone('curtain',.98,.67);audio++}
     if(u>3.28&&audio===3){G.ambient('night');audio++}
     if(u>=3.47){u=3.5;step=2;button.setAttribute('aria-label','碰一碰提灯，借一盏月光')}
   }
   if(step===2){
     u+=dt;if(u>7.22)words('借一盏月光。','lamp')
   }
   if(step===3){
     f+=dt
     if(f>.55&&audio<5){G.tone('light',.99,.77);audio=5}
     if(f>1.15&&f<2.41)words('今晚谁还没睡？','who')
     else if(f>=2.41)words('')
     if(f>=(quiet?2.43:2.93)){step=4;G.openingDone();return}
   }
   // Reduced motion keeps the exchanged glances, the light and its consequence, without a camera push.
   if(quiet){
     const q=step===0?0:step===1?(u<.51?.02:u<1.73?1.02:2.29):3.6
     const v=step===3?(f<.52?0:f<1.1?.9:1.61):-1
     if(painted!==q+v){geometry.paint(.2,q,v,-1,0,true);painted=q+v}
   }else geometry.paint(t,u,f,hint,taps,false)
 }
 button.addEventListener('pointerdown',down)
 button.addEventListener('pointerup',up)
 button.addEventListener('click',input)
 window.addEventListener('gr-settings',focus)
 document.addEventListener('visibilitychange',focus)
 const observer=new ResizeObserver(build);observer.observe(button)
 G.ambient('stage');build();frame=requestAnimationFrame(play)
 return ()=>{dead=true;cancelAnimationFrame(frame);clearTimeout(waiting);observer.disconnect()
   window.removeEventListener('gr-settings',focus);document.removeEventListener('visibilitychange',focus)
   geometry?.dispose();c.width=1;c.height=1;el.replaceChildren()
 }
}
})()


;
/* The night atlas. Coordinates use the original artwork's 915 x 610 study grid. */
;(()=>{
const memo={names:false,visits:[0,0,0,0,0,0]}
const W=915,H=610,PI=Math.PI,TAU=PI*2
const loci=[
 [177,156,342,288,'light','stage','格鲁忘了熄灯。','shadow',3],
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
function woods(canvas,w,h){
 // Individual dark wax marks, always still. This layer repaints only when the viewport changes.
 const c=canvas.getContext('2d'), dpr=Math.min(1.6,window.devicePixelRatio||1,1900/Math.max(w,h))
 canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)
 c.setTransform(dpr,0,0,dpr,0,0)
 c.fillStyle='#112848';c.fillRect(0,0,w,h)
 const rnd=random(7455)
 function scrawl(x,y,l,dx,dy,rad,color,opacity){
  c.globalAlpha=opacity
  path(c,[x,y,x+l*dx*.37,y+l*dy*.37+rad*.46,x+l*dx*.82,y+l*dy*.82,x+l*dx,y+l*dy],null,color,rad)
 }
 for(let i=0;i<w*h/168;i++){
  let x=rnd()*w,y=rnd()*h
  scrawl(x,y,5+rnd()*103,1,-.75+rnd()*.26,1+rnd()*7,rnd()<.47?'#45718e':'#050e26',.044+rnd()*.11)
  scrawl(x,y,1+rnd()*10,1,-.81,.35+rnd()*.74,rnd()<.9?'#9eb2af':'#f8d580',.025+rnd()*.18)
 }
 for(const side of [0,1]){
  c.save();if(side){c.translate(w,0);c.scale(-1,1)}
  let shift=side?0:-23
  for(let i=0;i<7;i++){
   let x=w*(.02+rnd()*.18),y=shift+h*(.014+rnd()*.074)
   for(let j=0;j<72;j++){
    const a=rnd(),b=rnd()
    scrawl(x*(1-a)-3,-3,1,.56*x*b,y*(.3+rnd()*1.15)*a+4,.5+rnd()*5,'#06162d',.15+rnd()*.47)
   }
  }
  for(let i=0;i<12;i++){
   const x=w*(rnd()*.27-.05),y=h*(.88+rnd()*.14)
   for(let j=0;j<80;j++){
    const d=rnd()-.5
    scrawl(x+d*120,y+65,1,10+d*55,-(25+72*rnd())*(1-d*d*2),.4+rnd()*5,'#061939',.25+rnd()*.45)
   }
  }
  c.restore()
 }
 for(let i=0;i<w*h/3200;i++){
  let x=rnd()*w,y=rnd()*h
  c.globalAlpha=rnd()*.54+.12
  if(i%12===0)spark(c,x,y,2+rnd()*5,'#ffde81')
  else scrawl(x,y,1+rnd()*2,1,-.92,.6+rnd(),i%4?'#98adb2':'#f4d798',.14+rnd()*.73)
 }
 c.globalAlpha=1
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
  // A ripple in the left drape, a seat dips, and the late light trembles on the boards.
  const a=arc(p,0,.26,.73,1),b=arc(p,.08,.32,.53,.8)
  const offset=b*(forced?8:4)
  piece([196,187,204,187,205,170,228,172,226,192,227,212,195,212],-offset*.22,0,-.018*offset,215,210,()=>{
   c.fillStyle='#161e20';c.fillRect(180,161,55,58)
   for(let j=0;j<18;j++)pastel(c,[184+j*3,168,180+j*3,211],j%3?'#22302a':'#0d1e22',3,2,j)
   for(let j=0;j<6;j++)pastel(c,[181,204+j*2,233,205+j*2],j%2?'#b78044':'#f4d588',2,2,j)
  })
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
  if(forced&&p>.42&&p<.85){
   for(let x of [143,153]){oval(c,x,148,4,5,oat);oval(c,x+2,149,2,3,coal)}
  }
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
  const a=arc(p,.02,.22,.68,1),wet=arc(p,.27,.42,.69,.98)
  wave(467+75*ease(p*1.8),537,34,4,a)
  const b=Math.sin((p-.26)*14)*wet
  piece([575,535,599,539,613,522,626,539,650,533,634,561,589,562],0,b*3,b*.15,611,551,()=>{
   for(let k=0;k<22;k++)pastel(c,[568,520+k*2.3,610,518+k*2.3,656,521+k*2.3],k%7?blue:'#d9daac',5,3,k)
  })
  wave(606,561,79,3,wet)
 }else if(i===5){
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
 const small=()=>matchMedia('(max-width:760px), (max-aspect-ratio:4/5)').matches
 const Hmap='work/18/格鲁莫世界/assets/map.webp'
 const icon=k=>G.icon(k),go=(to)=>G.go(to),title='夜游图'
 const areas=G.zones.map(([name],i)=>{
  const [x,y,w,h]=loci[i]
  return '<button type="button" class="am-area" data-area="'+i+'" aria-label="'+name+'" style="left:'+x/W*100+'%;top:'+y/H*100+'%;width:'+w/W*100+'%;height:'+h/H*100+'%"><span>'+name+'</span></button>'
 }).join('')
 el.innerHTML=`<div class="am-well">
  <canvas class="am-night" aria-hidden="true"></canvas>
  <div class="am-frame" role="region" aria-label="手绘夜游图。可拖动地图、双指缩放，用 Tab 选择地点">
   <button type="button" class="am-sky" aria-label="跟格鲁去幕布林">
    <canvas class="am-glow" width="580" height="580" aria-hidden="true"></canvas>
    <canvas class="am-bank" width="580" height="580" aria-hidden="true"></canvas>
    <img src="art/geruo.webp" draggable="false" alt="">
    <canvas class="am-look" width="580" height="580" aria-hidden="true"></canvas>
   </button>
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
  <div class="am-tools">
   <button class="am-minus" aria-label="缩小地图">${icon('minus')}</button>
   <button class="am-plus" aria-label="放大地图">${icon('plus')}</button>
   <button class="am-reset" aria-label="回到全图">${icon('fold')}<span>全图</span></button>
   <button class="am-names" aria-pressed="false">显示地名</button>
  </div>
  <div class="am-clue" hidden>
   <button class="am-read" aria-label="走进这里"><b></b><span></span><i>${icon('next')}</i></button>
   <button class="am-leave" aria-label="回到刚才的地图">${icon('close')}</button>
  </div>
  <div class="am-page" hidden>
    <section role="region" class="am-scroll" aria-labelledby="am-where"></section>
    <button class="am-shut" aria-label="收起手记，回到地图">${icon('close')}</button>
  </div>
  <div class="am-announce" aria-live="polite"></div>
 </div>`
 const $=s=>el.querySelector(s), on=[],hooks=(target,name,fn,options)=>{target.addEventListener(name,fn,options);on.push(()=>target.removeEventListener(name,fn,options))}
 const well=$('.am-well'),layer=$('.am-frame'),sheet=$('.am-stage'),head=$('.am-sky'),clue=$('.am-clue'),drawer=$('.am-page'),tools=$('.am-tools'),motion=$('.am-motion'),ctx=motion.getContext('2d'),img=$('.am-leaf img'),large=$('.am-hi'),places=[...el.querySelectorAll('[data-area]')]
 let life=true,w=0,h=0,width=0,baseY=0,baseX=0,scale=1,tx=0,ty=0,animation=0,pinned=-1,prior=null,episode=null,alarm=0,timer=0,upgraded=false,lastPlay=-1,grace=0,restoreFocus=false,reference=null,rotating=false
 let dragging=false,pinch=null,single=null,ignoreClick=0,spots=new Map()
 const now=()=>performance.now(),visible=()=>life&&!el.hidden&&!document.hidden&&!document.querySelector('dialog[open]')
 const page=()=>!drawer.hidden
 const cue=(kind,p=1,f=.65)=>G.tone(kind,p,f)
 const note=text=>{$('.am-announce').textContent=text}
 const applyNames=()=>{
   well.classList.toggle('am-named',memo.names)
   $('.am-names').textContent=memo.names?'收起地名':'显示地名'
   $('.am-names').setAttribute('aria-pressed',String(memo.names))
 }
 const portrait=head.querySelector('img'),eye=head.querySelector('.am-look').getContext('2d')
 function drawBank(){
  const c=head.querySelector(".am-bank").getContext("2d"),rnd=random(266)
  for(let j=0;j<74;j++){
    const a=110+rnd()*288,y=529+rnd()*25
    pastel(c,[a,y+1,a+35,y,a+57+rnd()*33,y-3],j%8?"#081b36":"#395776",rnd()*3+1,2,j,1.4)
  }
  for(let j=0;j<60;j++){
    const x=112+rnd()*63+(j%2?280:0)
    pastel(c,[x,544,x+(rnd()-.5)*35,510-rnd()*28],j%3?"#0c1b37":"#204764",3+rnd()*4,2,j,1.1)
  }
 }
 function moonlight(){
  const c=head.querySelector('.am-glow').getContext('2d')
  const paper='#ffd572',rnd=random(121)
  c.save();c.translate(290,236);c.rotate(-.74)
  for(let j=0;j<135;j++){
   const y=j*2.9-194
   const x=Math.sqrt(Math.max(0,194*194-y*y))
   pastel(c,[-x-rnd()*4,y,-.4*x,y+3,.45*x,y-1,x+rnd()*7,y],j%4?paper:'#ffc55d',7+rnd()*5,2,j,.8)
  }
  for(let k=0;k<320;k++){
   const y=rnd()*369-185,x=(rnd()-.5)*Math.sqrt(194*194-y*y)*1.73
   c.globalAlpha=.29+rnd()*.6
   pastel(c,[x,y,x+rnd()*14+1,y-.5],k%5?'#fff1c7':'#e99c35',rnd()*1.6+.5,2,k)
  }
  c.restore()
 }
 let blinkTime=0
 function look(x=baseX,y=baseY){
   if(!portrait.naturalWidth||!life||G.reduced||scale>1.13||!head.offsetWidth)return
   const b=head.getBoundingClientRect(),dx=x-b.left-b.width*.5,dy=y-b.top-b.width*.34
   const f=10/Math.max(50,Math.hypot(dx,dy))
   eye.clearRect(240,170,115,52)
   for(const [cx,cy,sx,sy] of [[269,196,257,194],[319,195,308,193]]){
    eye.save();eye.beginPath();eye.ellipse(sx,sy,7.7,9,.03,0,TAU);eye.clip()
    eye.drawImage(portrait,cx-1,cy-9,16,18,sx-8,sy-9,16,18)
    eye.restore()
    const px=cx+dx*f,py=cy+dy*f
    eye.save();eye.beginPath();eye.ellipse(px,py,7.25,8.3,.03,0,TAU);eye.clip()
    eye.drawImage(portrait,sx-8,sy-9,16,18,px-8,py-9,16,18)
    eye.restore()
   }
 }
 moonlight();drawBank()
 hooks(portrait,'load',()=>look())
 head.onclick=ev=>{if(!ev.detail||now()>ignoreClick)pin(0,{keyboard:!ev.detail})}
 hooks(layer,'pointermove',e=>{
   if(e.pointerType==='mouse'&&now()-blinkTime>80&&!spots.size&&scale<=1.13){
    blinkTime=now()
    look(e.clientX,e.clientY)
   }
 })
 function loadLarge(){
  if(upgraded||!life)return
  upgraded=true;large.src=Hmap
 }
 hooks(large,'load',()=>{large.style.opacity=1})
 function draw(){
  const xx=baseX+tx-width*scale/2,yy=baseY+ty-width*scale/3
  sheet.style.transform='translate3d('+xx+'px,'+yy+'px,0) scale('+scale+')'
  sheet.style.setProperty('--am-dim',1/scale)
  $('.am-minus').disabled=scale<=1.002
  $('.am-plus').disabled=scale>=4.48
  well.classList.toggle('am-away',scale>1.13)
  if(scale>1.15||width*(window.devicePixelRatio||1)>990)loadLarge()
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
   if(v<1)animation=requestAnimationFrame(change)
  }
  animation=requestAnimationFrame(change)
 }
 function align(i,ms){
   const [cx,cy]=loci[i],z=small()?2.23:1.66
   const x=(.5-cx/W)*width*z,y=(.5-cy/H)*width*z*2/3
   setView(z,x,y-(small()?0:h*.03),ms)
 }
 function layout(){
  const oldWidth=width
  const box=well.getBoundingClientRect()
  if(!box.width||!box.height)return
  w=box.width;h=box.height
  const tall=w/h<.91
  well.classList.toggle('am-tall',tall)
  width=tall?Math.min(w*.966,h*1.04):Math.min(w*.893,h*1.165)
  baseX=w/2;baseY=tall?h*.496:h*.477
  if(h<520&&w>h)width=Math.min(w*.8,h*1.07)
  if(tall)baseY=Math.min(Math.max(baseY,96+width/3),h-146-width/3)
  sheet.style.width=width+'px';sheet.style.height=width*2/3+'px'
  const side=(w-width)/2
  const avatar=tall?Math.min(w*.72,Math.max(0,(baseY-width/3-30)*2.35)):Math.min(side*1.41,h*.41)
  head.hidden=(!tall&&side<106)||avatar<94
  head.style.width=avatar+'px'
  head.style.left=(tall?w*.365:side*.53)+'px'
  head.style.top=(tall?baseY-width/3-avatar*.46:h*.59-avatar*.32)+'px'
  look()
  well.style.setProperty('--am-axis',baseY+'px')
  well.style.setProperty('--am-hw',width+'px')
  well.style.setProperty('--am-limit',Math.min(h-111,baseY+width/3+Math.max(67,(h-baseY-width/3)*.47))+'px')
  well.style.setProperty('--am-name',clamp(width*.031,14,22)+'px')
  well.style.setProperty('--am-writing',width*.063+'px')
  woods($('.am-night'),Math.round(w),Math.round(h))
  const factor=Math.min(1.72,Math.max(1,((window.devicePixelRatio||1)*width/W)))
  motion.width=Math.round(W*factor);motion.height=Math.round(H*factor)
  ctx.setTransform(motion.width/W,0,0,motion.height/H,0,0)
  if(oldWidth&&prior){prior[1]*=width/oldWidth;prior[2]*=width/oldWidth}
  if(pinned>=0)align(pinned,0)
  else setView(scale,oldWidth?tx*width/oldWidth:0,oldWidth?ty*width/oldWidth:0)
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
  clearTimeout(timer);clearTimeout(alarm);episode=null;ctx.clearRect(0,0,W,H)
 }
 function play(i,force){
   if(!life||(!force&&G.reduced))return
   hush()
   const start=now(),length=G.reduced?550:[1740,1800,1190,1790,1750,2460,1640][i]
   episode={i,start,force}
   if(force){
     cue(loci[i]?.[4]||'light',i===5?.83:1)
     if(i===4)setTimeout(()=>{if(life&&pinned===4)cue('step',.83,.55)},448)
   }
   const tick=()=>{
    if(!life)return
    const p=(now()-start)/length
    ctx.clearRect(0,0,W,H)
    if(p>1||!visible()) {episode=null;idle(2300+Math.random()*3100);return}
    animate(ctx,large.naturalWidth?large:img,i,G.reduced?.44:p,force)
    if(G.reduced)timer=setTimeout(tick,600)
    else timer=setTimeout(tick,force?54:90)
   }
   tick()
 }
 function closePlace(restore=true){
   if(pinned<0)return false
   const was=pinned
   drawer.hidden=true;well.classList.remove('am-detail','am-inside')
   layer.inert=false;clue.hidden=true;tools.hidden=false
   hush();pinned=-1
   if(restore&&prior)setView(...prior,460)
   prior=null;G.set('map');G.ambient('night');idle()
   if(restoreFocus)places[was].focus({preventScroll:true})
   restoreFocus=false
   return true
 }
 function pin(i,opts={}){
   if(i===6){play(i,true);return}
   if(pinned===i){details();return}
   if(pinned<0)prior=[scale,tx,ty]
   restoreFocus=!!opts.keyboard
   pinned=i;G.set('map/'+(i+1))
   memo.visits[i]++
   G.ambient(loci[i][5])
   const z=G.zones[i]
   $('.am-read b').textContent=z[0]
   $('.am-read span').textContent=memo.visits[i]>1?loci[i][6]:z[4]
   $('.am-read').setAttribute('aria-label','走进'+z[0]+'，'+z[4])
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
   a.innerHTML='<h2 id="am-where">'+name+'</h2><p>'+intro+'</p><div class="am-faces">'+
    people.map(p=>'<button data-who="'+p.id+'" aria-label="认识'+p.cn+'"><img src="'+G.actor(p.id)+'" alt="">'+p.cn+'</button>').join('')+
    '</div><h3>这里的故事</h3><div class="am-tales">'+people.map(p=>'<a href="#shelf/'+p.id+'">'+p.title+'</a>').join('')+
    '</div><h3>放映</h3><div class="am-films">'+titles.map(f=>'<a href="#shows/'+f.id+'">'+f.title+'</a>').join('')+
    '</div><h3>玩一场</h3><a href="#play/'+game+'">'+games[game-1]+'</a><div class="am-end"><a href="'+home+'">翻看地点原册</a><button class="am-share">分享此地</button></div>'
   a.querySelectorAll('[data-who]').forEach(b=>b.onclick=()=>G.detail(+b.dataset.who))
   $('.am-share').onclick=()=>G.share('map/'+(i+1),name)
   drawer.classList.toggle('am-west',i===2||i===3)
   cue('paper');well.classList.add('am-detail')
   drawer.hidden=false;clue.hidden=true;layer.inert=true
   a.scrollTop=0;$('.am-shut').focus({preventScroll:true})
 }
 function leave(){
   if(page()){
    drawer.hidden=true;clue.hidden=false;layer.inert=false
    well.classList.remove('am-detail')
    if(restoreFocus)$('.am-read').focus({preventScroll:true})
    cue('paper',.91)
    return true
   }
   return closePlace()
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
    if(!b.matches(':focus-visible')||page()||scale<1.1||pinned>=0||spots.size)return
    const r=b.getBoundingClientRect()
    if(r.left<0||r.right>w||r.top<0||r.bottom>h){
      const [cx,cy]=loci[i]||[457,264]
      setView(scale,(.5-cx/W)*width*scale,(.5-cy/H)*width*scale*2/3,180)
    }
  }
 })
 function point(e){
  const rect=well.getBoundingClientRect()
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
    dragging=false;single={...p,tx,ty};stopMotion()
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
  spots.delete(e.pointerId)
  if(dragging||e.type==='pointercancel')ignoreClick=now()+130
  if(spots.size===1){single={...[...spots.values()][0],tx,ty};pinch=null}
  else {single=null;dragging=false;pinch=null;layer.classList.remove('am-drag')}
 }
 hooks(layer,'pointerup',release);hooks(layer,'pointercancel',release);hooks(layer,'lostpointercapture',release)
 hooks(layer,'click',e=>{
   if(now()<ignoreClick||e.target.closest('[data-area],.am-sky'))return
   if(pinned>=0){leave();return}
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
  if(e.defaultPrevented||document.querySelector('dialog[open]')||page()||!life||e.altKey||e.ctrlKey||e.metaKey)return
  if(!['+','-','=','0','ArrowDown','ArrowUp','ArrowLeft','ArrowRight'].includes(e.key))return
  if(pinned>=0)closePlace(false)
  e.preventDefault()
  const dx=(e.key==='ArrowLeft'?1:e.key==='ArrowRight'?-1:0)
  const dy=(e.key==='ArrowUp'?1:e.key==='ArrowDown'?-1:0)
  if(dx||dy){setView(Math.max(1.55,scale),tx+dx*width*.13,ty+dy*width*.13,160);return}
  if(e.key==='0')$('.am-reset').click()
  else $(e.key==='-'?'.am-minus':'.am-plus').click()
 })
 hooks(well,'click',e=>{if(page()&&!drawer.contains(e.target)&&!clue.contains(e.target))leave()})
 hooks(window,'gr-settings',()=>{well.classList.toggle('am-still',G.reduced);eye.clearRect(240,170,115,52);look();if(G.reduced){hush();if(pinned>=0)align(pinned,0)}else idle()})
 hooks(document,'visibilitychange',()=>{if(!visible())hush();else idle()})
 well.classList.toggle('am-still',G.reduced)
 applyNames();layout()
 G.ambient('night')
 if(/^[1-6]$/.test(param))pin(+param-1,{instant:true})
 else idle(950)
 return ()=>{
   life=false
   stopMotion();hush()
   fit.disconnect();on.forEach(off=>off())
   if(G.localBack===leave)G.localBack=null
   spots.clear()
   for(const el of [motion,$('.am-night'),$('.am-look'),$('.am-glow'),$('.am-bank')]){el.width=1;el.height=1}
 }
}
})()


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
   }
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
 const label=book?'夜读书目':'放映节目单'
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
  pos=mod(where,films.length)
  let selected=films[pos]
  function paper(node,offset){
   const f=films[mod(pos+offset,films.length)],img=node.querySelector('img')
   const url=poster(f.id,offset!==0)
   node.setAttribute('aria-label',(offset?(offset<0?'上一部':'下一部'):'播放')+'《'+f.title+'》')
   if(img.getAttribute('src')!==url)img.src=url
  }
  paper(main,0);paper(prev,-1);paper(next,1)
  $('.ca-caption h1').textContent=selected.title
  $('.ca-caption span').textContent=time(selected.duration)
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
 '幕布林':['#11394a','#276060','#061d31','#936030','stage'],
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
 const fixed='<canvas class="ca-desk" aria-hidden="true"></canvas><button class="ca-ticket" aria-label="全部故事">'+G.icon('book')+'书目</button>'
 el.innerHTML=fixed+'<div class="ca-reading"></div>'
 const page=$('.ca-reading')
 const current=()=>seq[id]
 let readSince=0
 const seen=()=>{
  const old=saved('read',[])
  if(Array.isArray(old)&&!old.includes(id))keep('read',[...old,id])
 }
 const progress=()=>{
  if(opened&&!turning&&page.querySelector('.ca-letter')){
   const tail=page.querySelector('.ca-lines').getBoundingClientRect().bottom
   if(tail<page.getBoundingClientRect().bottom+3&&(performance.now()-readSince>=2600||page.scrollTop>35))seen()
   keep('offset'+id,Math.round(page.scrollTop))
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
  for(const k of [-1,1])$('.ca-f'+(k===1?'up':'down')).disabled=k===1?font===3:font===-1
 }
 function read(newId,dir=1,update=true,restore=false){
  if(turning)return
  const old=opened
  if(old)progress()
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
   '<span class="ca-print"><img draggable="false" src="'+still(id)+'" alt="'+v.cn+' · '+v.title+'"></span>'+
   '<span class="ca-verso"><canvas aria-hidden="true"></canvas><span>'+v.habit+'</span><i>'+v.cn+'　'+v.en+'</i></span><i class="ca-curl" aria-hidden="true">'+G.icon('fold')+'</i></button>'+
   '<div class="ca-origin"><button class="ca-by">'+v.cn+' <i>'+v.en+'</i></button>'+
   '<button class="ca-locale">'+v.place+'</button></div></div>'+
   '<div class="ca-story"><header><h1 tabindex="-1">'+v.title+'</h1>'+
   '<div class="ca-typeset"><button type="button" class="ca-fdown" aria-label="缩小字号">小</button><button type="button" class="ca-fup" aria-label="放大字号">大</button></div></header>'+
   '<div class="ca-lines"></div>'+
   '<div class="ca-letters"><a href="work/27/格鲁莫世界/index.html#ticket/'+v.id+'">写回信</a>'+
   '<button class="ca-send" aria-label="分享《'+v.title+'》">'+G.icon('share')+'</button></div></div>'+
   '<footer><button class="ca-prev" aria-label="上一篇">'+G.icon('prev')+'上篇</button><span>'+String(id).padStart(2,'0')+' / '+count+'</span>'+
   '<button class="ca-next" aria-label="下一篇">下篇'+G.icon('next')+'</button></footer></article>'
  $('.ca-lines').replaceChildren(...v.story.split('\n').map(s=>{const p=document.createElement('p');p.textContent=s;return p}))
  const pic=$('.ca-pic')
  stamp($('.ca-verso canvas'),v.id)
  pic.onclick=()=>{
   const flipping=pic.getAttribute('aria-pressed')!=='true'
   pic.setAttribute('aria-pressed',String(flipping))
   pic.setAttribute('aria-label',flipping?v.habit+'  翻回插画':'翻到背面，看看'+v.cn+'的习惯')
   G.tone('paper',flipping?1.32:.86,.53)
  }
  $('.ca-by').onclick=()=>G.detail(v.id)
  $('.ca-locale').onclick=()=>G.go('map/'+(i+1))
  $('.ca-send').onclick=()=>G.share('shelf/'+v.id,v.title)
  $('.ca-fup').onclick=()=>{font=clip(font+1,-1,3);fontSize();keep('size',font)}
  $('.ca-fdown').onclick=()=>{font=clip(font-1,-1,3);fontSize();keep('size',font)}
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
 G.localBack=()=>index.close()
 if(opened)read(id,0,false,true);else appear()
 watch($('.ca-desk'),deskNow)
 swipe(page,d=>{if(opened)read(id+d,d)},bag)
 listen(document,'keydown',e=>{
  if(document.querySelector('dialog[open]')||e.altKey||e.metaKey||e.ctrlKey||e.defaultPrevented)return
  if(opened&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){
   const d=e.key==='ArrowRight'?1:-1;e.preventDefault();read(id+d,d)
  }
 })
 return ()=>{clearTimeout(hold);progress();index.restore();bag.release()}
}
})()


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
G.rooms.world=(el,_,G)=>{
 el.innerHTML='<div class="paint33"><picture><source media="(max-aspect-ratio: 19/20)" srcset="art/river/tall.webp"><img fetchpriority="high" alt="" src="art/river/river.webp"></picture><canvas aria-hidden="true"></canvas></div>'
 const field=el.firstChild,layout=matchMedia('(max-aspect-ratio: 19/20)'),arrival=performance.now()
 let finger,glow=-1,stars=-1e4,move=-1e4,up=-1e4,route=false,stop,links=[],arm=0,letter=null
 const spots=[
 ['shows','看动画','curtain',[313,480,384,280],[216,967,272,256]],
 ['map','世界地图','water',[305,763,332,188],[178,1328,296,189]],
 ['shelf','读故事','paper',[1278,356,350,266],[576,655,363,250]],
 ['cast','遇见居民','wood',[1498,556,203,146],[676,1035,171,154]],
 ['play','玩游戏','light',[795,217,300,298],[289,351,338,336]],
 ['cast/11','格鲁','step',[1040,614,248,337],[511,1276,275,391]]
 ]
 function position(){
  const w=el.offsetWidth,h=el.offsetHeight,m=layout.matches
  const ratio=w/h,W=m?824:1672,H=m?1908:941
  const pw=m?min(w,h*.532):min(max(w,min(h*W/H,w*1.126)),h*2.1),ph=m?max(h,min(w*H/W,h*1.159)):min(max(h,min(w*H/W,h*1.124)),w*.677)
  const top=-(ph-h)*(m&&ph>h?.36:.5)
  field.classList.toggle('pillar',pw<w-.1||ph<h-.1)
  Object.assign(field.style,{width:pw+'px',height:ph+'px',left:(w-pw)/2+'px',top:top+'px'})
  for(let i=0;i<spots.length;i++){
   const [x,y,bw,bh]=spots[i][m?4:3]
   Object.assign(links[i].style,{left:100*x/W+'%',top:100*y/H+'%',width:100*bw/W+'%',height:100*bh/H+'%'})
  }
 }
 const enter=i=>{
   if(route)return
   const now=performance.now(),[dest,label,tone]=spots[i]
   G.tone(tone)
   if(i===5&&now-arm>3800){up=now;arm=now;links[i].classList.add('whisper');return}
   route=true
   const b=links[i];b.classList.add('whisper')
   field.style.transformOrigin=b.style.left+' '+b.style.top
   field.classList.add('enter-'+dest.split('/')[0],'entering')
   stop=setTimeout(()=>G.go(dest),G.reduced?0:540)
 }
 for(let i=0;i<spots.length;i++){
  const b=G.button('',()=>enter(i),'pier33');b.setAttribute('aria-label',spots[i][1]);b.append(G.el('span','',spots[i][1]))
  b.onfocus=()=>glow=i;b.onblur=()=>glow=-1;b.onpointerenter=()=>glow=i;b.onpointerleave=()=>glow=-1
  links.push(b);field.append(b)
 }
 arm=-5e3
 const sky=G.button('',()=>{if(performance.now()-stars>2700){stars=performance.now();G.tone('bell',1.46,.55)}},'drop33')
 sky.setAttribute('aria-label','碰一下星星');field.append(sky)
 position()
 const ro=new ResizeObserver(position);ro.observe(el)
 const trail=e=>{const r=field.getBoundingClientRect();finger=[e.clientX-r.left,e.clientY-r.top];move=performance.now()}
 el.addEventListener('pointermove',trail);el.addEventListener('pointerdown',trail)
 G.ambient('river')
 const clean=nursery(field,(c,w,h,t,sec)=>{
   const m=layout.matches,W=m?824:1672,H=m?1908:941,sx=w/W,sy=h/H,z=min(sx,sy),idle=t-move,tm=G.reduced?0:sec
   c.save();c.scale(sx,sy)
   let [mx,my]=finger?[finger[0]/sx,finger[1]/sy]:[.44*W,.18*H]
   const [cx,cy,sz]=m?[289,351,172]:[795,217,154]
   const [tx,ty]=m?[216,1025]:[310,552], [gx,gy,gh]=m?[509,1491,393]:[1051,768,343]
   const [bx,by]=m?[181,1391]:[305,823]
   const [ex,ey]=m?[676,1049]:[1497,555]
   const [starX,starY]=m?[543,91]:[1083,74]
   // The missing licence to shine. A tiny notch retains the broken pastel edge.
   const x=cx-sz*.688,y=cy+sz*.665
   c.save();c.translate(x,y);c.rotate(-.64)
   c.beginPath();c.ellipse(0,0,sz*.22,sz*.20,0,0,2*PI);c.clip();c.fillStyle='#0b2858';c.fillRect(-48,-48,96,96)
   for(let j=0;j<17;j++)zig(c,[-53,-38+j*4,43,-35+j*4],2.8,['#183974','#294883','#111d48'][j%3],j+5,.18)
   c.restore()
   // Three soap spheres squeeze through the notch in turn.
   const pulse=glow===4?.41:((G.reduced?3:tm)+.87)%7/7
   if(pulse<.85){
    let f=E(pulse,0,.65),p=sin(PI*min(1,pulse/.85)),r=sz*(.08+.12*p)
    c.save();c.translate(x-sz*(.085+f*.55),y+sz*(.05-f*.64));c.globalAlpha=p*.98
    for(let j=0;j<3;j++){
      c.beginPath();c.ellipse(0,0,r*(1-.027*j),r*(1+.014*j),0,.2+j*.95,4.3+j*.95);c.strokeStyle=['#82cbee','#f2b398','#9dd5c7'][j];c.lineWidth=2.65;c.stroke()
    }
    zig(c,[-r*.63,-r*.31,-r*.58,-r*.53,-r*.29,-r*.71],4,'#fff2cc',63,.08)
    c.restore()
   }
   const fade=E(t-arrival,50,1020)
   let opening=max(0,1-fade)
   const direct=look(mx-gx,my-gy+gh*.58)
   const a=t-up
   let bend=sin(E(a,30,820)*PI)-.13*sin(E(a,820,1130)*PI),intro=G.reduced?0:opening
   let gaze=a<620?[-.68,.72]:a<1820?[.02,.05]:idle>4900?(sin(tm*.62)>.2?[-.83,-.49]:[.74,.21]):direct
   let blink=max(0,1-Math.abs(tm%4.8-4.5)*12)
   c.save()
   c.translate(tx,ty);c.scale(z/sx,z/sy)
   const actor=16
   G.actorDraw(c,actor,0,0,m?92:122,m?88:115,tm,tm*1000%7810,look(mx-tx,my-ty),blink)
   c.restore()
   // Very small ripples, each dry stroke is independent of the paper.
   if(!G.reduced)for(let i=0;i<13;i++){
     let phase=tm*.46+i*.224,k=phase%1
     let xx=(i<5?bx:cx)+(i%2?1:-1)*(23+(71*i)%169+k*32)
     let yy=i<5?by+2+(i*17)%50:(m?1144:606)+(i*31)%(m?301:103)
     c.globalAlpha=.73*sin(PI*k)
     zig(c,[xx,yy,xx+17,yy-1,xx+23+k*16,yy],3,i<5?'#7fdbb6':'#ffe687',5+i,.12)
   }
   c.globalAlpha=1
   let care=look(mx-ex,my-ey)
   eyes(c,ex,ey,15,care,Math.max(0,1-Math.abs(tm%4.5-1.8)*7))
   if(glow===3||tm%17>13)eyes(c,ex+(m?-30:38),ey+26,8,[-.9,-.4],blink)
   if(glow===2||tm%14>10.4){
     let [u,v]=m?[588,657]:[1309,337]
     eyes(c,u,v,m?10:12,look(mx-u,my-v),blink)
   }
   if(!G.reduced){
     let s=t-stars
     if(s<2750){
       c.fillStyle='#09214d';c.beginPath();c.arc(starX,starY,23,0,PI*2);c.fill()
       let f=E(s,0,470)-E(s,1060,2670)
       c.save();c.translate(starX+26*f+sin(s*.017)*f*6,starY+f*(m?342:302)+8*f*sin(s*.021));c.rotate(.4*f*sin(s*.014))
       zig(c,[-20,-6,20,-6,-12,15,0,-19,12,16,-20,-6],6,'#fcb52b',32,.07);c.restore()
     }
     let n=tm%6.85
     if(n<1.1){
       c.globalAlpha=.9*sin(n/1.1*PI)
       let [u,v]=m?[191,1330]:[308,751]
       zig(c,[u-26,v-55,u-37,v-72],4,'#ffe291',11,.085)
       zig(c,[u+13,v-59,u+14,v-80],4,'#ffe291',42,.085)
       c.globalAlpha=1
     }
   }
   c.save();c.translate(gx,gy);c.scale(z/sx,z/sy)
   for(let j=0;j<6;j++)zig(c,[-129+7*j,-4+j*2,53,-6+j*2,87,-5+j*2],3,'#29222b9f',32+j,.23)
   const lift=E(a,0,530)*(1-E(a,730,1640))
   I.ger.draw(c,0,0,gh,tm,{gaze,blink,lean:-.019-.068*bend-.034*intro,far:[-gh*(.263+.081*lift),-gh*(.315+.267*lift)],near:[gh*(.24-.02*bend),-gh*(.235+.032*bend)],swing:-.12*intro+.22*sin(a*.013)*lift+.035*sin(tm*1.83)})
   c.restore()
   if(a>=3600&&!route)links[5].classList.remove('whisper')
   c.restore()
 },19)
 return ()=>{ro.disconnect();clean();clearTimeout(stop);el.removeEventListener('pointermove',trail);el.removeEventListener('pointerdown',trail)}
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
G.rooms.cast=(node,param,G)=>{
 node.innerHTML='<canvas aria-hidden="true" class="ink33"></canvas><canvas class="living33" aria-hidden="true"></canvas>'
 let id=G.cast[+param-1]?.id||11,zone=0,mx,my,viewing=-10000,then=performance.now(),poked=-1e6,lastPass=0,xpos=0,ypos=0,dx=0,sign=0
 let discover=()=>G.detail(id)
 const hit=head(node,'see33','',poke);hit.setAttribute('aria-label','碰一碰这位居民')
 const note=G.el('div','tag33');note.setAttribute('aria-live','polite');node.append(note)
 const quote=G.el('p'),name=G.button('',discover);note.append(quote,name)
 const roll=head(node,'index33','居民簿',()=>G.directory('居民'))
 const reveal=head(node,'bio33','碰一碰',poke)
 const set=(a,b,r)=>{mx=a;my=b;viewing=r}
 const move=e=>set(e.clientX,e.clientY,performance.now())
 node.addEventListener('pointermove',move)
 function poke(){
  let t=performance.now()
  if(t-poked>920&&t-poked<12500){discover();return}
  poked=t;let q=I.cues[id]
  G.tone(['wood','bell','step','clock','paper','tap','water'][id%7],.65+(id*3%13)*.06,.84)
  quote.textContent=q;name.innerHTML=G.cast[id-1].cn+' · '+G.cast[id-1].en+G.icon('next')
  note.classList.add('speaking');reveal.hidden=true
 }
 function resize(){
   const w=node.clientWidth,h=node.clientHeight
   const x=w*.5,y=h*(h<490?.665:.675)
   const dim=min(w*.665,h*.455)
   Object.assign(hit.style,{left:(x-dim*.54)+'px',top:(y-dim*1.025)+'px',width:dim*1.08+'px',height:dim*1.09+'px'})
   surface(node,(c,w,h)=>{
     const tones=[['#0d203e','#245986','#fff0c9'],['#1a2d40','#145560','#ffdb8b'],['#201e41','#523c70','#f9be79'],['#22224b','#2d4e82','#fff0c9'],['#142d3d','#164860','#f5dd9c'],['#192547','#313b78','#ffdf92']][max(0,zone)]
     let R=rng(1800+zone)
     plains(c,w,h,tones[0],[tones[1],'#817989','#152556'],33+zone)
     const radius=min(h*.322,w*.41),cy=y-dim*.516
     c.save();c.translate(x,cy)
     const lamp=ring(0,0,radius,radius*1.012,radius*.013)
     fill(c,lamp,[tones[2],'#e7b760','#fff4cf'],[-radius,-radius,2*radius,2.08*radius],-.61,6784,2,1,'#d69e53')
     c.restore()
     for(let j=0;j<38;j++){
        let xx=w*R(),yy=h*R()*.6
        if(Math.hypot(x-xx,cy-yy)<radius+7)continue
        if(j%6===1)point(c,xx,yy,min(w*.021,12)*R()+4,'gold',j)
        else edge(c,[xx,yy+2,xx+2,yy-1],R()*5,'#ffefbe',j,.08)
     }
     // Two close trunks. The edge of the wood is pulled back to form the mouth of the clearing.
     for(let side of [-1,1]){
      c.save();c.translate(side===1?0:w,0);c.scale(side,1)
      let left=max(.018*w,(w-dim*1.48)*.5)
      for(let i=0;i<3;i++){
       let u=left*(.84-.31*i),v=u+w*.075
       const col=[['#163d50','#09213d','#376066'],['#0d263b','#041936','#1b4552'],['#051834','#051632','#102747']][i]
       const p='M'+(u-w*.52)+' -30H'+(v)+' Q'+(u-w*.06)+' '+h*.39+' '+u+' '+h*.56+' L'+(u+w*.028)+' '+y+' L-10 '+(y+h*.12)+'Z'
       fill(c,p,col,[-10,-3,v+45,h*.84],-1.5,i+15,1,.22,'#051932')
       for(let m=0;m<6;m++){let yy=R()*h*.40,L=w*(.045+R()*.097);edge(c,[u-10,yy,u+L*.53,yy-18,u+L,yy-72],R()*8+3,col[0],m)}
      }
      c.restore()
     }
     const dirt='M-10 '+(y-9)+' Q'+x+' '+(y-29)+' '+(w+10)+' '+y+'V'+(h+5)+' H-10Z'
     fill(c,dirt,['#0d3741','#082237','#184b52'],[-10,y-35,w+20,h-y+45],-.24,395,2,.15,'#0b2337')
     for(let j=0;j<63;j++){
       let r=R()*dim*.56,off=R()*dim*.084
       edge(c,[x-r,y+off-dim*.046,x+r*.36,y+off-dim*.048,x+r,y+off-dim*.058],R()*3+.75,['#e49943','#ffc059','#ffe6a0','#c48334'][j%4],j,.165)
     }
     grass(c,w,h,1)
   })
 }
 function bind(delta=0){
   const l=I.queue;id=l[(l.indexOf(id)+delta+l.length)%l.length]
   zone=G.zones.findIndex(z=>z[0]===G.cast[id-1].place)
   sign=delta;poked=-1e6;then=performance.now()
   note.classList.remove('speaking');name.textContent='';quote.textContent='';reveal.hidden=false
   G.set('cast/'+id);if(delta)G.tone('wind',.8+id%7*.05)
   resize()
 }
 nav(node,'prev','前一位',()=>bind(-1));nav(node,'next','后一位',()=>bind(1))
 const exit=events(node,bind,true),ro=new ResizeObserver(resize);bind();ro.observe(node)
 G.ambient('night')
 const clean=G.nursery(node,(c,w,h,t,sec)=>{
   const dim=min(w*.665,h*.455),x=w*.5,y=h*(h<490?.665:.675)
   let ms=t-poked,age=t-then,dt=t-viewing,clk=G.reduced?0:sec
   let jump=G.reduced?1:E(age,40,590),l=G.look((mx??0)-x,(my??0)-y+dim*.6)
   if(dt>3500)l=dt<6100?[-.8,-.38]:sin(clk*.75)>.72?[.94,-.22]:[.28,.48]
   if(ms<1300)l=[-.1,.06]
   let blink=max(0,1-abs(clk%5.25-4.93)*11)
   if(!G.reduced&&jump<1){
    c.save();c.translate(sign*(1-jump)*dim*.24,0);c.beginPath();c.rect(0,y-dim*1.3,w,dim*1.32);c.clip()
   }
   const motion=ms<2850?ms:!G.reduced&&dt>6000&&age>7900&&age%12400<1620?age%12400:-1
   for(let i=0;i<5;i++)edge(c,[x-dim*.23+i,y+i-2,x+dim*.03,y+i,x+dim*(.28+.04*sin(i)),y-1+i*.39],2.25,'#111d2f',36+i,.13)
   G.actorDraw(c,id,x,y+(1-jump)*dim,dim,dim,clk,G.reduced?(ms<2800?570:-1):motion,l,blink)
   if(!G.reduced&&jump<1)c.restore()
   if(ms>3200||ms<0){let p=E(age,2400,2840)-E(age,6100,6580);if(p>0&&!G.reduced)G.eyes(c,w*.135,h*.74,min(w*.016,10),[.81,-.4],1-p)}
 },22)
 return ()=>{exit();clean();ro.disconnect();node.removeEventListener('pointermove',move)}
}
G.rooms.play=(node,param,G)=>{
 node.innerHTML='<canvas class="ink33"></canvas><canvas class="living33"></canvas><div class="toybox33"></div><div class="go33"></div>'
 let ix=+param>=1&&+param<=6&&Number.isInteger(+param)?+param-1:-1
 const holder=node.querySelector('.toybox33'),launch=node.querySelector('.go33'),notes=['bell','paper','wood','clock','water','tap']
 const positions=[],targets=[],g=G.games
 let rope=0,touched=-1,drag={},tip,hit=-1e4
 const go=G.link('','#','punch33'),help=G.button('',()=>G.share('play/'+(ix+1),g[ix][0]),'share33')
 help.innerHTML=G.icon('share');help.setAttribute('aria-label','分享这个游戏')
 launch.append(go,help)
 const dShift=(w,d)=>min(w*.019,d*.105)
 function choose(i,sound=true){
  let n=performance.now()
  if(sound){G.tone(notes[i],[.75,1,1.15,1.22,1.48,1.73][i]);hit=n}
  if(ix===i&&sound&&drag.distance<8){location.href=g[i][2];return}
  ix=i;G.set('play/'+(i+1))
  go.setAttribute('aria-label','开玩 '+g[i][0]);go.innerHTML=g[i][0]+G.icon('play');go.href=g[i][2];launch.hidden=false
  for(let j=0;j<6;j++)targets[j].setAttribute('aria-pressed',j===ix)
 }
 function resize(){
   surface(node,(c,w,h)=>{
     const tall=w/h<1.05,row=tall?3:6,low=h<460
     const dim=min(w*.775/row,h*(tall?.186:.265)),step=min(w*.915/row,dim*1.65),shift=[.31,.227,.29,.265,.32,.235]
     plains(c,w,h,'#173657',['#010e2b','#75bfd6','#c4af83'],342)
     for(let j=0;j<2;j++){
       const down=j===1?h*.845:h*.063
       let pts=[],R=rng(21+j)
       for(let i=0;i<=40;i++)pts.push(w*i/40,down+sin(i/40*PI)*h*(j?-.056:.062))
       let p='M-4 '+(j?h+3:-3)+' L'+pts.join(' ')+'H'+(w+4)+' V'+(j?h+3:-3)+'Z'
       fill(c,p,j?['#993324','#692436','#bb492d']:['#0c233e','#081b3d','#153e57'],[-4,j?h*.765:-3,w+8,h*.245],j?-.87:-1.33,121+j,2,.19)
       edge(c,pts,4,'#e5a751',231+j)
       if(j===0){for(let i=0;i<9;i++){let x=w*(i+.5)/9,y=down+sin((i+.5)/9*PI)*h*.062;point(c,x,y-17,5+R()*4,'gold',72+i)}}
     }
     const R=rng(36)
     for(let j=0;j<w*.044;j++){
      let x=R()*w,y=(.16+.54*R())*h
      if(j%6===0)point(c,x,y,max(4,dim*.043),'chalk',j)
      else edge(c,[x,y,x+2,y+2],1.5+R()*3,'#f7dec5',j)
     }
     for(let i=0;i<6;i++){
      let x=w*.5+((i%row)-(row-1)/2)*step,y=h*(tall?(.29+Math.floor(i/row)*.25+(i%3===1?-.044:.01)):.196+shift[i]*.66)
      if(low)y=h*.41+(i%2===1?-12:0)
      if(tall)x+=(i<3?-1:1)*dShift(w,dim)
      let z=.064*h+sin(x/w*PI)*h*.061
      positions[i]={x,y,z,d:dim}
      Object.assign(targets[i].style,{left:x-dim/2+'px',top:y-dim/2+'px',width:dim+'px',height:dim+'px'})
     }
   })
 }
 for(let i=0;i<6;i++){
    const b=G.button('',null,'toy33');b.setAttribute('aria-label',g[i][0]);targets.push(b)
    let sprite=G.el('i');sprite.style.backgroundPosition=(i%3)*50+'% '+Math.floor(i/3)*100+'%';b.append(sprite)
    holder.append(b)
    b.onpointerdown=e=>{if(touched!==-1)return;touched=i;drag={id:e.pointerId,x:e.clientX,y:e.clientY,v:0,distance:0};b.setPointerCapture(e.pointerId)}
    b.onpointermove=e=>{if(touched===i&&drag.id===e.pointerId){let d=e.clientX-drag.x;drag.v=max(-.35,min(.35,d/positions[i].d*.4));drag.distance=max(abs(d),abs(e.clientY-drag.y))}}
    b.onpointerup=e=>{if(touched!==i)return;touched=-1;choose(i)}
    b.onpointercancel=b.onlostpointercapture=()=>{if(touched===i)touched=-1}
    b.onclick=e=>{if(e.detail===0&&!e.pointerType){drag={distance:0};choose(i)}}
 }
 launch.hidden=ix<0
 if(ix>=0)choose(ix,false)
 const another=d=>choose((ix+d+6)%6),clear=events(node,another,false)
 const ro=new ResizeObserver(resize);ro.observe(node);resize()
 G.ambient('wood')
 const more=head(node,'index33','更多游戏',()=>{G.sheet('arcade');let view=document.querySelector('#view');view.append(G.el('h2','','游乐场'))
 for(let [t,,h] of g)view.append(G.link(t,h,'entry'))
 for(let [t,h] of [['林间乐团',G.wrap+'格鲁莫 · 林间乐团.html'],['倒片机',G.home+'cut'],['全部旧作',G.home+'play']])view.append(G.link(t,h,'entry'))
 })
 const clean=G.nursery(node,(c,w,h,t,sec)=>{
   let tm=G.reduced?0:sec,row=w/h<1.05,dt=(t-hit)*.001,active=dt<2.45
   for(let i=0;i<6;i++){
    let {x,y,d,z}=positions[i],s=touched===i?drag.v:ix===i&&active?Math.exp(-dt*2.2)*((drag.v||0)*cos(dt*10)+.153*sin(10*dt)):0
    let swing=G.reduced?0:s+.022*sin(tm*1.96+i*1.37)
    const span=max(1,y-z),margin=d*.552
    swing=max(-Math.asin(min(1,max(0,(x-margin)/span))),min(swing,Math.asin(min(1,max(0,(w-x-margin)/span)))))
    let ox=(y-z)*sin(swing),oy=(y-z)*(cos(swing)-1)
    const u=x+ox,f=y+oy
    edge(c,[x,(row&&i>=3?positions[i-3].y+positions[i-3].d*.49:z),x+ox*.55+1,(row&&i>=3?positions[i-3].y+positions[i-3].d*.49:z)*.45+f*.55,u,f],2.1,i===ix?'#ffb632':'#fce5b3',17+i)
    if(ix===i){
       for(let j=0;j<9;j++){
        let a=j*PI/4.5+.35,r=d*.547
        if(sin(a)<-.78)continue
        edge(c,[u+cos(a)*r,f+sin(a)*r,u+cos(a)*(r+9),f+sin(a)*(r+9)],3,'#ffde77',37+j)
       }
    }
    targets[i].style.transform='translate('+ox+'px,'+oy+'px) rotate('+(-swing)+'rad)'
   }
   if(!row&&h>500)G.actorDraw(c,11,w*.5,h*.796,w*.185,h*.205,tm,dt*1e3,G.look((positions[max(ix,0)].x-w*.5)*.5,-h*.25),0)
   if(row&&ix<0)G.eyes(c,w*.5,h*.69,min(15,w*.028),[sin(tm),-.66],max(0,1-abs(tm%5-4)*14))
 },22)
 return ()=>{clean();clear();ro.disconnect()}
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
 bill.append(G.el('h1','',bag?'带走一点月光':'散场以后'))
 const update=i=>{cover.src='art/'+covers[i]+'.webp';cover.alt=list[i][0]}
 update(0)
 list.forEach(([title,sub,f],i)=>{
   let href=bag?f:sub[0]==='#'?G.home+sub.slice(1):G.wrap+sub
   let a=G.link(title,href,'lines');if(bag){a.append(G.el('small','',sub));if(i!==4)a.download=f.split('/').pop()}
   a.onpointerenter=a.onfocus=()=>update(i)
   bill.append(a)
 })
 bill.append(G.link(bag?'去后台':'去行李房',bag?'#studio':'#carry','small'))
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
;
(()=>{
const G=window.GR,D=document,d=D.querySelector('#panel'),back=D.querySelector('#return')
let cleanup,scene='',stack=[],node,here=''
const names={intro:'最后一排',world:'格鲁莫世界',shows:'放映室',map:'世界地图',play:'游乐场',cast:'居民',shelf:'夜读',carry:'行李房',new:'新到',studio:'后台'}
const alias={curtain:'cast',cinema:'shows',atlas:'map',games:'play',stories:'shelf',downloads:'carry',start:'world',content:'world',directory:'world'}
const close=()=>{if(d.open){d.close();G.clearView()}}
G.go=(s,replace=false)=>{
 close()
 if(location.hash==='#'+s){route();return}
 if(replace){G.set(s);route(true)}else location.hash=s
}
G.set=s=>{try{history.replaceState(null,'','#'+s);here=s}catch{location.replace('#'+s)}}
G.openingDone=()=>{G.save('gr33.visited',1);G.go('world',true)}
G.back=()=>{
 if(d.open){close();return}
 if(G.localBack?.())return
 if(scene==='intro')G.openingDone()
 else if(stack.length){let s=stack.pop();G.go(s,true)}
 else if(scene!=='world')G.go('world',true)
}
function route(replacing=false){
 let raw=location.hash.slice(1)||(!G.read('gr33.visited')?'intro':'world')
 let [r,param='']=raw.split('/')
 let name=alias[r]||r
 if(!G.rooms[name])name='world'
 if(scene&&name!==scene&&!replacing&&scene!=='intro'){
   if(stack.at(-1)===raw)stack.pop()
   else if(name!=='world')stack.push(here)
 }
 if(name==='world'||name==='intro')stack=[]
 close()
 cleanup?.();G.localBack=null;G.ambient('silence')
 if(node){
   node.hidden=true
   // Release detached high-DPI back buffers. Scene data, letter offset and atlas transform remain in their modules.
   for(let can of node.querySelectorAll('canvas')){can.width=1;can.height=1}
   if(scene!=='new')node.replaceChildren()
 }
 scene=name;here=name+(param?'/'+param:'')
 D.body.dataset.room=scene;D.title=names[scene]+' · GRUMO'
 back.hidden=name==='world'
 back.innerHTML=name==='intro'?'跳过':G.icon('back')
 back.setAttribute('aria-label',name==='intro'?'跳过开场':'返回')
 node=D.querySelector('#room-'+name);node.hidden=false
 window.scrollTo(0,0)
 cleanup=G.rooms[name](node,param,G)
 if(r==='directory'){G.set('world');G.directory()}
}
back.onclick=()=>G.back()
D.addEventListener('keydown',e=>{if(e.key==='Escape'&&!d.open&&!e.defaultPrevented){G.back();e.preventDefault()}})
window.addEventListener('hashchange',()=>route())
window.addEventListener('pageshow',e=>{if(e.persisted)G.ambient(D.body.dataset.room==='world'?'river':'night')})
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./sw.js').catch(()=>{})
G.fresh()
route()
})();