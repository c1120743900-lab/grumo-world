const GeruoHall=(()=>{
 let dispose=()=>{},ac=null,pending,storeAngle=1
 const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],N=id=>PublicNames[+id-1]
 const num=i=>String(i).padStart(2,'0'),groups=[11,20,16,35,6,1,34,7,17,18,25,8,15,28,2,23,24,13,5,31,4,26,22,14,3,19,27,30,33,10,32,9,12,29,21]
 const img=i=>`<img src="../../18/格鲁莫世界/assets/dusk/${i}.webp" alt="${N(i).cn}的故事插画">`
 function tap(spot=0,open=true){
   try{ac??=new AudioContext();if(ac.state==='suspended')ac.resume()
   const base=[330,370,277,247,220,294][spot]||294
   const tone=(hz,at,d,v,kind)=>{
    const o=ac.createOscillator(),g=ac.createGain(),a=ac.currentTime+at
    o.type=kind;o.frequency.setValueAtTime(hz,a);o.frequency.exponentialRampToValueAtTime(hz*.997,a+d)
    g.gain.setValueAtTime(.00001,a);g.gain.exponentialRampToValueAtTime(v,a+.011)
    g.gain.exponentialRampToValueAtTime(.00001,a+d);o.connect(g).connect(ac.destination);o.start(a);o.stop(a+d+.02)}
   tone(base*(open?1:1.5),0,.49,.064,'triangle')
   tone(base*(open?1.5:1),[.17,.10,.08,.27,.32,.14][spot],.85,.062,'sine')
   tone(3.006*base,.008,.12,.021,'sine')
   }catch{}
 }
 function home(){
 return `<section class="gIntro"><div class="gInvite">
  <div class="gCap"><a href="#person/11">格鲁 <i>Geruo</i></a>　和　<a href="#person/19">索尔 <i>Sol</i></a></div>
  <h1>别<em>抬</em>头</h1>
  <p>索尔一抬头，泡泡就破了。<br>这回，格鲁伸出了手。</p>
  <div class="gAct"><a class="gGo gMovie" href="#watch/pop">▶　看动画　<small>32 秒</small></a><a class="gInk" href="还没落地.html" aria-label="点一下吹风，玩《还没落地》">点一下吹风</a></div></div>
  <a class="gArt gMovie" href="#watch/pop" aria-label="播放《别抬头》，32 秒"><img src="assets/pop.webp" alt="没睡的山上，格鲁和索尔一起望着泡泡，格鲁正要伸手托住它。"><span class="gSeal" aria-hidden="true">▶</span></a></section>
  <div class="gIndex"><div class="qSteps"><a href="../格鲁莫世界·别抬头.html#gift">手翻书《下一拍》　↗</a><a href="#watch/mirror" class="gMovie">上一部《我不看》</a><a href="#cinema">全部动画　→</a></div><div class="gBand"><div><small>GRUMO　 /　格鲁莫世界</small><h2>跟格鲁去串门。</h2></div><a class="gInk" href="#lamp/11">翻开格鲁的夜访簿　→</a></div>
 <div class="gTrio">${[[20,'诺眠','哪个眼睛还醒着？'],[34,'修伊','他读书时，书也在读你。'],[6,'莫里','还有一只手没道别。']].map(([i,n,t])=>`<a href="#lamp/${i}">${img(i)}<span>${n} <i>${N(i).en}</i></span><b>${t}</b></a>`).join('')}</div></div>
 <div class="gLast"><a href="#atlas"><img src="../../18/格鲁莫世界/assets/map.webp" alt="格鲁莫六地地图"></a><div><h2>一张票，六个地方。</h2><p>一张戏票上打下来的小圆片，<br>怎么成了山顶的太阳？</p><a class="gGo" href="#read/1">从第一篇读起　→</a>　<a class="gInk" href="#atlas">看地图</a></div></div>`
 }
 function more(){return `<section class="gMenu"><h1>还想做点什么？</h1>${[
 ['还没落地.html','还没落地','点一下，给泡泡送一阵风'],['../格鲁莫世界·别抬头.html#gift','手翻书《下一拍》','翻一翻，接住格鲁的泡泡'],['../../19/格鲁莫世界/河对面.html','河对面','朝水里挥挥手，看看谁会回应'],['../../19/格鲁莫世界·我不看.html#gift','旋转双面画','格鲁和沐澄的《我不看》'],['../../18/格鲁莫世界/把掌声放轻.html','把掌声放轻','按住一颗星，别吵醒桥下的鸭子'],['../../18/格鲁莫世界/两只手，一条河.html','拉开折页','拖一拖格鲁和珀恩的手'],['#frame','扶一幅画','格鲁和金吉的画框'],['#lamp/11','跟格鲁串门','35 张可带走的夜访卡'],['#relay','看全员登场','每人四秒，按暂停就能留下'],['#play','自己动手玩','拍照、剪信、听回声'],['#ticket/11','留张票给朋友','选一个人，收一封回信'],['#business','聊聊合作','展映、出版和空间试演'],['../成果总览.html','浏览全部作品','影片、互动、印本和六场特别放映'],['#archive','逛第一卷展厅','按原有顺序浏览']
 ].map(([u,t,s])=>`<a href="${u}"><strong>${t}</strong><span>${s}</span><i>↗</i></a>`).join('')}</section>`}
 function frame(){return `<section class="gFrame"><button class="gToy" aria-label="轻点画面，改变画框倾斜程度"><canvas width="540" height="960"></canvas></button><div><div class="gCap">格鲁 <i>Geruo</i>　×　金吉 <i>Gingie</i></div><h1>你来扶画。</h1><p id="frameMsg" aria-live="polite">点一下画框，看看金吉。</p>
 <div class="gAct"><button class="gGo" id="tilt">把画扶正</button><a class="gInk gMovie" href="#watch/geruo">看动画</a></div>
 <details class="gAdjust"><summary>自己调一调</summary><label class="gRange">正<input type="range" id="tiltVal" min="0" max="100" value="100" aria-label="画框倾斜程度">歪</label></details>
 <a class="gInk" href="#lamp/35">去金吉的家　→</a></div></section>`}
 function runFrame(){
 let end=false,anim=0,state=1,from=1,target=1,t0=0,prev=-200,epoch=performance.now()
 const cvs=q('.gToy canvas'),slider=q('#tiltVal'),go=q('#tilt')
 let msg=0,hold=null,didDrag=false
 cvs.onpointerdown=e=>{if(e.button!==0)return;hold={x:e.clientX,y:e.clientY,a:state};didDrag=false;cvs.setPointerCapture(e.pointerId)}
 cvs.onpointermove=e=>{
  if(!hold)return
  const delta=(e.clientX-hold.x)*-1+(e.clientY-hold.y)*.55
  if(Math.abs(delta)>9)didDrag=true
  if(didDrag)update(Math.max(0,Math.min(1,hold.a+delta/(cvs.clientWidth*.62))),true)
 }
 cvs.onpointerup=e=>{if(didDrag)tap(5,target>.5);hold=null}
 cvs.onpointercancel=()=>{hold=null;didDrag=false}
 const update=(a,instant=false)=>{
   from=state;target=a;t0=performance.now();if(!instant)epoch=t0+910;else if(a<.18&&state>=.18)epoch=t0;if(instant)state=from=target
   go.textContent=a<.5?'再歪一点':'把画扶正'
   clearTimeout(msg)
   msg=setTimeout(()=>{if(!end)q('#frameMsg').textContent=a<.18?'画正了。金吉还游得动吗？':a>.82?'金吉又游起来了。':'金吉跟着水走。'},instant?220:1420)
 }
 const flip=()=>{let a=target<.5?1:0;update(a);tap(5,a===1)}
 q('.gToy').onclick=()=>{if(!didDrag)flip();didDrag=false};go.onclick=flip;slider.oninput=()=>update(+slider.value/100,true)
 function loop(t){
   if(end)return
   anim=requestAnimationFrame(loop)
   if(t-prev<55)return;prev=t
   let u=Math.min(1,Math.max(0,(t-t0)/925));state=from+(target-from)*u*u*(3-2*u)
   slider.value=Math.round(state*100);drawGeruo(cvs,matchMedia('(prefers-reduced-motion:reduce)').matches?0:Math.max(0,t-epoch)/1000,state)
 }
 if(typeof drawGeruo==='function')anim=requestAnimationFrame(loop)
 else {let s=document.createElement('script');s.src='../../18/格鲁莫世界/geruo.js';s.onload=()=>{if(!end)anim=requestAnimationFrame(loop)};s.onerror=()=>q('#frameMsg').textContent='画框没能打开，可以先看动画。';document.body.append(s)}
 return ()=>{end=true;clearTimeout(msg);cancelAnimationFrame(anim)}
 }
 function lamp(c){
 const i=groups.indexOf(c.id),next=groups[(i+1)%35],prev=groups[(i+34)%35],n=N(c.id),story=NightLetters[c.id-1],v=story?story.lines:[c.habit]
 return `<section class="gLamp"><div class="gLampArt"><a href="#read/${c.id}">${img(c.id)}<small>日间画页　·　《${c.title}》</small></a></div>
 <article><div class="gCap">格鲁的夜访簿　/　${num(i+1)}　 <a href="#cast">全部角色 ↗</a></div>
 <h1><a href="#person/${c.id}">${personImage(c.id)}${c.name} <i>${n.en}</i></a></h1>
 <p class="gNote"><small>格鲁记于${c.place}</small>${v.map(l=>`<span>${l}</span>`).join('')}</p>
 <div class="gAct"><a href="#lamp/${next}" class="gGo" data-lamp>${i===34?'回到格鲁身边':'下一家　'+N(next).cn}　→</a><button class="gInk" id="postSave">保存这张卡</button></div>
 <div class="gTrail">${[11,19].includes(c.id)?'<a href="#watch/pop" class="gMovie">▶ 别抬头</a>':''}${[11,29].includes(c.id)?'<a href="#watch/mirror" class="gMovie">▶ 我不看</a>':''}${[11,17,18].includes(c.id)?'<a href="#watch/quiet" class="gMovie">▶ 轻一点</a>':''}<a href="#lamp/${prev}" data-lamp>← 上一家</a><a href="#read/${c.id}">读《${c.title}》</a></div></article></section>`
 }
 async function save(c,saveAs=true){
 if(!globalThis.GeruoCards){
    await (pending??=new Promise((ok,bad)=>{let s=document.createElement('script');s.src='../../18/格鲁莫世界/cardInk.js';s.onload=ok;s.onerror=bad;document.head.append(s)}))
 }
 const art=new Image();art.src=GeruoCards[c.id-1];await art.decode()
 const canvas=document.createElement('canvas');canvas.width=1200;canvas.height=1740;const ctx=canvas.getContext('2d')
 const n=N(c.id),i=groups.indexOf(c.id),v=NightLetters[c.id-1].lines
 const font='"Noto Serif SC","Source Han Serif SC","STSong","Songti SC","SimSun",serif'
 ctx.fillStyle='#fff6df';ctx.fillRect(0,0,1200,1740);ctx.fillStyle='#16365a';ctx.font='bold 34px sans-serif'
 ctx.fillText('格鲁的夜访簿     /     '+num(i+1),86,94);ctx.textAlign='right';ctx.fillText('格鲁记于'+c.place,1114,94);ctx.textAlign='left'
 ctx.drawImage(art,91,146,1018,1018)
 const [cx,cy,a,raw='crowd',W=1122,H=1402]=coords[c.id],sz=Math.min(a,W,H),src=new Image()
 src.src=ticketArt[raw];await src.decode()
 ctx.save();ctx.beginPath();ctx.arc(1048,1269,65,0,Math.PI*2);ctx.clip()
 ctx.drawImage(src,Math.max(0,Math.min(cx-sz/2,W-sz)),Math.max(0,Math.min(cy-sz/2,H-sz)),sz,sz,983,1204,130,130);ctx.restore()
 ctx.font='900 88px '+font;ctx.fillText(c.name,84,1304);const L=ctx.measureText(c.name).width;ctx.font='italic bold 60px Georgia,serif';ctx.fillStyle='#bd3926';ctx.fillText(n.en,112+L,1304)
 ctx.fillStyle='#152c44';ctx.font='500 46px '+font
 v.forEach((r,j)=>{ctx.fillText(r,90,1416+76*j,1020)})
 ctx.fillStyle='#153e85';ctx.font='bold 31px sans-serif';ctx.fillText('G R U M O     格鲁莫世界',90,1668);ctx.textAlign='right';ctx.font='italic 32px Georgia,serif';ctx.font='500 30px '+font;ctx.fillText('日间画页　《'+c.title+'》',1108,1668)
 if(saveAs){const a=document.createElement('a');a.download=num(i+1)+'-'+c.name+'-'+n.en+'.png';a.href=canvas.toDataURL();a.click()}
 return canvas
 }
 function visit(page,c,a){
 let host=q('#main');const only=(s,root=host)=>root.querySelector(s)
 if(page==='frame')return runFrame()
 if(page==='lamp'){q('#postSave').onclick=async e=>{const k=e.currentTarget;k.textContent='正在印卡…';try{await save(c);k.textContent='再存一张'}catch{k.textContent='重新保存';pending=null}};return}
 if(page==='cast'){
  q('.heading h1').textContent='35 位邻居'
  q('.heading p').textContent='点一张脸，认识它。也可以直接搜中文名、英文名或住处。'
  q('.heading .eyebrow').textContent='格鲁莫世界　/　居民册'
  q('#search').placeholder='试试 Geruo 或 格鲁'
  const list=q('.directory')
  groups.forEach(id=>{const el=list.querySelector('a[href="#person/'+id+'"]');el.querySelector('b').insertAdjacentHTML('beforeend','<i>'+N(id).en+'</i>');list.append(el)})
  const d=q('.roster>div:nth-child(2) .actions');d.innerHTML='<a class="gInk" href="#lamp/11">跟格鲁串门</a><a class="gInk" href="#relay">看全员影集</a>'
 }
 if(page==='person'){
  let n=N(c.id);q('.bio h1').insertAdjacentHTML('beforeend',' <i>'+n.en+'</i>')
  if(n.members)q('.bio h1').insertAdjacentHTML('afterend',`<p class="gDuo">${n.members.map(a=>a.join(' ')).join('　·　')}</p>`)
  let d=only('.bio article .actions'),s=only('.bio .solid')
  d.insertAdjacentHTML('afterbegin',`<a href="#lamp/${c.id}" class="gInk">夜访卡</a>`);d.prepend(s)
  let extra=[...d.children].slice(2);if(extra.length){let b=document.createElement('details');b.className='gFold';b.innerHTML='<summary>更多互动</summary>';b.append(...extra);d.after(b)}
  if([11,17,18].includes(c.id))d.insertAdjacentHTML('beforeend','<a href="#watch/quiet" class="gMovie gInk">▶ 轻一点</a>')
  if(c.id===11||c.id===35)d.insertAdjacentHTML('afterbegin','<a href="#watch/geruo" class="gMovie gInk">▶ 歪一点，正好</a>')
 }
 if(page==='person'&&[11,29].includes(c.id)){
    q('.bio .actions').insertAdjacentHTML('afterbegin','<a href="#watch/mirror" class="gMovie gInk">▶ 我不看</a>')
  }
  if(page==='person'&&[11,19].includes(c.id)){
    q('.bio .actions').insertAdjacentHTML('afterbegin','<a href="#watch/pop" class="gMovie gInk">▶ 别抬头</a>')
  }
  if(page==='atlas'){
  q('.heading h1').textContent='想去哪儿？'
  q('.heading p').textContent='点地名，直接看一部发生在那里的动画。'
  q('.heading .eyebrow').textContent='格鲁莫世界　/　六个地方'
  let z=Math.max(0,districts.findIndex(d=>d[1]==a))
  const filmsAt=['beak','bookflip','laugh','pop','tide','lap']
  all('.maptag').forEach((el,j)=>{el.href='#watch/'+filmsAt[j];el.classList.add('gMovie');el.title='播放《'+film(filmsAt[j])[1]+'》';el.setAttribute('aria-label',districts[j][0]+'，'+el.title)})
  q('.map').insertAdjacentHTML('beforeend','<a class="gDot" title="从第一篇读起" href="#read/1" aria-label="跟着纸片读故事"><span>跟着纸片读</span></a>')
  const d=q('.location');d.innerHTML=`<div class="eyebrow">第 ${num(z+1)} 站</div><h2>${districts[z][0]}</h2><h3>${districts[z][4]}</h3><p>${districts[z][5]}</p><div class="actions">${link('read/'+districts[z][1],'读这里的故事','solid')}<a class="gInk" href="#atlas/${districts[(z+1)%6][1]}">下一站 →</a></div>`
 }
 if(page==='atlas'){
    const station=Math.max(0,districts.findIndex(d=>d[1]==a))
    if(districts[station][0]==='没睡的山')q('.location .actions').insertAdjacentHTML('beforeend','<a href="#watch/pop" class="gMovie gInk">▶ 别抬头</a><a href="#watch/rain" class="gMovie gInk">▶ 第五把伞</a>')
    if(districts[station][0]==='白纸河')q('.location .actions').insertAdjacentHTML('beforeend','<a href="#watch/mirror" class="gMovie gInk">▶ 我不看</a>')
  }
  if(page==='cinema'){
  let actions=q('.night .actions'),f=document.createElement('details');f.className='gFold';f.innerHTML='<summary>特别放映与互动场</summary>';actions.before(f);f.append(actions)
  q('.heading p').textContent='点海报就开演。想从头看，选第一部，再勾上连续放映。'
  all('.screenings article').forEach(el=>{let x=el.querySelector('a.poster');el.querySelectorAll('a:not(.poster)').forEach(a=>{if(a.hash===x.hash)a.classList.add('gMovie')})})
 }
 if(page==='play'){
   q('.pyHouse .heading').innerHTML='<div><div class="eyebrow">格鲁莫世界　 /　互动剧场</div><h1>想试试哪一幕？</h1></div>'
   q('.pyShelf').insertAdjacentHTML('beforebegin',"<div class=\"pChoices\"><article>\n  <a class=\"pGame\" href=\"还没落地.html\"><img src=\"assets/pop.webp\" alt=\"\"><span><strong>还没落地 <i aria-hidden=\"true\">→</i></strong>点一下，送泡泡一阵风</span></a>\n  <div class=\"pPair\"><a href=\"#watch/pop\" class=\"gMovie\">▶ 别抬头</a><a href=\"../格鲁莫世界·别抬头.html#gift\">手翻书《下一拍》</a></div>\n  </article><article>\n  <a class=\"pGame\" href=\"../../19/格鲁莫世界/河对面.html\"><img src=\"../../19/格鲁莫世界/assets/mirror.webp\" alt=\"\"><span><strong>河对面 <i aria-hidden=\"true\">→</i></strong>划一下，朝水里挥挥手</span></a>\n  <div class=\"pPair\"><a href=\"#watch/mirror\" class=\"gMovie\">▶ 我不看</a><a href=\"../../19/格鲁莫世界·我不看.html#gift\">旋转双面画</a></div>\n  </article><article>\n  <a class=\"pGame\" href=\"../../18/格鲁莫世界/把掌声放轻.html\"><img src=\"../../18/格鲁莫世界/assets/quiet.webp\" alt=\"\"><span><strong>把掌声放轻 <i aria-hidden=\"true\">→</i></strong>按住星星，别吵醒小鸭</span></a>\n  <div class=\"pPair\"><a href=\"#watch/quiet\" class=\"gMovie\">▶ 轻一点</a><a href=\"../../18/格鲁莫世界/两只手，一条河.html\">双人折页</a></div>\n  </article></div><h2 class=\"pOthers\">更多互动</h2>")
 }
  if(page==='watch'){
    if(a==='pop'){
      const v=q('video'),stage=q('.projector'),next=q('article .actions')
      next.insertAdjacentHTML('afterend','<div class="qAfter"><a class="gInk" href="还没落地.html">点一下吹风</a><a class="gInk" href="../格鲁莫世界·别抬头.html#gift">手翻书《下一拍》</a></div>')
      q('.theater .sub').insertAdjacentHTML('afterbegin','<a href="#atlas/26">没睡的山</a>')
      const clear=()=>stage.querySelector('.pCall')?.remove()
      v.onended=()=>{
        if(!v.isConnected)return
        if(q('#auto').checked){location.hash='watch/mirror';return}
        q('#play').textContent='再看一次'
        clear()
        stage.insertAdjacentHTML('beforeend','<a class="gCurtain gGo pCall" href="还没落地.html">点一下吹风</a>')
      }
      v.addEventListener('play',clear)
      v.addEventListener('seeking',clear)
    }
    if(a==='mirror'){
      const v=q('video'),stage=q('.projector'),next=q('article .actions')
      next.insertAdjacentHTML('afterend','<div class="qAfter"><a class="gInk" href="../../19/格鲁莫世界/河对面.html">去河对面挥挥手　↗</a><a class="gInk" href="../../19/格鲁莫世界·我不看.html#gift">翻一翻双面画　↗</a></div>')
      const clear=()=>stage.querySelector('.mCall')?.remove()
      v.onended=()=>{
        if(q('#auto').checked){location.hash='watch/quiet';return}
        q('#play').textContent='再看一次'
        clear()
        stage.insertAdjacentHTML('beforeend','<a class="gCurtain gGo qCall mCall" target="_blank" rel="noopener" href="../../19/格鲁莫世界/河对面.html">划一下，挥手 →</a>')
      }
      v.addEventListener('play',clear)
      v.addEventListener('seeking',clear)
    }
  if(a==='quiet'){
   const row=q('article .actions'),v=q('video')
   row.insertAdjacentHTML('afterend','<div class="qAfter"><a class="gInk" href="../../18/格鲁莫世界/把掌声放轻.html">玩一玩　↗</a><a class="gInk" href="../../18/格鲁莫世界/两只手，一条河.html">拉开折页　↗</a></div>')
   v.onended=()=>{
    if(q('#auto').checked){location.hash='watch/geruo';return}
    q('#play').textContent='再看一次'
    q('.gCurtain')?.remove()
    q('.projector').insertAdjacentHTML('beforeend','<a class="gCurtain gGo qCall" target="_blank" rel="noopener" href="../../18/格鲁莫世界/把掌声放轻.html">换你来捂住掌声　→</a>')
   }
   v.addEventListener('play',()=>q('.gCurtain')?.remove())
  }
  if(a==='geruo'){
   const row=q('article .actions');row.insertAdjacentHTML('beforeend','<a class="gInk" href="#frame">你来扶画 ↗</a>')
   const v=q('video')
   v.onended=()=>{if(q('#auto').checked){location.hash='watch/beak';return}
     q('#play').textContent='再看一次';row.querySelector('a').className='gGo';q('.projector').insertAdjacentHTML('beforeend','<a class="gCurtain gGo" href="#frame">你来扶画　→</a>')}
   v.addEventListener('play',()=>q('.gCurtain')?.remove())
  }
  if(['beak','bookflip','laugh','rain','tide','lap'].includes(a))q('.theater .sub').insertAdjacentHTML('afterbegin',`<a href="#atlas/${districts[['beak','bookflip','laugh','rain','tide','lap'].indexOf(a)][1]}">回地图</a>`)
 }
 if(page==='read'&&a){
   const art=q('.reading article'),row=art.querySelector('.actions')
   const links=[];while(row.nextElementSibling&&!row.nextElementSibling.matches('.tail'))links.push(row.nextElementSibling),row.nextElementSibling.remove()
   if(links.length){const f=document.createElement('details');f.className='gFold';f.innerHTML='<summary>再玩一会儿</summary>';f.append(...links);row.after(f)}
   q('.piece .caption a').insertAdjacentHTML('beforeend',' <i>'+N(c.id).en+'</i>')
 }
 }
 document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;if(a.matches('[data-lamp],a[href^="#lamp/"]'))tap(districts.findIndex(d=>d[0]===get(a.hash.split('/')[1]).place))})
 return {home,more,lamp,frame,save,leave(){if(dispose)dispose();dispose=null},mount(page,c,a){dispose=visit(page,c,a);document.body.dataset.place=page}}
})()

