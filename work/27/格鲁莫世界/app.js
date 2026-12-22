const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s)), get=id=>cast.find(x=>x.id==+id)
const p2=n=>String(n).padStart(2,'0'),asset=(n,ext='webp')=>ext==='mp4'?(''+({"air":"https://grumo-world.netlify.app/media/1afad16efb13fffafb.mp4","beak":"https://grumo-world.netlify.app/media/13704a92819432e97c.mp4","bloom":"https://grumo-world.netlify.app/media/6e1c65b88d8117db21.mp4","bookflip":"https://grumo-world.netlify.app/media/627d1c205f6db3af95.mp4","breath":"https://grumo-world.netlify.app/media/4e8d1248fc200f72a8.mp4","clock":"https://grumo-world.netlify.app/media/5af4de3c7a7ad70150.mp4","door":"https://grumo-world.netlify.app/media/331a1ff265a6704720.mp4","echo":"https://grumo-world.netlify.app/media/f19f4e63925b589f21.mp4","found":"https://grumo-world.netlify.app/media/4806d60ab5da8f3195.mp4","gaze":"https://grumo-world.netlify.app/media/7e4f811c507789dc77.mp4","geruo":"https://grumo-world.netlify.app/media/1f6ebaede47a739faf.mp4","hush":"https://grumo-world.netlify.app/media/6a7c06b567867f471e.mp4","lap":"https://grumo-world.netlify.app/media/75f0b50523f83a0c30.mp4","laugh":"https://grumo-world.netlify.app/media/8d2034a2b00145ba3d.mp4","pass-demo":"https://grumo-world.netlify.app/media/4a7db2c51aa4e229e9.mp4","quiet":"https://grumo-world.netlify.app/media/c559f83e94ed3a9386.mp4","rain":"https://grumo-world.netlify.app/media/45050ff31a64a9c9e4.mp4","relay":"https://grumo-world.netlify.app/media/b33207655c34453c21.mp4","rift-demo":"https://grumo-world.netlify.app/media/2deb97e747110fb4a3.mp4","rift":"https://grumo-world.netlify.app/media/c890386de7a90855cf.mp4","shadow":"https://grumo-world.netlify.app/media/daa7adccc9ef4b2370.mp4","snap":"https://grumo-world.netlify.app/media/fd733c2749c25247c9.mp4","snips":"https://grumo-world.netlify.app/media/f201949dbe43baac2c.mp4","sun":"https://grumo-world.netlify.app/media/ab7ad58790d498c441.mp4","tide":"https://grumo-world.netlify.app/media/54fa22c989f3c45434.mp4","trailer":"https://grumo-world.netlify.app/media/289bc7b47f3646316b.mp4","turn":"https://grumo-world.netlify.app/media/d41a9d5a0d5427883c.mp4","twins":"https://grumo-world.netlify.app/media/ccf2fe959ca55bfd17.mp4","voice":"https://grumo-world.netlify.app/media/2c9bc819537707d2dd.mp4","mirror":"https://grumo-world.netlify.app/media/181667a1494cc32448.mp4","pop":"https://grumo-world.netlify.app/media/9489028423a548f318.mp4"})[n]+''):(n==='pop'?'assets/':n==='mirror'?'../../19/格鲁莫世界/assets/':'../../18/格鲁莫世界/assets/')+n+'.'+ext
const films=[['pop','别抬头','32 秒','格鲁和索尔','pop',[11,19],'在没睡的山上，索尔一抬头，泡泡就破了。格鲁伸手去接下一颗。','格鲁忘了，自己头上也有两只尖角。','两只袜子，一顶毛线帽。这下，泡泡该传给谁了？'],['mirror','我不看','31 秒','格鲁和沐澄','mirror',[11,29],'格鲁一招手，水面上的两只眼睛就不见了。','格鲁捂住眼睛，沐澄却没再躲。','最后那一下，是谁在挥手？'],['quiet','轻一点','26 秒','格鲁、珀恩和艾芮','quiet',[11,17,18],'桥上，还有人想鼓掌。桥下，三只鸭刚刚睡着。','格鲁的灯晃了晃。','桥板也跟着晃了晃。'],['geruo','歪一点，正好','20 秒','格鲁和金吉','geruo',[11,35],'格鲁路过一幅画。他想扶一下。','金吉住在这幅画里。','一边是水平的画框，一边是有深有浅的水。'],...newFilms,...filmBase],nr=films.length,film=key=>films.find(x=>x[0]==key)
const links=[['home','首页'],['cinema','动画'],['play','互动'],['cast','角色'],['atlas','地图'],['read','故事'],['more','更多']]
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
let readers=[],chosen=0,ticketId=0,saved={}
try{saved=JSON.parse(localStorage.getItem('grumo-1')||'{}');readers=saved.pages||[];chosen=+saved.choice||0;ticketId=+saved.for||0}catch{}
function save(){try{localStorage.setItem('grumo-1',JSON.stringify({pages:readers,choice:chosen,for:ticketId}))}catch{}}
const parts=[];let pt=1
do{parts.push(get(pt));pt=get(pt).peer}while(pt!==1&&parts.length<35)
const idx=c=>parts.findIndex(d=>d.id==c.id)
const link=(url,label,cls='arrow')=>`<a class="${cls}" href="#${url}">${label}</a>`
const pic=(n,alt='',css='')=>`<img class="${css}" alt="${alt}" src="${asset(n)}">`
const head=(k,t,s='')=>`<div class="heading"><div><div class="eyebrow">${k}</div><h1>${t}</h1></div>${s?'<p>'+s+'</p>':''}</div>`
function personImage(id,shape=''){
 const [cx,cy,a,n='crowd',w=1122,h=1402]=coords[id],size=Math.min(a,w,h)
 const x=Math.max(0,Math.min(cx-size/2,w-size)),y=Math.max(0,Math.min(cy-size/2,h-size))
 return `<span class="face ${shape}"><img src="${asset(n)}" alt="${get(id).name}" style="width:${100*w/size}%;left:${-100*x/size}%;top:${-100*y/size}%"></span>`
}
const chip=(i,url='person/'+i)=>link(url,personImage(i)+'<b>'+get(i).name+'</b>','chip')
const faces=list=>`<div class="chips">${list.map(id=>chip(id)).join('')}</div>`
function still(c){
 return link('watch/'+c[0],pic(c[4],c[1])+'<span class="play">▷</span><span class="duration">'+c[2]+'</span>','poster')
}
function strip(list){
 return `<div class="filmstrip" style="--columns:${list.length>6?4:list.length}">${list.map(x=>`<article>${still(x)}${link('watch/'+x[0],x[1],'filmname')}<small>${x[3]}</small></article>`).join('')}</div>`
}
function home(){
return `<section class="hero">
 <div class="cover">${pic('open','布莱身边，多一把椅子，一张票')}</div>
 <div class="opening"><div class="eyebrow">格鲁莫世界　 /　第一卷</div>
 <h1>多出来的<br>那张<span>票</span></h1>
 <p>布莱买了两张戏票。<br>坐在他旁边的，只有风。</p>
 <div class="actions"><a href="../../18/格鲁莫世界/一张票的背面.html#hall" class="solid">跟着票走一圈　/　35 幕</a><a href="../../18/格鲁莫世界/画里的那位请入座.html#hall">画一个同伴</a><a href="#business">看 IP 合作提案</a></div>
 </div></section>
 <section class="numbers"><div><a href="#relay"><b>35</b> 位角色　↗</a></div><div><a href="../../18/格鲁莫世界/一张票的背面.html#hall/route"><b>6</b> 处奇境　↗</a></div><div><a href="#read"><b>35</b> 篇连载　↗</a></div><div><a href="#cinema"><b>${nr}</b> 段影像<small>（放映室，含试剪）</small></a></div></section>
 <section class="wrap split feature"><div><div class="eyebrow">没睡的山　 /　双人放映场</div><h2>你先过。</h2><p>桥面只够走一位。偏偏两位都太客气。</p><p>在桥头一人按住一边。你们松手的先后，决定了下一部电影里，太阳怎么从山上升起来。</p><div class="actions"><a href="../../18/格鲁莫世界/你先过.html#hall" class="solid">双片连映　/　1′48″</a><a href="../../18/格鲁莫世界/你先过.html#hall/bridge">直接到桥头</a><a href="../../18/格鲁莫世界/pass-stage.pdf" target="_blank" rel="noopener">把桥折出来 ↗</a></div></div><a href="../../18/格鲁莫世界/你先过.html#hall" style="text-align:center">${pic('pass','两岸都想让对方先走').replace('<img ','<img style="display:inline-block;width:min(77%,346px);height:auto;aspect-ratio:9/16;object-fit:cover;transform:rotate(2deg);" ')}</a></section>
 <section class="wrap split feature"><a href="../../18/格鲁莫世界/替我吹一声.html#hall" style="text-align:center">${pic('rift','瑞德与维洛，站在一封漏气的信旁边').replace('<img ','<img style="display:inline-block;width:min(72%,338px);height:auto;aspect-ratio:9/16;object-fit:cover;transform:rotate(-2deg);" ')}</a><div><div class="eyebrow">风口特别场　 /　两个人，一封哨信</div><h2>听，信在笑。</h2><p>瑞德憋了好久，只吹出一声怪响。<br>听听维洛怎么回答他。</p><p>散场后，画八个音给朋友。对方选一只眼睛收信，山坡上的欧泊就有了下一场戏。</p><div class="actions"><a class="solid" href="../../18/格鲁莫世界/替我吹一声.html#hall">放映《走调》　/　1′28″</a><a href="../../18/格鲁莫世界/替我吹一声.html#hall/pen">写一封哨信</a><a href="../../18/格鲁莫世界/rift.pdf" target="_blank" rel="noopener">带走纸卡</a></div></div></section>
 <section class="wrap split feature"><a href="#cast">${pic('crowd','群像')}</a><div><div class="eyebrow">从画里挑一个朋友</div><h2>每一双眼睛，<br>都在忙别的事。</h2>
 <p>有位守夜的，全身长满眼睛。<br>有个想出名的，影子却怕被人看。<br>还有一位，把叫声藏到了手心里。</p>
 <div class="actions">${link('read/1','翻开第一篇','solid')}${link('cast','打开居民册')}${link('relay','35 位居民影集')}${link('play','选一场互动剧')}</div></div></section>
 <section class="night"><div class="wrap"><div class="sub"><h2>灯暗了，坐近一点。</h2>${link('cinema','进放映室')}</div>${strip(newFilms.length>=4?newFilms.length>6?[newFilms[0],...newFilms.slice(-5)]:newFilms.slice(0,6):films.slice(0,4))}</div></section>
 <div class="wrap postWindow"><a href="../../18/格鲁莫世界/倒着长的邮局.html">${pic('airdesk','柜台后，修伊偷瞄伊芙')}</a><div><div class="eyebrow">倒着长的邮局　 /　双片放映</div><h2>等我一会儿。</h2><p>一本倒着的图册，一口没忍住的气。<br>两场戏散场以后，把你的一会儿寄给另一个人。</p><div class="actions"><a class="solid" href="../../18/格鲁莫世界/倒着长的邮局.html">走进邮局　/　1′34″</a><a href="../../18/格鲁莫世界/倒着长的邮局.html#write">直接寄信　→</a></div></div></div>
 <div class="wrap doubleMat"><section class="riverFeature"><a href="../../18/格鲁莫世界/白纸河加映场.html">${pic('oneEye','白纸河的水上与水下')}</a><div><div class="eyebrow">白纸河加映场　 /　两人接力</div><h2>下一场，谁来演？</h2><p>从《水开了》开始，跟着一张纸游到对岸。<br>两个人的选择，决定今晚的加映片。</p><div class="actions"><a href="../../18/格鲁莫世界/白纸河加映场.html" class="solid">进放映场</a>${link('watch/breath','只看新片 · 72 秒')}<a href="../../18/格鲁莫世界/河的另一面.html" target="_blank" rel="noopener">双面书</a></div></div></section>
 <section class="riverFeature"><a href="#watch/echo">${pic('echoTop','费兹正看着他的搭档跳起来')}</a><div><div class="eyebrow">失物坡小剧团　 /　 无对白短片</div><h2>还有一个演员</h2><p>费兹会的，它全会。费兹睡着了，它还想试一次。<br>看完以后，给它们画个动作，请朋友接第二笔。</p><div class="actions">${link('watch/echo','看短片　/　1 分钟','solid')}<a href="../../18/格鲁莫世界/替我演一遍.html" target="_blank" rel="noopener">画一笔，演一场</a><a href="../../18/格鲁莫世界/两毫米的戏.html" target="_blank" rel="noopener">两毫米的戏</a></div></div></section></div>
 <section class="wrap split wide docktease"><a href="../../18/格鲁莫世界/一声有多远.html" target="_blank" rel="noopener">${pic('hush','两只鸟托着一声歌，从午睡的山洞下经过')}</a><div><div class="eyebrow">声音特刊　 /　没睡的山 · 半拍码头</div><h2>一声有多远？</h2><p>鲁音把叫声搁在一张红纸上。露米衔住另一头，一路送到水边。两部短片，接着看只要两分二十二秒。</p><div class="actions"><a href="../../18/格鲁莫世界/一声有多远.html" target="_blank" rel="noopener" class="solid">看两片，听四声</a>${link('keep','替山保管一声')}<a href="../../18/格鲁莫世界/雨落在了别处.html" target="_blank" rel="noopener">再往前看一集 · 3′34″ 三部曲</a></div></div></section>
 <section class="wrap split wide"><div><div class="eyebrow">看完以后</div><h2>给空位留点什么？</h2><p>一声鸟叫，一截蓝线，或者一张根本没有写名字的票。你留下的东西，会变成下一篇的开头。</p>${link('ticket','选一张回信','solid')}</div><a href="#ticket">${pic('rc','把两岸钓到一起的金吉')}</a></section><section class="wrap split wide docktease"><a href="#dock">${pic('p30','半拍码头')}</a><div><div class="eyebrow">声音游戏　/　半拍码头</div><h2>听，木板还没回话。</h2><p>露米想过河。敲一下木板，等回声把它托到下一阶。到了对岸，还有一双眼睛在等最后半拍。</p><div class="actions">${link('dock','敲一声','solid')}${link('play','逛互动剧场')}</div></div></section>${threeLetters()}`
}
function atlas(id){
 let j=Math.max(0,districts.findIndex(d=>d[1]==id)),d=districts[j]
 return `<section class="wrap data">${head('一张戏票的旅程','纸片路过的六个地方','从幕布林出发，顺着红色虚线绕一圈。点地图上的地名，就能从当地的第一篇读起。')}
<div class="mapLayout"><div class="map">${pic('map','幕布林、倒着长的邮局、失物坡、没睡的山、半拍码头和白纸河')}
${districts.map(([name,linkid,x,y],i)=>`<a href="#atlas/${linkid}" style="left:${x}%;top:${y}%" class="maptag ${i===j?'active':''}">${name}</a>`).join('')}</div>
<div class="location"><div class="eyebrow">第 ${p2(j+1)} 站</div><h2>${d[0]}</h2><h3>${d[4]}</h3><p>${d[5]}</p>${faces(parts.filter(r=>r.place===d[0]).map(r=>r.id))}<div class="actions">${link('read/'+d[1],'从这里读','solid')}${d[0]==='半拍码头'?link('cove','夜航 · 把水位借给我'):''}${d[1]===23?link('lost','去招领处值晚班'):''}${d[1]===35?link('camera','去河边拍照'):''}${link('atlas/'+districts[(j+1)%6][1],'下一站')}</div></div></div>
</section>`
}
function residents(){
return `<section class="wrap data">${head('群像原稿　 /　32 组造型与 3 位同行者','你先看见谁？','点原画里的一双眼睛，或在名册里找名字。维洛算一簇，蒂洛结伴出场。乔恩、修伊与金吉从原作和来访篇加入。')}
<div class="roster"><div class="painting">${pic('crowd','格鲁莫群像原稿')}${cast.filter(v=>v.id<=32).map(c=>{let [x,y,s]=coords[c.id];return `<a aria-label="${c.name}" href="#person/${c.id}" title="${c.name}" class="hot" style="left:${x/11.22}%;top:${y/14.02}%;--box:${Math.min(13,s/15)}%"></a>`}).join('')}</div>
<div><div class="actions" style="margin:0 0 16px">${link('relay','换我上场 · 35 位居民影集')}</div><div class="search"><label for="search">找一位居民</label><input id="search" type="search" placeholder="名字、习惯或地名" aria-label="搜索名字、习惯或地名"></div><div class="directory">${cast.map(c=>chip(c.id)).join('')}</div><p id="count" aria-live="polite"></p></div></div></section>`
}
function about(c){
 let f=films.filter(x=>x[5].includes(c.id)),location=districts.find(v=>v[0]===c.place),z=city.findIndex(v=>v[0]==c.id)
 return `<section class="wrap data"><div class="sub">${link('cast','全部居民')}<div>${link('person/'+(c.id==1?35:c.id-1),'上一位','plain')}　${link('person/'+(c.id%35+1),'下一位')}</div></div>
 <div class="bio"> <div class="bioArt">${personImage(c.id,'large')}<small>${c.id<=32?'格鲁莫群像 · 原作局部':c.id==34?'来访篇 · 修伊造型':'短片早期原画'}　 /　${p2(c.id)}</small></div>
 <article><div class="eyebrow">居民册　 /　${link('atlas/'+location[1],c.place,'plain')}　 /　${link('relay/'+c.id,'我出场的四秒')}</div>
 <h1>${c.name}</h1><p class="lead">${c.habit}</p>
 <dl>${[['心事',c.want],['怪脾气',c.rule],['住处',c.space]].map(k=>`<div><dt>${k[0]}</dt><dd>${k[1]}</dd></div>`).join('')}</dl>
 <div class="actions">${link('read/'+c.id,'读《'+c.title+'》','solid')}${[22,14,3].includes(c.id)?'<a href="../../18/格鲁莫世界/你先过.html#hall">和蒂洛过桥，看弥拉放出太阳</a>':''}${[28,2,7,23,18,30].includes(c.id)?'<a href="../../18/格鲁莫世界/替我吹一声.html#hall'+([18,23,30].includes(c.id)?'/open':'')+'">'+([18,23,30].includes(c.id)?'收信看《回声滚下坡》':'去风口，看《走调》')+'</a>':''}<a href="../../18/格鲁莫世界/一张票的背面.html#hall/${c.id}">看这六秒，读返场故事</a>${link('ticket/'+c.id,'留一张票')}${[1,16,25,8,13,5,22,14,9,35,21,6].includes(c.id)?'<a href="../../18/格鲁莫世界/画里的那位请入座.html#hall">和'+c.name+'同台</a>':''}${[24,13,5].includes(c.id)?'<a href="../../18/格鲁莫世界/第100张凭条.html#hall">看'+c.name+'演《第100张凭条》</a>':c.id===23?'<a href="../../18/格鲁莫世界/第100张凭条.html#hall">欧泊走后 · 第100张凭条</a>':''}${[11,20,17].includes(c.id)?'<a href="../../18/格鲁莫世界/替我值一晚.html#hall">替'+c.name+'值一晚</a>':''}</div></article></div>
 <div class="connect"><div><small>纸片从这里来</small>${chip(parts[(idx(c)+34)%35].id)}</div><div><small>下一位接到纸片</small>${chip(c.peer)}</div><div><small>${f.length?'在放映室遇见':z>=0?'来访人间':'另一篇故事'}</small>${f.length?f.map(x=>link('watch/'+x[0],'《'+x[1]+'》')).join('<br>'):z>=0?link('city/'+z,city[z][1]):link('read/'+c.peer,'《'+get(c.peer).title+'》')}</div></div>
 ${[7,34,28,2,15,23].includes(c.id)?'<a class="arrow" href="../../18/格鲁莫世界/倒着长的邮局.html">去邮局看两部戏</a>':''}${[2,23].includes(c.id)?'<a class="arrow" href="../../18/格鲁莫世界/第五条路.html" target="_blank" rel="noopener">让第五条路长出来</a>':''}${[15,34].includes(c.id)?'<a class="arrow" href="../../18/格鲁莫世界/补一轮落日.html" target="_blank" rel="noopener">去修补铺</a>':''}${[7,28].includes(c.id)?'<a class="arrow" href="../../18/格鲁莫世界/倒着长的邮局.html#write">寄一段空白</a>':''}${[12,29,21,35].includes(c.id)?'<a class="arrow" href="../../18/格鲁莫世界/白纸河加映场.html">白纸河加映场</a><a class="arrow" href="../../18/格鲁莫世界/借一只眼睛.html" target="_blank" rel="noopener">借一只眼睛</a><a class="arrow" href="../../18/格鲁莫世界/河的另一面.html" target="_blank" rel="noopener">翻开双面书</a>':''}${[4,26,31,22,7,17,14].includes(c.id)?'<a class="arrow" href="../../18/格鲁莫世界/替我演一遍.html" target="_blank" rel="noopener">替我演一遍</a>':''}${[4,26,5,13].includes(c.id)?'<a class="arrow" href="../../18/格鲁莫世界/两毫米的戏.html" target="_blank" rel="noopener">推一推纸剧场</a>':''}${[1,2,3,7,19,26,27,35].includes(c.id)?'<a class="arrow" href="../../18/格鲁莫世界/雨落在了别处.html" target="_blank" rel="noopener">留一扇窗听雨</a>':''}${[17,18,25,8,15,14,28,2,3].includes(c.id)?link('cut','去剪信邮局'):''}${[23,13,5,24].includes(c.id)?link('lost/'+c.id,'去失物坡招领处'):''}${[21,29,12].includes(c.id)?link('camera/'+c.id,'去白纸河给'+c.name+'拍张照'):''}${[27,30,7,26,12].includes(c.id)?link('keep','去听山里的梦'):''}${[30,33,10,32,9,35].includes(c.id)?link('cove','陪一条鱼去敲窗'):''}${[30,33,10].includes(c.id)?link('dock','在半拍码头玩一次')+'　':''}${z>=0?link('city/'+z,'来访人间 · '+city[z][1]):''}</section>`
}
function library(){
 const past=readers.at(-1),next=past?get(past).peer:1
 return `<section class="wrap data">${head('连载　/　第一卷','多出来的那张票','一颗橘红纸片在 35 位居民之间转了一圈。每一篇的配角，到了下一篇就成了主角。')}
 <div class="sub">${link('read/'+next,past?'接着读《'+get(next).title+'》':'从第一篇开始','solid')}<a href="../../18/格鲁莫世界/book.pdf" class="arrow" target="_blank" rel="noopener">翻看 56 页样书</a><small>在此设备读过 ${readers.length} / 35 篇</small></div>
 <div class="contents">${districts.map(([name,n])=>`<section><h3>${link('atlas/'+n,name)}</h3>${parts.filter(c=>c.place===name).map(c=>`<a class="row entry" href="#read/${c.id}"><small>${p2(idx(c)+1)}</small><strong>${c.title}</strong><span>${c.name} ${readers.includes(c.id)?'✓':''}</span></a>`).join('')}</section>`).join('')}</div>
 </section>`
}
function read(c){
 const i=idx(c),last=i===34, prev=parts[(i+34)%35],next=get(c.peer)
 if(!readers.includes(c.id))readers.push(c.id)
 else readers=readers.filter(n=>n!==c.id).concat(c.id)
 save()
 const ill=illust[c.id]
 return `<section class="wrap data reading"><div class="sub">${link('read','第一卷目录','plain')}<small>${c.place}　 /　${p2(i+1)}　/　35</small></div>
 <div class="spread ${ill?'full':''}"><div class="piece">${ill?pic(ill,c.title):personImage(c.id,'readerface')}<div class="caption">${link('person/'+c.id,c.name)}<small>${ill?'本卷插画':'原画局部'}</small></div></div><article>
 <h1>${c.title}</h1><div class="prose">${c.story.split(/\n+/).map(s=>'<p>'+s+'</p>').join('')}</div>
 <div class="actions">${link(last?'ticket/'+c.id:'read/'+next.id,last?'给空座留点什么':'下一篇 · '+next.title,'solid')}${i===0?link('person/1','认识布莱'):link('read/'+prev.id,'上一篇','plain')}</div>
 ${[26,22,14,3].includes(c.id)?'<a class="arrow" href="../../18/格鲁莫世界/你先过.html#hall">下一场 · 去没睡的山，看《中间那位》和《天刚亮了一下》</a>':''}${[7,28,2,23,18,30].includes(c.id)?'<a class="arrow" href="../../18/格鲁莫世界/替我吹一声.html#hall">去听《走调》，写八拍哨信</a>':''}${last?link('read/1','沿着票孔回到第一篇'):''}</article></div>
 ${[23,13,5,24].includes(c.id)?'<a class="arrow" href="../../18/格鲁莫世界/第100张凭条.html#hall">去看《第100张凭条》</a><br>':''}
 ${[27,30,7,26,12].includes(c.id)?link('keep','替山保管一声'):''}${[30,33,10,32,9,35].includes(c.id)?link('cove','夜航 · 谁来敲窗'):''}${[17,18,25,8,15,14,28,2,3].includes(c.id)?link('cut','去剪信邮局'):''}${[23,13,5,24].includes(c.id)?link('lost/'+c.id,'去失物坡招领处'):''}
 ${[21,29,12].includes(c.id)?link('camera/'+c.id,'给'+c.name+'拍张照'):''}${[30,10,33].includes(c.id)?link('dock','去码头敲一下木阶'):''}<div class="sub tail"><span>接住纸片的是　${link('person/'+c.peer,next.name)}</span>${link('ticket/'+c.id,'带走这一位的票根')}</div></section>`
}
function cinema(){
return `<div class="night"><section class="wrap data">${head('无对白　 /　油画棒动画','格鲁莫放映室','点一张海报，单独看一部。也可以从任一部开始连映，再顺着片尾的人物回到居民册。')}<div class="actions" style="margin-bottom:24px"><a href="../../18/格鲁莫世界/第一排.html" class="solid">第一排　/　选映三场</a><a class="arrow" href="../../18/格鲁莫世界/你先过.html#hall">你先过 · 1′48″ 互动双片</a><a class="arrow" href="../../18/格鲁莫世界/替我吹一声.html#hall">走调 · 1′28″ 与四封回信</a><a class="arrow" href="../../18/格鲁莫世界/一张票的背面.html#hall">一张票的背面 · 3′30″ 全员</a><a class="arrow" href="../../18/格鲁莫世界/第100张凭条.html#hall">第100张凭条 · 1′20″ 双幕</a><a class="arrow" href="../../18/格鲁莫世界/替我值一晚.html#hall">再往左一点 · 1′36″ 夜场</a><a class="arrow" href="../../18/格鲁莫世界/倒着长的邮局.html">双片 · 倒着长的邮局</a><a class="arrow" href="../../18/格鲁莫世界/白纸河加映场.html">两人排片 · 白纸河加映场</a>${link('preview','看第一卷预告')}${link('relay','换我上场 · 全员影集')}<a href="../../18/格鲁莫世界/一声有多远.html" class="arrow" target="_blank" rel="noopener">一声有多远 · 2′22″ 连映</a>${link('cove','夜航 · 把水位借给我')}<a class="arrow" href="../../18/格鲁莫世界/夜场节目单.html" target="_blank" rel="noopener">放映会节目单</a>${link('season','海报与故事')}${link('play','互动剧场')}</div><div class="screenings">${films.map(c=>`<article>${still(c)}<div><div class="eyebrow">${c[3]}</div><h3>${link('watch/'+c[0],c[1],'plain')}</h3><p>${c[6]}</p>${link('watch/'+c[0],'放映')}</div></article>`).join('')}</div></section></div>`
}
function watch(k){
 let c=film(k)||films[0],j=films.indexOf(c),next=films[(j+1)%films.length]
 return `<div class="night"><div class="wrap theater"><div class="projector"><video preload="metadata" playsinline controls poster="${asset(c[4])}" src="${asset(c[0],'mp4')}" aria-label="${c[1]}"></video></div><article><div class="eyebrow">${c[3]}　 /　${c[2]}</div><h1>${c[1]}</h1><p>${c[6]}</p>
 <div class="actions"><button class="solid" id="play">播放</button><label class="autonext"><input type="checkbox" id="auto"> 连续放映</label></div>
 ${c[0]==='rain'?'<a class="arrow" href="../../18/格鲁莫世界/你先过.html#hall">伞里的纸太阳从哪儿来？</a><br>':''}${c[0]==='rift'?'<a class="arrow" href="../../18/格鲁莫世界/替我吹一声.html#hall/pen">散场后 · 把风寄给一个人</a><br>'+link('watch/air','这封信从哪儿来？')+'<br><a class="arrow" href="../../18/格鲁莫世界/第五条路.html">跟维洛走 · 第五条路</a>':''}${c[0]==='air'?link('watch/rift','接着听 · 走调')+'<br>':''}${c[0]==='air'?'<a class="arrow" href="../../18/格鲁莫世界/倒着长的邮局.html#write">下一封，轮到你来寄</a><br><a class="arrow" href="../../18/格鲁莫世界/第五条路.html" target="_blank" rel="noopener">散场以后 · 第五条路</a><br>'+link('watch/bookflip','前一篇 · 涨潮了'):''}${c[0]==='bookflip'?link('watch/air','接下去 · 省下的一口气')+'<br><a class="arrow" href="../../18/格鲁莫世界/补一轮落日.html" target="_blank" rel="noopener">去赛拉的修补铺</a>':''}${c[0]==='snips'?'<a class="arrow" href="../../18/格鲁莫世界/第五条路.html" target="_blank" rel="noopener">跟上欧泊 · 第五条路</a><br>':''}${c[0]==='breath'?'<a class="arrow" href="../../18/格鲁莫世界/白纸河加映场.html#play">接着演 · 选出加映片</a><br><a class="arrow" href="../../18/格鲁莫世界/河的另一面.html" target="_blank" rel="noopener">读下一次见面 · 河的另一面</a><br>'+link('watch/snap','去拍合照 · 拍好了？'):''}${c[0]==='echo'?'<a class="arrow" href="../../18/格鲁莫世界/替我演一遍.html" target="_blank" rel="noopener">给搭档画一段戏</a><br><a class="arrow" href="../../18/格鲁莫世界/两毫米的戏.html" target="_blank" rel="noopener">推纸片 · 两毫米的戏</a><br>'+link('watch/laugh','上一场 · 别逗我')+'<br>'+link('watch/twins','去看奈特 · 轮到你眨眼'):''}${c[0]==='laugh'||c[0]==='twins'?link('watch/echo','两场戏之间，费兹藏起了一张票'):''}${c[0]==='rain'?'<a class="arrow" href="../../18/格鲁莫世界/雨落在了别处.html" target="_blank" rel="noopener">三部连映，散场去擦窗</a><br><a class="arrow" href="../../18/格鲁莫世界/第五把伞画册.html" target="_blank" rel="noopener">读红纸讲的另一个版本</a><br><a class="arrow" href="../../18/格鲁莫世界/rain.pdf" target="_blank" rel="noopener">带走小画册　/　A5</a>':''}${c[0]==='hush'?link('keep','替山保管一声，收下一场梦')+'<br><a class="arrow" href="../../18/格鲁莫世界/一声有多远.html" target="_blank" rel="noopener">连映到码头 · 2′22″</a>':''}${c[0]==='tide'?link('cove','鱼下了船，送它们走最后一段')+'<br><a class="arrow" href="../../18/格鲁莫世界/夜航.html" target="_blank" rel="noopener">打开随身放映版</a>':''}${c[0]==='snips'?link('cut','亲手拆信，带走剧照邮票')+'<br><a class="arrow" href="../../18/格鲁莫世界/bloom.pdf" target="_blank" rel="noopener">把这三幕印在一张纸上</a>':''}${c[0]==='bloom'?link('cut','散场之后，和斯尼一起拆信'):''}${c[0]==='found'?'<a class="arrow" href="../../18/格鲁莫世界/第100张凭条.html#hall">下一张凭条，飞去了山顶</a><br>'+link('lost','换你来认领，看看六桩误会')+'<br><a class="arrow" href="../../18/格鲁莫世界/letters.html" target="_blank" rel="noopener">读四件失物的来信</a>':''}${c[0]==='snap'?link('camera','换你来按快门')+'<br>'+link('watch/breath','两只眼睛从哪里来 · 水开了'):''}${c[0]==='twins'?link('flip','亲手翻这段动画'):''}<details><summary>放映后再读</summary><p>${c[7]}</p><p>${c[8]}</p></details>${faces(c[5])}<div class="actions">${link('read/'+c[5][0],'读《'+get(c[5][0]).title+'》')}${link('ticket/'+c[5][0],'领票返场')}</div><div class="sub">${link('cinema','全部影片','plain')}${link('watch/'+next[0],'下一部 · '+next[1])}</div></article></div></div>`
}

function flip(){
 return `<section class="wrap data">${head('纸本实验　/　48 格拇指书','轮到你眨眼','用手拨动下面的滑杆。一幅一幅翻过去，有一颗星星会掉下来。')}
 <div class="split flipset"><div class="paperflip"><div><b id="flipNo">01</b><span>格鲁莫</span></div><img alt="奈特与星星" id="leaf" src="${asset('thumb01','jpg')}"></div><article>
 <small>第 01 格　/　慢慢往右翻　/　第 48 格</small>
 <input id="flipbar" aria-label="拇指书页码" type="range" min="1" value="1" max="48">
 <div class="actions"><button id="turns" class="solid">自动翻一次</button>${link('watch/twins','看完整动画')}</div>
 <h3>把两秒钟装进口袋</h3><p>同一镜头，连续四十八格。四张 A4 纸单面按实际大小打印。沿外框裁成小卡，数字朝左，从 01 叠到 48，第一张在最上面。</p>
 <p>夹牢左边的蓝条。用右手拇指把画面一页一页松开。选择挺一点的纸，先试一份，看看哪一格星星正好碰到头顶。</p>
 <a class="arrow" href="../../18/格鲁莫世界/flip.pdf" target="_blank" rel="noopener">打开可打印纸样</a>
 </article></div></section>`
}
let flipFrame=0
function turnPages(){
 let deck=$('#leaf'),slider=$('#flipbar'),b=$('#turns'),label=$('#flipNo')
 const files=Array.from({length:48},(_,i)=>{const img=new Image();img.src=asset('thumb'+p2(i+1),'jpg');return img})
 function set(j){label.textContent=p2(j);slider.value=j;deck.src=files[j-1].src}
 function cancel(){cancelAnimationFrame(flipFrame);flipFrame=0;b.textContent='自动翻一次'}
 slider.oninput=e=>{cancel();set(+slider.value)}
 b.onclick=()=>{
   if(flipFrame){cancel();return}
   const start=performance.now();b.textContent='停在这里'
   const change=t=>{if(!b.isConnected)return cancel();const frame=Math.min(48,1+Math.floor(Math.max(0,t-start)/75));set(frame);if(frame>=48)return cancel();flipFrame=requestAnimationFrame(change)}
   flipFrame=requestAnimationFrame(change)
 }
}
function reel(){
 return `<div class="night"><div class="wrap theater"><div class="projector"><video preload="metadata" playsinline controls poster="${asset('beak')}" src="${asset('trailer','mp4')}" aria-label="格鲁莫第一卷预告"></video></div><article><div class="eyebrow">五部新作选段　/　展映预告</div><h1>多出来的那张票</h1><p>布莱的邻座空着。一片小圆纸从票里跑了出去，替他穿过白天和黑夜。</p>
 <div class="actions"><button class="solid" id="reelplay">播放预告</button>${link('cinema','看完整短片')}</div>
 <div class="sub">${link('read/1','从第一篇读起')}${link('business','合作提案')}</div>
 <a href="${asset('trailer','mp4')}" target="_blank" rel="noopener" class="arrow">打开预告文件</a></article></div></div>`
}
function season(){
 return `<section class="wrap data">${head('格鲁莫　/　首季发行样稿','从第一声铃到第四场戏','八周，十二张图文海报。打开任意一张，看它在小红书上的故事、抖音的声音和剪辑构想，以及读者可以接着去的地方。')}
 <div class="actions" style="margin:0 0 28px"><a href="../../18/格鲁莫世界/letters.html" class="solid" target="_blank" rel="noopener">番外　/　失物坡通信</a><span>四张招领启事，四封失物亲笔写的回信。</span></div>
 <div class="extras presswall">${dispatches.map((p,i)=>`<a href="#post/${i+1}"><img loading="lazy" src="${asset('week'+p2(i+1),'jpg')}" alt="${p[2]}"><div class="eyebrow">第 ${p[0]} 周　/　${p[2]}</div><h3>${p[6]} ↗</h3></a>`).join('')}</div>
 <div class="sub">${link('business','回到合作提案')}<small>图文样稿　/　尚未投放</small></div></section>`
}
function post(k){
 let n=(+k>=1&&+k<=12&&Number.isInteger(+k))?+k:1,x=dispatches[n-1]
 const [w,im,tag,line,s,go,cta,copy,action,q]=x
 return `<section class="wrap data"><div class="sub">${link('season','首季发行样稿')}<div>${link('post/'+(n===1?12:n-1),'上一张','plain')}　${link('post/'+(n%12+1),'下一张')}</div></div>
 <div class="split pressShow"><div><img src="${asset('week'+p2(n),'jpg')}" alt="${tag}"></div><article><div class="eyebrow">首季第 ${w} 周　/　${p2(n)}　/　12</div><h1>${tag}</h1>
 <h3>小红书图文</h3><p>${copy}</p><p>${q}</p>
 <h3>抖音剪辑构想</h3><p>${action}</p>
 <div class="actions">${link(go,cta,'solid')}<a download="格鲁莫·${p2(n)}·${tag}.jpg" class="arrow" href="${asset('week'+p2(n),'jpg')}">下载海报</a></div>
 <small>1440 × 1920　/　图文样稿</small></article></div>
 </section>`
}
function threeLetters(){
 return `<section class="wrap echoes"><div class="sub"><h2>散场后，故事还在继续</h2>${link('ticket','从空椅子出发')}</div>
 <div class="extras">${afters.map((a,i)=>`<a href="#after/${i}">${pic('r'+'abc'[i],a.title)}<div class="eyebrow">${returns[i].token}</div><h3>${a.title}</h3><p>${a.ask}</p></a>`).join('')}</div></section>`
}
function extra(number,decision){
 const j=[1,2].includes(number)?number:0, a=afters[j],d=a.ways[+decision],r=returns[j]
 const route='after/'+j
 return `<section class="wrap data reading"><div class="sub">${link('ticket/'+(ticketId||a.id)+'/'+j,'票背的回信','plain')}<small>散场以后　/　${r.token}</small></div>
 <div class="spread full branching"><div class="piece">${pic('r'+'abc'[j],a.title)}<div class="caption">${link('person/'+a.id,get(a.id).name)}<small>返场篇　/　0${j+1}</small></div></div>
 <article><h1>${a.title}</h1>${d?`<p class="actline">${a.ask}　<b>${d.act}</b></p>`:''}
 <div class="prose">${(d?d.story:a.open).split(/\n+/).map(p=>'<p>'+p+'</p>').join('')}</div>
 ${d?`<h3>${d.why}</h3><div class="actions">${link('read/'+d.guest,'读《'+get(d.guest).title+'》','solid')}${link(route,'重新选一次')}</div>`:`<h3>${a.ask}</h3><div class="actions">${a.ways.map((w,i)=>link(route+'/'+i,w.act,'solid')).join('')}</div>`}
 </article></div>
 ${j===1?link('dock','听一听第三行的声音'):''}<div class="sub tail">${link('ticket/'+a.id,'带走'+get(a.id).name+'的票根')}${link('after/'+(j+1)%3,'另一个故事 · '+afters[(j+1)%3].title)}</div></section>`
}

const Dock=(()=>{
  'use strict'
  const sounds=['咚','嗒','叮'], phrases=[[0],[1,0],[1,2,1],[0,1,0,2]]
  const notes=[220,293.665,369.994], half=360
  const docks=[[92,458],[257,423],[414,387],[572,353],[711,318]]
  const html=()=>`<section id="dock" class="dock wrap" aria-labelledby="dock-name">
    <div class="quay">
      <figure class="water">
        <canvas class="scene-art" width="1440" height="930" role="img" aria-label="露米衔着一粒蓝，和握着钓竿的乔恩隔水相望。水里藏着三级木阶。"></canvas>
        <figcaption class="legend"><span>木阶比脚步，慢了半拍。</span><span>露米　/　乔恩</span></figcaption>
      </figure>
      <div class="desk">
        <div class="mast">
          <span class="eyebrow"><span>声音游戏　 /　</span>${link('camera','去照相馆','plain')}</span>
          <button type="button" class="sound" aria-label="静音" aria-pressed="false">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3z"/><path class="waves" d="M15 9q3 3 0 6M18 6q6 6 0 12"/><path class="cross" d="M16 9l6 6m0-6-6 6"/></svg><span>声音开</span>
          </button>
        </div>
        <h1 id="dock-name">半拍码头</h1>
        <p class="copy"></p>
        <div class="river-book">
          <div class="line">
            <span class="cue-number"></span>
            <button type="button" class="link-btn listen"></button>
          </div>
          <div class="score" role="img"></div>
          <div class="pads" role="group" aria-label="三个木阶" aria-describedby="dock-hint">
            ${sounds.map((s,n)=>`<button class="pad" type="button" data-note="${n}" aria-keyshortcuts="${n+1}" aria-label="${s}，数字键 ${n+1}">${s}<kbd aria-hidden="true">${n+1}</kbd></button>`).join('')}
          </div>
          <small class="hint" id="dock-hint"></small>
        </div>
        <article class="story" hidden>
          <div class="eyebrow">上岸以后　/　第三只眼睛</div>
          <p>露米唱完，等了半拍。<br>水面上，两只眼睛眨了两下。<br>她正想再唱，水底又冒出一只眼睛，把最后那一下补上了。</p>
          ${link('read/30','去读《回一声》','solid')}
        </article>
        <div class="menus">
          <button type="button" class="link-btn mode"></button>
          <button type="button" class="link-btn undo" hidden>退一声</button>
          <button type="button" class="link-btn alt restart"></button>
        </div>
        <span class="only-reader" role="status" aria-live="polite" aria-atomic="true"></span>
      </div>
    </div>
    <div class="route"><div class="eyebrow">沿着水边，接着读</div>
      ${[[30,'露米','回一声'],[33,'乔恩','请坐'],[10,'提奥','水下那位'],[6,'莫里','岸边还有一只手']].map(([id,c,n])=>link('read/'+id,`<span>${c}</span>《${n}》`,'plain')).join('')}
    </div>
  </section>`

  // A dry brush follows the grain of each piece of the drawing. Cache the
  // pigment once. Only the water strokes, glances and moving joints are live.
  const ink='#211f1c', paper='#ffedc9', ochre='#ed9522', maize='#ffc216'
  const navy='#12366b', blue='#12488a', fir='#17675b', red='#e44932'
  const cap=t=>Math.max(0,Math.min(t,1)), smooth=t=>cap(t)**2*(3-2*cap(t))
  const pi=Math.PI, sin=Math.sin, cos=Math.cos
  function rng(seed){
    return ()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296
  }
  function line(c,p,col,w=2){
    c.beginPath();c.moveTo(p[0],p[1])
    for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1])
    c.strokeStyle=col;c.lineWidth=w;c.stroke()
  }
  function oval(c,x,y,rx,ry,col,angle=0){
    c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,angle,0,pi*2);c.fill()
  }
  function loop(c,x,y,r,h,col,w=2,phase=0){
    for(let i=0;i<3;i++){
      const p=[]
      for(let t=i*2.094+phase;t<(i+1)*2.094+phase-.08;t+=.065){
        const d=r+sin(13*t+i)*.74
        p.push(x+d*cos(t),y+h*sin(t)+sin(11*t+i)*.65)
      }
      line(c,p,col,w+i*.27)
    }
  }
  function surface(w,h,paint,seed=7){
    const b=document.createElement('canvas'),res=1.5
    b.width=Math.round(w*res);b.height=Math.round(h*res)
    const c=b.getContext('2d'),r=rng(seed)
    c.scale(res,res);c.lineCap='round';c.lineJoin='round'
    function wax(p,pigment,shade,angle,edge=ink,width=2.6,gap=.06){
      const shape=new Path2D()
      let l=p[0],u=p[1],ri=l,d=u
      shape.moveTo(l,u)
      for(let i=2;i<p.length;i+=2){
        shape.lineTo(p[i],p[i+1])
        l=Math.min(l,p[i]);ri=Math.max(ri,p[i]);u=Math.min(u,p[i+1]);d=Math.max(d,p[i+1])
      }
      shape.closePath()
      c.fillStyle=pigment;c.fill(shape)
      c.save();c.clip(shape)
      const a=angle*pi/180,dx=cos(a),dy=sin(a),area=(ri-l)*(d-u)
      // Broad side strokes, worn paper slivers, and interrupted wax ridges.
      for(let layer=0;layer<3;layer++){
        c.globalAlpha=layer===0?.43:layer===1?.8:.95
        c.lineCap=layer===0?'round':'butt'
        const n=area*(layer===0?.006:layer===1?.013:gap)
        for(let i=0;i<n;i++){
          let x=l+r()*(ri-l),y=u+r()*(d-u),len=(layer===0?68:layer===1?38:9)*r()+.8
          const s=(r()-.5)*len*.16
          line(c,[x,y,x+len*dx-s*dy,y+len*dy+s*dx],
            layer===2?paper:r()<.52?shade:pigment,layer===0?2+r()*5:layer===1?.4+r()*1.3:.5+r()*.85)
        }
      }
      c.restore()
      for(let n=0;n<p.length;n+=2){
        const x=p[n],y=p[n+1],X=p[(n+2)%p.length],Y=p[(n+3)%p.length],size=Math.hypot(X-x,Y-y)
        const q=[x,y]
        for(let k=2;k<size;k+=3)q.push(x+(X-x)*k/size+r()*1.65-.8,y+(Y-y)*k/size+r()*1.65-.8)
        q.push(X,Y)
        line(c,q,edge||pigment,edge?width:1.8)
        for(let j=0;j<size*.4;j++){
          let t=r(),xx=x+(X-x)*t+4*r()-2,yy=y+(Y-y)*t+4*r()-2,f=r()*.24
          line(c,[xx,yy,xx+(X-x)*f,yy+(Y-y)*f],edge||shade,.25+r()*.95)
        }
      }
    }
    paint(c,wax,r)
    return (g,x=0,y=0)=>g.drawImage(b,x,y,w,h)
  }
  function scenery(){
    const back=surface(960,620,(c,wax,r)=>{
      c.fillStyle=paper;c.fillRect(0,0,960,620)
      for(let i=0;i<32000;i++){
        c.fillStyle=r()<.6?'#d18b3412':'#fff8e776'
        c.fillRect(960*r(),620*r(),.5+r()*1.8,.6+r()*1.1)
      }
      function grass(x,y,h,col){
        for(let i=0;i<44;i++){
          let tx=x+(r()-.5)*h,ty=y-(.24+r()*.8)*h
          line(c,[x+(r()-.5)*h*.6,y,tx,ty],r()<.8?col:fir,r()*2.4+.5)
        }
      }
      wax([195,237,267,209,359,212,413,193,503,197,537,215,612,212,698,235,716,276,196,277],maize,'#f09928',-9,null,0,.14)
      wax([-4,239,1,106,49,75,101,170,136,137,177,183,210,158,236,192,286,187,337,224,376,212,419,243,351,260,0,276],blue,navy,-56,null,0,.1)
      wax([495,244,539,223,582,228,635,201,666,221,745,188,831,198,884,152,966,95,967,271,540,265],blue,navy,-39,null,0,.11)
      for(const [x,y,h] of [[25,250,136],[100,249,78],[187,248,112],[279,251,52],[644,250,65],[711,251,42],[917,252,125]])grass(x,y,h,'#24806b')
      for(let i=0;i<70;i++){
        let x=r()*960,y=248+r()*12
        line(c,[x,y,x+12+r()*90,y-2],r()<.5?paper:fir,1+r()*4)
      }
      wax([-6,255,237,249,519,252,778,247,966,254,969,629,-8,627],'#123f80','#082e63',-15,null,0,.022)
      for(let i=0;i<290;i++){
        let x=960*r(),y=260+r()*360,w=8+r()*82
        line(c,[x,y,x+w*.6,y-r()*3,x+w,y-r()*7],r()<.7?'#23619b':navy,r()*3.6+.85)
      }
      for(let i=0;i<46;i++){
        const x=310+r()*320,y=255+r()*28
        line(c,[x,y,x+2+r()*54,y-r()*3],r()<.45?maize:paper,r()*2+.4)
      }
      for(let i=0;i<13;i++){
        const x=55+305*r(),y=80+r()*45
        line(c,[x,y,x+46*r(),y-4],'#fff9e5',1+r()*3)
      }
      // Timber is assembled from separate faces so the grain turns at the edge.
      function wharf(x,y,turn){
        c.save();c.translate(x,y);c.scale(turn,1)
        for(const a of [13,106,173]){
          wax([a,24,a+29,29,a+23,167,a-7,162],ink,'#504032',92)
          wax([a,24,a+11,29,a+4,164,a-6,162],ochre,'#ee5838',94)
        }
        wax([-10,10,60,-12,268,-6,270,55,80,60,-8,41],'#dd6b33',red,7)
        wax([-10,10,67,-25,278,-32,279,29,84,33],paper,'#fac05c',-27)
        for(let i=0;i<7;i++){
          const a=29+i*32
          line(c,[a,7+i,a+39,-18+i*1.5],i%2?red:ochre,5+r()*5)
          line(c,[a-6,6+i,a+33,-19+i*1.5],i%2?ochre:red,2)
          line(c,[a+2,18+i*2,a+51,-11+i*.3],ink,1.2)
        }
        for(const a of [18,62,130,199])line(c,[a,14+a*.13,a-2,45+a*.046],ink,2)
        c.restore()
      }
      wharf(685,316,1);wharf(147,451,-1)
      for(let i=0;i<12;i++){
        let x=i*98-40,y=568+16*sin(x/241)+x*.003
        wax([x,y+3,x+95,y-3,x+124,649,x-31,647],i%3===0?'#f69543':'#f56f42',i%2?maize:paper,70+i*2,ink,2.7,.11)
        oval(c,x+12,y+13,3,2,ink)
      }
      grass(921,652,180,navy);grass(964,657,237,fir);grass(13,667,179,fir)
    },1020)
    const steps=docks.slice(1,4).map((_,n)=>surface(156,100,(c,wax)=>{
      wax([26,32,108,22,130,29,119,78,58,87,19,72],ink,'#584139',104)
      wax([29,29,60,47,54,86,22,73],'#cc6532',maize,99)
      wax([27,31,122,19,132,29,57,49],paper,'#eb9b27',-20)
      wax([38,32,116,23,62,43],n===0?'#e9922c':n===1?red:'#368e84',n===0?maize:n===1?'#f58547':'#97c5aa',-16,null)
      for(let i=0;i<11;i++)line(c,[68+i*5,53-i,62+i*5,79-i*.9],i%3?navy:ochre,i%4+1)
      line(c,[22,77,67,85,135,75],blue,7)
    },300+n))
    const feathers=surface(136,116,(c,wax,r)=>{
      wax([8,88,32,76,47,58,75,16,89,8,103,10,109,19,110,31,103,41,91,59,87,75,87,97,85,103,69,101,63,107,55,101,35,104,40,97,22,102,26,92,7,98,17,87],maize,'#f6a813',-55,null,0,.12)
      for(let i=0;i<19;i++){
        const x=r()*54+17,y=90+r()*13
        line(c,[x,y,x+13+r()*13,y-22-r()*20],i%4?maize:ochre,1+r()*3)
      }
    })
    const packet=surface(58,50,(c,wax)=>{
      wax([6,17,47,15,39,43,10,44],'#ec563c',red,-42,ink,2)
      line(c,[7,18,26,24,47,15],ink,2);line(c,[10,44,26,24,39,43],ink,2)
    })
    const coat=surface(179,166,(c,wax)=>{
      wax([49,8,69,6,94,21,118,48,143,88,151,113,150,132,139,144,90,144,69,129,55,96,38,70,17,74,18,57,31,45,48,49,90,86,74,55,38,28],ink,'#40382d',48,ink,1.8,.039)
      wax([21,53,37,56,56,86,71,134,60,142,38,98,30,80,26,77,49,138,36,144,6,74],ink,'#383026',71,ink,2,.036)
      line(c,[46,140,15,144],ink,8);line(c,[66,141,34,148],ink,8)
    })
    const head=surface(173,135,(c,wax,r)=>{
      wax([9,93,61,42,98,23,126,9,114,23,147,10,137,26,160,27,135,59,141,58,99,100,82,101,63,117,64,111,40,121,46,112,20,124,31,108,9,114,19,100],ochre,'#f6a914',-46,null,0,.115)
      for(let i=0;i<50;i++){
        const x=10+r()*99,y=129-x*.36-r()*42
        line(c,[x,y,x+14+r()*14,y-22],i%3?ochre:maize,1.7)
      }
    })
    const friend=surface(100,181,(c,wax,r)=>{
      wax([8,166,13,92,23,42,34,20,48,11,61,13,76,28,83,70,94,165],paper,'#ffe4af',90,ink,2,.14)
      for(let i=0;i<23;i++){const x=r()<.5?18+r()*11:71+r()*10;line(c,[x,78+r()*50,x-4,139+r()*26],ink,.67)}
    })
    return {back,steps,feathers,packet,head,coat,friend}
  }

  function render(c,art,t,view,quiet){
    const {round,hop,music,finish}=view
    const time=quiet?0:t, finishAge=finish?t-finish:-1
    const arrived=finishAge>=0, shake=quiet?0:sin(Math.floor(time/147)*3)
    c.setTransform(1.5,0,0,1.5,0,0);c.lineCap='round';c.lineJoin='round'
    art.back(c)
    function eye(x,y,r,dx,dy,blink,rim=false){
      if(rim)oval(c,x,y,r+1.7,r+2,ink,.08)
      oval(c,x,y,r,r+.1,paper,-.08)
      if(blink)line(c,[x-r*.64,y-1,x-.5,y+r*.31,x+r*.62,y-.4],ink,r*.22)
      else oval(c,x+dx*r*.61,y+dy*r*.58,r*.335,r*.38,ink)
    }
    // The short strokes shift locally. The river, dock, and far bank stay fixed.
    for(let i=0;i<54;i++){
      const x=(i*997)%944+7*sin(time*.001+i),y=274+(i*971)%280
      line(c,[x,y,x+5,y-.5+shake,x+11+i%14,y-1.5],i%4?'#4781af':paper,i%2?1.15:1.6)
    }
    const last=music.at(-1)
    const hit=last?Math.max(0,1-(t-last.at)/240):0
    const lift=quiet?0:Math.max(0,...music.map(m=>sin(pi*cap((t-m.at-half)/430))))
    let progression=round+(hop?smooth((t-hop-half)/510):0)
    const raise=round===2&&hop?smooth((t-hop-half+150)/430):smooth(progression-2)
    for(let n=0;n<3;n++){
      const [x,y]=docks[n+1],incoming=round===n,passed=round>n
      const echo=music.filter(m=>m.n===n&&t>=m.at+half)
      const nudge=quiet?0:3*sin(time/550+n*1.2)
      const up=passed||incoming?1:.36+.64*smooth(progression-n+1)
      const bump=echo.length&&!quiet&&!passed?sin(pi*cap((t-echo.at(-1).at-half)/412))*9:0
      const h=(passed||incoming?0:nudge)-bump
      loop(c,x,y+38,74,13,paper,1.8,n+shake*.04)
      c.save()
      c.beginPath();c.rect(x-82,y-54,164,97);c.clip()
      art.steps[n](c,x-78,y-32+h+24*(1-up))
      c.restore()
      line(c,[x-56,y+40,x-15,y+45,x+8,y+44,x+60,y+38],navy,6)
      loop(c,x,y+36,61,10,paper,1.4,n)
      if(incoming&&!quiet&&!hop){
        const v=(time%2250)/2250
        c.globalAlpha=sin(pi*v)*.82
        loop(c,x,y+35,73+11*v,12+11*v,'#ffd777',2.3,.6)
        c.globalAlpha=1
      }
      for(const m of echo){
        const a=cap((t-m.at-half)/765)
        c.globalAlpha=1-a
        loop(c,x,y+35,quiet?72:59+54*a,quiet?19:11+29*a,'#ffe49c',3.5,.5)
        if(!quiet)for(let j=-1;j<2;j+=2){
          const tx=x+j*(52+18*a),ty=y+14-sin(pi*a)*29
          line(c,[tx,ty,tx+6*j,ty-10],paper,3)
        }
        c.globalAlpha=1
      }
    }
    // The fisherman tips his head first. His wrist, handle, and the rod pivot together.
    const clear=quiet?0:round===3&&hop?sin(pi*cap((t-hop-half-60)/450)):
      arrived?1.16*sin(pi*cap((finishAge-570)/610)):0
    const swing=quiet?0:hit*10-lift*2, elbowY=222+swing*.5-raise*53-clear*16,elbowX=808-raise*22
    const wristX=766-raise*44,wristY=254+swing-raise*133-clear*27
    art.coat(c,792,164)
    line(c,[845,182,845,169-raise*11],ink,22)
    c.save();c.translate(845+raise*4,183-raise*12);c.rotate(.046+(.055*hit+.017*sin(time*.002))*(quiet?0:1))
    art.head(c,-73,-115)
    eye(-22,-28,12,-.7,.65,(time+521)%4310<115)
    eye(10,-40,12,-.81,.46,(time+521)%4310<115)
    c.restore()
    line(c,[845,190,elbowX,elbowY,wristX,wristY],ink,19)
    for(let j=0;j<8;j++)line(c,[835+j,191+j,elbowX-4+j,elbowY+j-4,wristX+8,wristY+j-6],j%3?ink:'#524d40',j%3?2:1)
    const tipX=652-raise*34,tipY=208+swing*1.2-raise*167-clear*18
    const lineX=590+raise*6,lineY=335+swing*1.2-raise*228-clear*18
    line(c,[wristX+24,wristY+12,wristX,wristY,tipX,tipY],ink,7)
    line(c,[tipX,tipY,tipX-4,tipY+6,lineX+8,lineY-23,lineX,lineY],ink,2.7)
    line(c,[lineX,lineY,lineX-4,lineY+4,lineX-9,lineY+1,lineX-10,lineY-4],ink,2.2)
    oval(c,wristX,wristY,12,9,ink,.6)
    for(let j=0;j<3;j++)line(c,[wristX-8+4*j,wristY-3,wristX-12+4*j,wristY+3+j],ink,3.1)
    c.save();c.translate(wristX+(elbowX-wristX)*.35,wristY+(elbowY-wristY)*.35);c.rotate(Math.atan2(elbowY-wristY,elbowX-wristX))
    c.fillStyle=paper;c.fillRect(-5,-12,10,24);c.strokeStyle=ink;c.lineWidth=2;c.strokeRect(-5,-12,10,24);c.restore()
    // Step to step. The bird anticipates the echo, then lifts on the returning note.
    const [ax,ay]=docks[round], [bx,by]=docks[Math.min(round+1,4)]
    const jump=hop?cap((t-hop-half)/510):0
    const move=quiet?+(jump>=.5):smooth(jump),peak=quiet?0:sin(pi*jump)
    const x=ax+(bx-ax)*move,y=ay+(by-ay)*move-peak*(round===3?39:72)
    if(peak>.05){
      c.globalAlpha=peak
      loop(c,x,ay+(by-ay)*move+35,47,9,'#ffe49c',2.6,jump)
      loop(c,x,ay+(by-ay)*move+35,61,14,paper,1.5,jump)
      c.globalAlpha=1
    }
    const crouch=hop&&!quiet?sin(pi*cap((t-hop)/half))*8:0
    const dip=arrived&&!quiet?sin(pi*cap((finishAge-350)/460)):0
    const trill=arrived&&finishAge>=790&&finishAge<1670
    const blinking=(time+1500)%5130<111||trill
    const bob=quiet?0:1.27*sin(time/550)
    function seed(x,y){
      oval(c,x,y,11,11,ink);oval(c,x,y,9,9,'#224fa0')
      line(c,[x-6,y-1,x-4,y-4],paper,2)
    }
    c.save();c.translate(x,y)
    c.translate(0,crouch+bob)
    for(const side of [-1,1]){
      const root=side*10-3,tx=root+peak*side*27,ty=-crouch-bob-1-peak*(side===1?24:1)
      const kx=root-4+peak*(side>0?19:10),ky=-16+peak*(side>0?-13:4)
      const leg=[root,-41,kx,ky,tx,ty],toes=[tx-4,ty+1,tx,ty,tx+11,ty-peak*side*4]
      line(c,leg,paper,8.5);line(c,toes,paper,7.5)
      line(c,leg,ink,5.2)
      line(c,[tx-4,ty+1,tx,ty,tx+11,ty-peak*side*4],ink,4.3)
      line(c,[tx,ty,tx+6,ty+5-peak*6],ink,3.1)
    }
    c.translate(0,-30);c.rotate(.31*dip-.045*peak);c.translate(0,30)
    art.feathers(c,-61,-130)
    for(let i=0;i<6;i++)line(c,[-48+i*6,-33+shake,-29+i*6,-56+i*1.3],i%2?maize:ochre,1.8)
    eye(32,-104,9.6,finishAge>1670?-.67:.9,finishAge>1670?.76:arrived?.06:.29,blinking,true)
    const opening=trill?(quiet?5:6+sin(t*.028)*5):1
    line(c,[42,-110,66,-117-opening,48,-104],ink,3.9)
    line(c,[42,-110,62,-115-opening,46,-105],maize,3.1)
    line(c,[44,-103,59,-100+opening,42,-95],ink,3.5)
    line(c,[42,-103,56,-100+opening,43,-97],maize,2.8)
    if(finishAge<580){
      c.save();c.translate(54,-106);c.rotate(-peak*.21+shake*.015);art.packet(c,-5,-17);seed(22,-3);c.restore()
    }
    if(trill)for(let j=0;j<3;j++){
      const a=j*.4-.64,rr=14+j*3
      line(c,[64+rr*cos(a),-103+rr*sin(a),63+(rr+15)*cos(a),-103+(rr+15)*sin(a)],ink,2.5)
    }
    c.restore()
    if(finishAge>=580){
      const u=quiet?1:smooth((finishAge-580)/850)
      const fall=quiet?1:cap((finishAge-580)/540)
      seed(808-24*fall,235+65*fall*fall-13*sin(pi*fall))
      const px=808+(lineX-808)*u-22*sin(pi*u),py=239+(lineY-239)*u-26*sin(pi*u)
      c.save();c.translate(px,py);c.rotate(-2*pi*u+.31-.43*u);art.packet(c,-25,-15);c.restore()
    }
    if(arrived&&finishAge>=1000){
      const emerge=quiet?1:smooth((finishAge-1000)/710)
      const finalEye=quiet?1:smooth((finishAge-2890)/490)
      const fx=476,fy=505-emerge*98-finalEye*40
      c.save();c.beginPath();c.rect(fx-60,fy,120,Math.max(0,507-fy));c.clip()
      art.friend(c,fx-50,fy)
      for(let j=0;j<3;j++){
        const age=finishAge-[1770,2200,3420][j],chime=music.some(m=>m.n===j&&t-m.at>=half&&t-m.at<half+208)
        eye(fx+(j===0?0:-3),fy+37+j*37,12,.8,-.53,age>=0&&age<200||chime,true)
      }
      c.restore();loop(c,fx,508,64,10,paper,2,.4);loop(c,fx,508,77,17,'#79aab5',1.6,shake*.12)
    }
  }

  // Pitch and attack identify the three boards. An echo roughly one octave
  // higher arrives half a 720 ms beat later. No microphone or external samples.
  function instrument(){
    let ac,bus,noise,muted=false,unavailable=false
    function open(){
      if(unavailable||muted)return
      try{
        if(!ac){
          const Context=window.AudioContext||window.webkitAudioContext
          ac=new Context()
          bus=ac.createGain();bus.gain.value=.7;bus.connect(ac.destination)
          noise=ac.createBuffer(1,Math.ceil(ac.sampleRate*.08),ac.sampleRate)
          const data=noise.getChannelData(0),r=rng(15)
          for(let j=0;j<data.length;j++)data[j]=(r()*2-1)*(1-j/data.length)**5
        }
        if(ac.state==='suspended')ac.resume().catch(()=>{unavailable=true})
      }catch{unavailable=true}
    }
    function tone(f,v,d,end=f,offset=0,base=ac?.currentTime){
      if(!ac||muted||unavailable||ac.state==='closed')return
      const start=base+offset,source=ac.createOscillator(),env=ac.createGain()
      source.frequency.setValueAtTime(f,start);source.frequency.exponentialRampToValueAtTime(end,start+d*.72)
      env.gain.setValueAtTime(0,start);env.gain.linearRampToValueAtTime(v,start+.006)
      env.gain.exponentialRampToValueAtTime(.0001,start+d)
      source.connect(env);env.connect(bus);source.start(start);source.stop(start+d+.04)
      return source
    }
    function hit(n){
      if(!ac||muted||unavailable)return
      const f=notes[n],at=ac.currentTime
      tone(f*1.07,.31,.27,f,0,at);tone(f*2.43,.084,.13,f*2.37,0,at);tone(f*4.14,.043,.073,f*4.14,0,at)
      const s=ac.createBufferSource(),filt=ac.createBiquadFilter(),v=ac.createGain()
      s.buffer=noise;filt.type='bandpass';filt.frequency.value=f*6;v.gain.value=.13
      s.connect(filt);filt.connect(v);v.connect(bus);s.start(at)
      // The audio clock stays steady through expensive paint frames.
      const pending=echo(n,at+half/1000)
      return ()=>{if(ac&&ac.currentTime<at+half/1000)pending.forEach(source=>source?.stop())}
    }
    function echo(n,at=ac?.currentTime){
      const f=notes[n]*2
      return [tone(f*.965,.1,.68,f,0,at),tone(f*1.49,.028,.46,f*1.5,.029,at),tone(f/2,.075,.51,f/2,0,at)]
    }
    function sing(){
      tone(800,.058,.22,1220);tone(1120,.05,.31,850,.17);tone(1090,.056,.38,1310,.46)
    }
    function mute(){
      muted=!muted
      if(!muted)open()
      if(ac&&bus)bus.gain.setTargetAtTime(muted?0:.7,ac.currentTime,.01)
    }
    function close(){
      if(ac&&ac.state!=='closed')ac.close().catch(()=>{})
      ac=bus=noise=null
    }
    return {open,hit,echo,sing,mute,close,get silent(){return muted||unavailable},get unavailable(){return unavailable}}
  }

  let release=null
  function unmount(){if(release){release();release=null}}
  function mount(){
    unmount()
    const root=document.getElementById('dock')
    if(!root)return
    const find=q=>root.querySelector('.'+q)
    const canvas=find('scene-art'),ctx=canvas.getContext('2d'),art=scenery(),audio=instrument()
    const quiet=matchMedia('(prefers-reduced-motion: reduce)')
    const pads=[...root.querySelectorAll('.pad')],events=new AbortController()
    const view={round:0,music:[],finish:0,hop:0}
    const book=find('river-book'),listen=find('listen'),score=find('score')
    const story=find('story'),copy=find('copy'),mode=find('mode'),undo=find('undo'),restart=find('restart')
    const sound=find('sound'),hint=find('hint'),status=find('only-reader'),count=find('cue-number')
    const on=(el,event,fn)=>el.addEventListener(event,fn,{signal:events.signal})
    let write=false,progress=0,tape=[],play=null,spoken=-1,done=false,stage=0,raf=0,drawn=-Infinity
    const song=()=>write?tape.map(a=>a.n):phrases[view.round]||[]
    const words=ns=>ns.map(n=>sounds[n]).join('、')
    const actions=[
      '露米要送一粒蓝过河。敲一下「咚」，等回声托起她。',
      '第一只脚踩稳了。接着，从左到右敲出这两声。',
      '她把蓝粒衔紧了。你敲三声，她就再往前一步。',
      '再跳一次就到岸了。最后一声，留给她最喜欢的「叮」。'
    ]
    function refreshSound(){
      sound.setAttribute('aria-pressed',String(audio.silent))
      sound.querySelector('span').textContent=audio.unavailable?'仅画面':audio.silent?'已静音':'声音开'
      sound.disabled=audio.unavailable
    }
    function present(message=''){
      refreshSound()
      const ns=song(),finale=!write&&view.finish>0,end=finale&&done
      root.dataset.step=String(view.round)
      root.dataset.mode=write?'compose':end?'arrived':finale?'sing':view.hop?'jump':'cross'
      book.hidden=!!finale;story.hidden=!end
      copy.hidden=end
      copy.textContent=write?'给露米编一段回音。敲哪一级、隔多久，都由你来。':finale?'到了！露米把蓝粒往下一啄，第一次唱出了自己的歌。':actions[view.round]
      count.innerHTML=write?`已记 <strong>${tape.length}</strong> / 8 声`:`<strong>${['第一步','第二步','第三步','最后一步'][view.round]||'到岸'}</strong>　${Math.min(view.round+1,4)} / 4`
      score.classList.toggle('long',write)
      score.innerHTML=Array.from({length:write?8:ns.length},(_,i)=>{
        const n=ns[i],state=n==null?'rest':write||i<progress?'filled':i===progress?'wanted':''
        return `<span aria-hidden="true" class="pulse ${state} ${i===spoken?'spoken':''}">${sounds[n]||''}</span>`
      }).join('')
      const summary=write?`已记 ${ns.length} 声。${words(ns)}`:`第 ${view.round+1} 步。敲出${words(ns)}。${progress?'已敲对 '+progress+' 声。':''}`
      score.setAttribute('aria-label',summary)
      listen.textContent=play?'■　停止':write?'▷　重放':audio.silent?'▷　看示范':'▷　听示范'
      listen.disabled=!!view.hop||write&&!tape.length
      for(const pad of pads)pad.setAttribute('aria-disabled',String(!!view.hop||write&&ns.length===8))
      undo.hidden=!write;undo.disabled=!tape.length
      mode.textContent=write?(done?'回到岸边':'继续过河'):end?'编一段回音':'自己编一段'
      mode.disabled=!!view.hop||!!(finale&&!done)
      restart.textContent=write?'清空':view.round===4?'再走一遍':'从头走'
      restart.disabled=write?!tape.length:!view.round&&!progress&&!play&&!view.hop
      const tip=play?'跟着红圈看顺序。随时敲一下，就轮到你。':write?
        (ns.length===8?'八声装满了。可以重放，也可以退一声。':'最多八声，长停顿会缩到一秒半。'):
        view.hop?'听，回声来了。':progress?'下一声是「'+sounds[ns[progress]]+'」，慢慢来。':'点下方木阶或按数字键 1、2、3。只看顺序，快慢随你。'
      hint.textContent=message||tip
      status.textContent=end?'露米到岸了。'+story.querySelector('p').innerText:finale?copy.textContent:
        message||view.hop?hint.textContent:summary+' '+hint.textContent
    }
    function pulse(n,t){
      view.music.push({n,at:t,cancel:audio.hit(n)})
      pads[n].classList.add('struck')
    }
    function stop(){
      play=null;spoken=-1
      for(const m of view.music)m.cancel?.()
      view.music=[]
      for(const b of pads)b.classList.remove('struck')
    }
    function strike(n){
      if(view.hop||!write&&view.finish)return
      audio.open()
      if(play)stop()
      if(write&&tape.length===8){present('已记满八声。退一声就能继续。');return}
      const t=performance.now()
      pulse(n,t)
      if(write){
        const prev=tape.at(-1)
        tape.push({n,at:t,gap:prev?Math.max(130,Math.min(1500,t-prev.at)):0})
        present();return
      }
      const ns=song()
      if(ns[progress]!==n){present(`这声先留在水里。接着敲「${sounds[ns[progress]]}」。`);return}
      progress++
      if(progress===ns.length)view.hop=t
      present()
    }
    function demo(){
      if(play){stop();present();return}
      if(view.hop||!song().length)return
      audio.open()
      const notes=song()
      play={notes,next:performance.now(),index:0}
      present()
    }
    function advance(t){
      if(play&&t>=play.next){
        if(play.index<play.notes.length){
          spoken=play.index++
          pulse(play.notes[spoken],t)
          play.next=t+(play.index===play.notes.length?740:write?tape[play.index].gap:half*2)
          present()
          status.textContent=`第 ${spoken+1} 声，${sounds[play.notes[spoken]]}。`
        }else{play=null;spoken=-1;present()}
      }
      view.music=view.music.filter(m=>t-m.at<half+800)
      pads.forEach((b,i)=>b.classList.toggle('struck',view.music.some(m=>m.n===i&&t-m.at<146)))
      if(view.hop&&t>=view.hop+half+510){
        view.hop=0;view.round++;progress=0
        if(view.round===4){
          view.finish=t
          if(book.contains(document.activeElement))restart.focus({preventScroll:true})
          canvas.setAttribute('aria-label','露米站在对岸，乔恩抬起钓竿。提奥从水里冒了出来。')
        }
        present()
      }
      if(view.finish&&!done){
        const age=t-view.finish
        if(stage===0&&age>=790){stage=1;audio.sing()}
        for(let j=0;j<3;j++)if(stage===j+1&&age>=[1770,2200,3420][j]){audio.echo(2-j);stage++}
        if(age>=3650){done=true;present()}
      }
    }
    function tick(t){
      if(!document.hidden){
        advance(t)
        const active=view.hop||view.music.length||play||view.finish&&!done
        if(t-drawn>=(active?22:quiet.matches?400:75)){
          render(ctx,art,t,view,quiet.matches)
          drawn=t
        }
      }
      raf=requestAnimationFrame(tick)
    }
    pads.forEach((el,i)=>on(el,'click',()=>strike(i)))
    on(listen,'click',demo)
    on(sound,'click',()=>{audio.mute();present()})
    on(mode,'click',()=>{stop();write=!write;present()})
    on(undo,'click',()=>{stop();tape.pop();present()})
    const intro=canvas.getAttribute('aria-label')
    on(restart,'click',()=>{
      stop()
      if(write)tape=[]
      else{
        stage=0;done=false;progress=0
        view.hop=0;view.finish=0;view.round=0
        canvas.setAttribute('aria-label',intro)
      }
      drawn=-Infinity;present()
      if(!write)pads[0].focus({preventScroll:true})
    })
    on(window,'keydown',e=>{
      if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey||e.isComposing||e.repeat||
          e.target.matches('input,textarea,select,video,[contenteditable]'))return
      if(/^[123]$/.test(e.key)){e.preventDefault();strike(+e.key-1)}
      if(e.key==='Escape'&&play){stop();present()}
    })
    on(document,'visibilitychange',()=>{
      if(document.hidden){stop();present()}
      drawn=-Infinity
    })
    release=()=>{events.abort();cancelAnimationFrame(raf);audio.close()}
    present();tick(performance.now())
  }
  return {html,mount,unmount}
})()

;
/* 白纸河照相馆 · 菲娅
   一只眼睛嫌纸片来迟，闭上时另外四只又在看它。
   镜头架在渡口的木台上。右岸运来两只手，一枚缺了口的纸片。
   橘红 / 群青 / 深松绿。五个眼圈按照群像右下两上三下定形。 */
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
  function drawBg(c){
    const r=rng(701)
    c.fillStyle='#ffedc7';c.fillRect(0,0,960,720)
    for(let i=0;i<18340;i++){const x=960*r(),y=720*r();mark(c,x,y,x+.5+r(),y+.2,r()<.5?'#d8964f31':'#fffdf588',r()*1.5)}
    for(let i=0;i<420;i++){
      let x=960*r(),y=80+r()*180
      mark(c,x,y,x+22*r()+6,y-r()*9,r()<.4?'#ed983469':'#f7cb80',1+3*r())
    }
    for(let i=0;i<2;i++){
      let y=193+30*i
      const p=new Path2D();p.moveTo(-10,y)
      for(let x=-10;x<990;x+=5)p.lineTo(x,y+Math.sin(x/84+1.5*i)*28+cos(x/35)*5+r()*10)
      p.lineTo(990,294);p.lineTo(-10,294);p.closePath()
      oil(c,p,i?'#2f745f':'#779f83',i?'#145456':'#537569',i?'#48976e':'#95ba99',-10,147,1000,200,-1.23,721+2*i)
    }
    const river=new Path2D('M-10 275 Q142 257 352 268 T710 273 Q840 266 982 246 L982 749 H-10Z')
    oil(c,river,sea,'#142e67','#3479a4',-8,244,980,519,-.064,828)
    for(let i=0;i<585;i++){
      const x=960*r(),y=276+395*r(),w=42*r()
      mark(c,x,y,x+w,y+.34-w*.064,r()<.33?'#fff2cbba':r()<.3?'#113361':'#498aaa',r()*2.3+.8)
    }
    // 衣架上的旧背景布，撤掉一半，露出河岸。
    const p=new Path2D('M-30 -10L166 -10 Q146 121 120 186 Q67 317 70 400 L81 720 H-30Z')
    oil(c,p,'#155846','#134741','#30755e',-12,-20,200,750,1.88,631)
    black(c,p,4,'#172b2b')
    for(let i=0;i<45;i++){
      let x=115+r()*38,y=r()*97
      mark(c,x,y,x+12,y-58,r()>.35?'#145549':'#357964',.65+r()*3)
    }
    const dock=new Path2D('M-28 613 L159 625 631 605 976 621 978 740H-24Z')
    oil(c,dock,'#e9a553','#b16d40','#ffc266',-20,600,1020,180,-.035,632,1.38)
    black(c,dock,4,'#432d28')
    for(let y=626;y<724;y+=47)mark(c,-10,y,991,y+22,'#82503d',3)
    for(let i=0;i<160;i++){
      const x=960*r(),y=627+105*r()
      mark(c,x,y,x+57*r(),y+1+r(),r()<.39?'#6d422996':'#ffecb3',.6+2*r())
    }
    // A jagged stand of rushes holds the edge of the composition.
    for(let i=0;i<21;i++){
      const x=912+r()*117,y=623+r()*7,X=x-63+135*r(),Y=y-110-r()*251
      const grass=new Path2D();grass.moveTo(x,y);grass.quadraticCurveTo(x-30,Y+20,X,Y)
      grass.quadraticCurveTo(x-12,Y+66,x+12,y)
      c.fillStyle=i%2===0?pine:'#0d483f';c.fill(grass);black(c,grass,1.8,'#0b503e')
      for(let k=0;k<10;k++){let f=r();mark(c,x+f*7,y,x+f*10-4,y-57*r(),'#52a359',1.2)}
    }
  }
  function body(c){
    let p=new Path2D('M21 670 C23 514 9 355 57 182 Q76 113 119 72 Q189 9 282 20 Q367 20 408 56 Q481 112 495 227 Q536 366 559 669 Z')
    oil(c,p,ocher,'#d8590a','#ffb41b',5,9,565,672,-1.27,101,1.34)
    black(c,p,5.3)
    const r=rng(884)
    c.save();c.clip(p)
    for(let i=0;i<900;i++){
      let x=r()*543,y=r()*642,X=x+(285-x)*r()*.09,Y=y-34*r()
      mark(c,x,y,X,Y,r()<.63?'#c95b0c99':'#ffd36bba',.7+1.5*r())
    }
    c.restore()
    for(let i=0;i<80;i++){
      let a=r()*1.95+.69,x=270+185*cos(a),y=170-151*sin(a)
      if(!c.isPointInPath(p,1.5*x,1.5*y))continue
      mark(c,x,y,x+5+r()*7,y-7-r()*8,r()<.78?'#e87b07':'#351c0f',.8+1*r())
    }
  }
  const eyes=[[202,190,49,47],[323,192,48,47],[144,313,48,49],[269,316,51,48],[381,310,36,39]]
  function eye(c,x,y,a,b,angle,amount,lookX,lookY,tilt=0){
    c.save();c.translate(x,y);c.rotate(tilt)
    const p=ring(0,0,a,b,1.22);c.fillStyle=cream;c.fill(p);black(c,p,4.2)
    c.save();c.clip(p)
    let d=amount>.86?0:1
    if(d){
      c.save();c.translate((a*.654)*lookX,(b*.654)*lookY)
      c.scale(1,Math.max(.18,1-amount))
      c.fillStyle=ink;c.fill(ring(0,0,a*.335,b*.355,1.15));c.restore()
    }
    if(amount>0){
      const z=new Path2D();z.moveTo(-a-3,-b-6);z.lineTo(a+4,-b-6);z.lineTo(a+4,-b+2*b*amount);z.quadraticCurveTo(0,-b+2*b*amount+8,-a-3,-b+2*b*amount);z.closePath()
      c.fillStyle=cream;c.fill(z)
      if(amount>.47){
        const k=new Path2D();k.moveTo(-a*.63,0);k.bezierCurveTo(-a*.45,b*.46,a*.42,b*.56,a*.61,-2);black(c,k,4.7)
      }
    }
    c.restore();c.restore()
  }

  function held(c){
    const paper=new Path2D('M17 20C23 -12 36 -30 63 -40 Q92 -48 118 -30 Q92 -6 125 1 Q136 2 141 -5 C158 27 146 67 123 81 Q98 107 65 94 Q8 78 17 20Z')
    oil(c,paper,vermilion,'#b4231e','#fd6841',11,-43,156,153,-.87,159,1.27);black(c,paper,3.6)
    // A tiny return of the pale reverse and a scored fold give the ticket a paper edge.
    c.save();c.clip(paper)
    const corner=new Path2D('M22 -7 L63 -41 L50 -6 L22 -7Z')
    oil(c,corner,cream,'#e7b27b','#fff2cc',18,-42,48,40,.78,771,.45)
    black(c,corner,2.1)
    for(let j=0;j<9;j++){let x=53+j*9;mark(c,x,-4+j*6,x+5,-1+j*6,'#ffcb858a',2)}
    c.restore()
    const thumb=new Path2D('M24 88 Q18 69 22 55 Q27 28 45 39 Q59 44 58 66 Q61 89 50 106')
    oil(c,thumb,skin,'#d7634b','#fba083',16,37,48,74,-1.33,531)
    const crease=new Path2D('M22 62 Q25 28 45 39 Q59 44 58 66 Q61 89 50 106')
    black(c,crease,4.2)
  }
  function arm(c,x,y,ang,end,brush,seed,phase){
    // The forearm and the hand share a single outer contour.
    const u=cos(ang),v=sin(ang),ox=-7,oy=120,ax=x+ox*u-v*oy,ay=y+ox*v+u*oy
    if(ax>1090)return
    const len=Math.max(64,Math.min(163,(1040-ax)*.6))
    const bx=ax-len*v,by=ay+len*u,dx=Math.max(1050,ax+101),dy=end,cx=Math.max(880,bx+36),cy=end+17
    const cubic=(t,a,b,g,l)=>a*(1-t)**3+3*b*t*(1-t)**2+3*g*t**2*(1-t)+l*t**3
    const r=rng(seed),flank=[],second=[]
    c.save();c.translate(x,y);c.rotate(ang)
    const inverse=(a,b)=>[(a-x)*u+(b-y)*v,(b-y)*u-(a-x)*v]
    for(let k=0;k<=42;k++){
      let t=k/42,a=cubic(t,ax,bx,cx,dx),b=cubic(t,ay,by,cy,dy)
      let A=cubic(t+.001,ax,bx,cx,dx)-a,B=cubic(t+.001,ay,by,cy,dy)-b,h=hypot(A,B)||1,w=41+t*4
      flank.push(inverse(a+B/h*w,b-A/h*w));second.push(inverse(a-B/h*w,b+A/h*w))
    }
    const path=new Path2D(brush?'M-48 120 Q-48 98 -54 75 Q-61 29 -44 21 Q-35 19 -25 31 Q-6 2 3 -18 Q14 -34 23 -25 Q34 -18 26 7 Q39 -4 49 3 Q62 14 47 43 Q65 32 71 48 Q80 75 47 96 Q34 106 34 120':'M-48 120 Q-48 95 -66 75 Q-88 55 -91 42 Q-93 25 -79 23 Q-62 23 -47 46 Q-78 -13 -71 -24 Q-64 -37 -51 -33 Q-40 -29 -18 28 Q-30 -33 -19 -43 Q-3 -55 8 -39 Q15 -30 13 23 Q29 -24 38 -26 Q64 -30 61 -4 Q56 21 47 63 Q43 88 34 120')
    for(let i=1;i<=42;i++)path.lineTo(...flank[i])
    for(let i=42;i>=0;i--)path.lineTo(...second[i])
    path.closePath()
    c.fillStyle=skin;c.fill(path);black(c,path,4.25)
    c.save();c.clip(path)
    for(let i=0;i<930;i++){
     let a=r()*168-93,b=r()*163-51
     mark(c,a,b,a+.8+r()*1.6,b+r()**2*14,r()<.32?'#fff0cab0':r()<.5?'#dc553d8a':'#ff9b7fc4',.6+r()*1.6)
    }
    const n=366+(dx-ax)*3.01
    for(let i=0;i<n;i++){
      const j=Math.floor(r()*42),t=r(),t2=r(),start=flank[j],back=second[j]
      const X=(flank[j+1][0]-start[0])*(1-t)+(second[j+1][0]-back[0])*t,Y=(flank[j+1][1]-start[1])*(1-t)+(second[j+1][1]-back[1])*t
      const a=start[0]+t*(back[0]-start[0])+X*t2,b=start[1]+t*(back[1]-start[1])+Y*t2
      const sz=(1+14*r()**2)/Math.max(.8,hypot(X,Y))
      mark(c,a,b,a+X*sz+r()-.5,b+Y*sz+r()-.5,r()<.39?'#ffedc8b0':r()<.6?'#d34f3e7b':'#ffac929c',.63+r()*1.68)
    }
    c.restore()
    if(brush)brush(c,-79,-78)
    c.restore()
  }
  const route=[[0,1080,371,1],[.83,1080,371,1],[1.27,690,255,.8],[1.76,407,260,.55],[1.96,407,262,.55],[2.48,348,380,.41],[2.7,348,382,.41],[3.14,592,378,.84],[3.32,596,377,.84],[3.85,521,265,.83],[4.1,521,267,.83],[4.58,478,379,.55],[4.76,475,380,.55],[5.25,605,249,.54],[5.54,636,243,.54],[6.33,778,248,.62],[7.56,778,248,.62],[8.6,1060,372,1],[9,1080,371,1]]
  function make(){
    const sky=plate(960,720,drawBg),coat=plate(585,692,body)
    const glove=plate(174,214,c=>{c.translate(0,48);held(c)})
    const A=[[0,.04,.16],[.55,.04,.16],[.8,.78,-.19],[1.57,.78,-.19],[1.86,-.75,.26],[2.3,-.75,.26],[2.61,.72,.44],[3.2,.72,.44],[3.63,-.28,-.85],[4.2,-.28,-.85],[4.61,.26,.89],[5.04,.26,.89],[5.48,.55,-.33],[5.81,.56,-.31],[7.4,.76,.1],[7.97,.76,.1],[8.42,-.25,.46],[8.8,.04,.16],[9,.04,.16]]
    const blink=[[1.15,1.28,1.83,2.07],[3.34,3.61,3.90,4.11],[1.82,1.95,2.59,2.75],[4.07,4.28,4.72,4.9],[2.54,2.68,3.27,3.62]]
    return (c,t)=>{
      t=(t%9+9)%9;c.save();c.lineCap=c.lineJoin='round';sky(c)
      let phase=Math.round(t*8)%5,r=rng(570+phase)
      for(let k=0;k<104;k++){
        let x=r()*956,y=294+r()*309
        mark(c,x,y,x+3+28*r(),y-1.9,'#ffecc47b',.8+r())
      }
      let shift=at(t,[[0,0],[1.28,0],[1.99,-11],[2.77,12],[3.7,1],[5.39,13],[5.97,2],[6.35,0],[9,0]])[0]
      c.save();c.transform(1,0,-shift/622,1,202+shift,69);coat(c)
      for(let k=0;k<334;k++){
        const x=84+r()*370,y=108+r()*538
        mark(c,x,y,x+(260-x)*.02,y-2-r()*9,k%3?'#ffde94aa':'#d75f1460',.7+r()*.9)
      }
      const glance=at(t,A)
      const [fx,fy]=at(t+.035,route)
      const attention=range(t,.93,1.43,5.63,6.31)
      eyes.forEach(([x,y,a,b],i)=>{
        const close=Math.max(range(t,...blink[i]),range(t,5.65+.058*i,5.89+.058*i,7.98-.14*i,8.16-.14*i))
        const lead=(i===4?1:.87),dx=fx-x-202,dy=fy-y-69,dist=Math.max(hypot(dx,dy),85),gx=dx/dist*.89,gy=dy/dist*.89
        eye(c,x,y,a,b,i,close,(1-attention)*(glance[0]*lead+(273-x)*.0009)+gx*attention,(1-attention)*(glance[1]*lead+(254-y)*.00065)+gy*attention,.048*sin(i*3))
      })
      c.restore()
      const presence=range(t,1.88,2.77,7.29,8.21)
      if(presence>.03){
        const X=1060-443*presence+176*range(t,1.75,2.42,4.93,5.39),Y=634-87*presence+83*range(t,2.04,2.54,4.8,5.32)
        arm(c,X,Y,-.95-.17*range(t,2,3,4.1,4.64),647,null,800,phase)
      }
      const [px,py,rot]=at(t,route)
      if(px<1044)arm(c,px,py,-rot,403,glove,988,phase)
      c.restore()
    }
  }
  return {make,brush:{oil,black,mark,rng,ring}}
})()

;
// 白纸河 · 芦苇里多了一双眼睛
// Two reeds bend against the wind. The nearest spectator is the fish.
// Each piece is drawn in its own paper coordinates. No external images.
const LensReed=(()=>{
 'use strict'
 const {PI,sin,cos,sqrt,atan2,abs,hypot,min,max,floor}=Math, TAU=PI*2
 const paper='#fff0cb',bleach='#fff5d7',ink='#25201c',jade='#136653',
       glade='#107762',lagoon='#0c8c71',moss='#0a493b',teal='#378f8a',
       light='#8bc8bf',lake='#176c9e',deep='#173c72',red='#ea4532',gold='#f9ae29'
 const sat=x=>max(0,min(1,x)), ease=x=>(x=sat(x),x*x*(3-2*x))
 const step=(t,a,b)=>ease((t-a)/(b-a))
 function pull(t,keys){
  if(t<=keys[0])return keys[1]
  for(let i=2;i<keys.length;i+=2)if(t<keys[i]){
   const a=keys[i-1]
   return a+(keys[i+1]-a)*step(t,keys[i-2],keys[i])
  }
  return keys[keys.length-1]
 }
 function rand(s){return ()=>((s=Math.imul(s,1664525)+1013904223|0)>>>0)/4294967296}
 function stroke(g,p,w,col){
  if(p.length<4)return
  g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(p[0],p[1])
  for(let j=2;j<p.length;j+=2)g.lineTo(p[j],p[j+1])
  g.stroke()
 }
 function ell(x,y,a,b,start=0,end=TAU,wobble=.4,ph=0){
  const n=max(9,Math.ceil((end-start)*(a+b)/9)),p=[]
  for(let i=0;i<=n;i++){
   const th=start+(end-start)*i/n
   p.push(x+cos(th)*a+wobble*(sin(6*th+ph)+.7*cos(9*th)),y+b*sin(th)+wobble*(.6*cos(4*th)+sin(7*th+ph)))
  }
  return p
 }
 function q(x,y,u,v,a,b,n=16){
  const p=[]
  for(let i=0;i<=n;i++){
   const t=i/n,k=1-t
   p.push(k*k*x+2*k*t*u+t*t*a,k*k*y+2*k*t*v+t*t*b)
  }
  return p
 }
 function shape(p){
  const s=new Path2D();s.moveTo(p[0],p[1])
  for(let j=2;j<p.length;j+=2)s.lineTo(p[j],p[j+1])
  s.closePath();return s
 }
 function layer(w,h,render){
  const b=document.createElement('canvas')
  b.width=1.5*w;b.height=1.5*h
  const g=b.getContext('2d')
  g.scale(1.5,1.5);g.lineJoin='round';g.lineCap='round';render(g)
  // Flush the many dry strokes once during make(), before the first exposure.
  g.getImageData(0,0,1,1)
  return (ctx,x=0,y=0)=>ctx.drawImage(b,x,y,w,h)
 }
 // Several lopsided contours with little dry skips along the edge.
 function scuff(g,p,w,col,r,grain=.6,closed=false){
  if(closed)p=p.concat(p[0],p[1])
  const path=[]
  for(let j=0;j<p.length-2;j+=2){
   const dx=p[j+2]-p[j],dy=p[j+3]-p[j+1],nn=max(1,Math.round(hypot(dx,dy)/3))
   for(let i=0;i<nn;i++)path.push(p[j]+dx*i/nn+grain*(r()*2-1),p[j+1]+dy*i/nn+grain*(r()*2-1))
  }
  path.push(...p.slice(-2))
  stroke(g,path,w*.71,col)
  for(let i=0;i<path.length-2;i+=2){
   const dx=(r()-.5)*w*.95,dy=(r()-.5)*w*.95,b=min(path.length-2,i+2*(1+floor(r()*5)))
   stroke(g,[path[i]+dx,path[i+1]+dy,path[b]+dx*.7,path[b+1]+dy*.7],w*(.13+r()*.47),col)
  }
 }
 // Edge, side, then point of crayon travel parallel to the local stroke.
 function wax(g,p,base,a,b,ang,r,dose=.052,border=0,edge=ink){
  const s=shape(p)
  let x=1e4,y=1e4,u=-1e4,v=-1e4
  for(let j=0;j<p.length;j+=2){x=min(x,p[j]);y=min(y,p[j+1]);u=max(u,p[j]);v=max(v,p[j+1])}
  g.fillStyle=base;g.fill(s)
  g.save();g.clip(s)
  for(let layer=0;layer<3;layer++){
   const count=dose*(u-x)*(v-y)*[.08,.29,1][layer],sz=[64,24,7][layer]
   g.lineCap=layer===0?'round':'butt'
   for(let i=0;i<count;i++){
    const A=ang+(r()-.5)*.4,l=sz*(.18+r()**1.65),px=x+r()*(u-x),py=y+r()*(v-y),dx=l*cos(A),dy=l*sin(A)
    const w=layer===0?3+r()*6:layer===1?.6+2*r():.45+r()*1.2
    const col=layer<2?(r()>.5?a:b):(r()<.48?paper:r()<.4?a:b)
    g.globalAlpha=layer===0?.55:layer===1?.72:.9
    stroke(g,[px-dx,py-dy,px+r()-.5,py+r()-.5,px+dx*.35,py+dy*.35],w,col)
   }
  }
  g.restore()
  if(border)scuff(g,p,border,edge,r,.9,true)
 }
 function paperGround(g,r){
  g.fillStyle=paper;g.fillRect(0,0,960,720)
  for(let i=0;i<17500;i++){
   const x=r()*960,y=r()*280
   g.fillStyle=r()<.66?'#cc93481d':'#fff8eeb0';g.fillRect(x,y,r()*1.6+.45,r()*1.7+.5)
  }
  for(let i=0;i<650;i++){
   const x=r()*1070-70,y=330*r()-20
   if(y>239||r()<y/365)continue
   const L=6+r()*54
   const angle=-.63+r()*.2
   for(let n=0;n<3;n++){
    const p=x+10*r(),q=y+5*r()
    stroke(g,[p,q,p+L*cos(angle)*.68,q+L*sin(angle)*.71,p+L*cos(angle),q+L*sin(angle)],.6+r()*1.5,n?'#f2b53e7b':'#ffd0526d')
   }
   for(let k=0;k<14;k++){
    const p=x+r()*L,q=y-(p-x)*.63+r()*10
    stroke(g,[p,q,p+5*r(),q-3*r()],.5+r(),k%3?'#ffefca':'#d9942846')
   }
  }
 }
 function reed(g,x,y,u,v,l,h,w,a,b,r){
  const p=q(x,y,u,v,l,h,22)
  for(let j=0;j<24;j++){
   const t=(r()-.5)*w,st=[]
   for(let i=0;i<p.length;i+=2){
    const k=1.15-i/(p.length-2)
    st.push(p[i]+t*k+(r()-.5)*2,p[i+1]+(r()-.5)*2)
   }
   stroke(g,st,.7+r()*2.4,j%6===0?b:a)
  }
  for(let j=0;j<28;j++){
   const t=(r()-.5)*w*1.3,start=floor(r()*22),st=[],end=min(23,start+2+floor(4*r()))
   for(let i=start;i<end;i++){
    const k=1.04-i/22
    st.push(p[i*2]+t*k+(r()-.5)*2,p[i*2+1]+(r()-.5)*3)
   }
   stroke(g,st,.5+r()*1.2,j%3?b:paper)
  }
 }
 function clump(g,x,y,size,bias,n,colors,r){
  for(let i=0;i<n;i++){
   const a=colors[floor(r()*colors.length)],b=colors[floor(r()*colors.length)]
   const h=size*(.42+r()*.55),s=x+(r()-.5)*size*.67,l=(r()-.5+bias)*size
   reed(g,s,y+10,s+l*.38,y-h*1.15,s+l,y-h*(1-abs(l/size)*.64),.072*size*(1+r()),a,b,r)
  }
 }
 function landscape(){
  return layer(960,720,g=>{
   const r=rand(630)
   paperGround(g,r)
   const back=[[12,253,123,.2],[72,252,80,-.1],[123,254,73,.1],[180,251,41,.05],[203,251,29,.2],
               [654,243,17,.1],[720,243,32,.1],[808,242,58,-.3],[895,244,119,-.1],[945,240,160,.1]]
   for(const [x,y,s,b]of back)clump(g,x,y,s,b,9,[jade,teal,'#457d72'],r)
   const p=[-10,244,95,239,187,249,247,244,353,249,534,240,682,243,758,237,891,241,972,236,970,731,-14,735]
   wax(g,p,'#1d6694',lake,'#1e558b',-.23,r,.021)
   g.save();g.clip(shape(p))
   for(let i=0;i<940;i++){
    const x=r()*1060-74,y=241+r()*483,k=sat((y-239)/470)
    const l=30+r()*132,dy=-r()*l*(.12+.2*k)
    const bank=x<130||x>782||y>576||y<260
    const col=(bank?[lake,'#197aa2','#2c8fa5',deep,'#215689',light]:['#226194','#1b6890','#227ba1','#1e4b83','#215689','#238097'])[floor(r()*6)]
    const a=3+7*r()
    for(let j=0;j<5;j++){
     const u=x+r()*l*.18,v=y+r()*a
     stroke(g,[u,v,u+l*.4,v+dy*.65+a*.35,u+l,v+dy],2.7*r()+1.4,col)
    }
    for(let j=0;j<19;j++){
     const d=r(),u=x+d*l,v=y+d*dy+r()*a
     stroke(g,[u,v,u+1+r()*13,v-r()*2.2],.5+r()*1.05,j%3===0?(bank?paper:j===6?paper:light):col)
    }
   }
   // Broken horizontal rims of paper in the middle of the river.
   for(let i=0;i<275;i++){
    const z=r()**2,y=238+z*358,x=456+(r()-.5)*(500-345*z)
    if(y>275&&r()>.015)continue
    const l=(1-z)*r()*99
    stroke(g,[x,y,x+l*.4,y-1.5,x+l,y-3],1+4*r(),i%4?paper:'#f4bf57')
   }
   g.restore()
   scuff(g,p.slice(0,20),5,lake,r,1.8)
   for(let i=0;i<12;i++){
    const x=r()*900,y=242+12*r()
    scuff(g,[x,y,x+32,y+.5,x+77,y-2],2.5,paper,r,.6)
   }
   // Reeds cast a low bank shadow. They do not move when the eyes move.
   for(const [x,y,k]of [[50,383,1],[931,328,-1]]){
    for(let i=0;i<36;i++){
     const a=x+(r()-.3)*140,b=y+(r()-.48)*35
     scuff(g,[a,b,a+(r()*97+45)*k,b-2],2+6*r(),i%5?deep:teal,r)
    }
   }
   g.save();g.translate(-17,0);g.scale(.78,1)
   clump(g,37,363,360,.24,16,[jade,'#0d514a','#084f53','#2d7867'],r)
   clump(g,52,371,161,.34,12,[glade,moss,'#3e8466'],r)
   g.restore()
   clump(g,934,317,286,-.27,14,[moss,glade,'#0a4c53'],r)
   clump(g,964,317,134,-.47,13,[lagoon,moss,'#40825c'],r)
   for(const [x,y,u,v] of [[42,370,71,75],[72,377,152,120],[916,323,845,89]]){
    const p=q(x,y,x+7,y-138,u,v)
    scuff(g,p,8,moss,r,.6)
    g.save();g.translate(u,v);g.rotate(x<u?.38:-.37)
    const reedHead=[-8,-6,-9,-48,-5,-59,1,-62,9,-56,10,-41,9,-2,7,10,1,15,-6,10]
    wax(g,reedHead,'#b95826','#dc7224','#9c4820',1.57,r,.15,2.3,'#7c4029')
    scuff(g,[-3,-50,-4,-18,-3,5],1.4,gold,r,.55)
    g.restore()
   }
  })
 }
 function foreground(){
  return layer(960,310,g=>{
   const r=rand(718)
   clump(g,25,325,268,.37,21,[moss,'#0a4650','#0f6152',jade],r)
   clump(g,95,340,208,.32,14,[jade,teal,'#409257','#528a4e'],r)
   clump(g,201,346,114,.61,15,[jade,'#0c5655','#35845d'],r)
   clump(g,939,348,280,-.27,22,['#0a4650',jade,'#0a4a49'],r)
   clump(g,852,338,163,-.49,17,[glade,moss,'#508e63'],r)
   for(let i=0;i<11;i++){
    const x=r()*165,y=339+r()*30
    reed(g,x,y,x+58,143+r()*52,x+155,128+r()*135,8+i,i%3?moss:'#739848',i%2?jade:'#7eac53',r)
   }
   reed(g,882,327,852,205,694,213,19,jade,'#8bb619',r)
   reed(g,873,320,837,200,769,144,23,'#124d4c','#87a535',r)
  })
 }

 function stalk(seed,dir){
  return layer(148,330,g=>{
   const r=rand(seed),foot=[59,106,56,191,57,325,90,325,89,194,91,101]
   wax(g,foot,jade,lagoon,moss,1.56,r,.076)
   scuff(g,[56,116,56,196,57,325],4,moss,r)
   scuff(g,[83,130,83,191,85,226],2,'#79b564',r)
   scuff(g,[61,149,62,195],2,glade,r)
   const rim=ell(74,67,55,56,0,TAU,1.02,dir)
   wax(g,rim,moss,jade,glade,2.15,r,.093,3,moss)
   scuff(g,ell(74,67,53,52,.45,2.93,.88),6,jade,r)
   scuff(g,ell(74,67,55,53,2.82,5.7,.78),2,moss,r)
   wax(g,ell(74,67,42,42,0,TAU,.95,dir),paper,bleach,'#ffe9c1',2.4,r,.033,3.7,moss)
   for(let i=0;i<50;i++){
    const a=r()*TAU,h=46+r()*9,x=74+h*cos(a),y=67+h*sin(a)
    stroke(g,[x,y,x-6*r()*sin(a),y+6*r()*cos(a)],.72+r(),i%4?glade:paper)
   }
  })
 }
 function pupil(seed){
  return layer(38,38,g=>{
   const r=rand(seed)
   wax(g,ell(19,19,14,14,0,TAU,.5),ink,'#241f19','#33291e',1.9,r,.044,2.3,ink)
  })
 }
 function head(){
  return layer(412,350,g=>{
   const r=rand(6317)
   const body=[...q(33,37,34,11,62,18),...q(62,18,192,39,253,78),...q(253,78,369,135,399,315),
               390,343,146,342,...q(146,342,120,235,35,185),...q(35,185,2,165,19,150),
               ...q(19,150,24,143,42,149),...q(42,149,81,155,120,170),...q(120,170,32,77,33,37)]
   scuff(g,body,14,paper,r,.78,true)
   wax(g,body,glade,lagoon,jade,1.0,r,.069,7)
   g.save();g.clip(shape(body))
   for(const [x,y,w,h]of [[303,121,61,63],[251,92,59,63],[196,68,57,66],
                          [309,186,58,66],[259,158,54,66],[210,143,55,65],[153,132,55,68],
                          [316,257,60,59],[262,225,61,66],[207,211,59,62],[154,198,56,71]]){
    const m=[...q(x,y+h*.7,x+w*.42,y+h*1.21,x+w*.83,y+h*.87),...q(x+w*.83,y+h*.87,x+1.18*w,y+.67*h,x+.74*w,y+.23*h)]
    scuff(g,m.map((x,j)=>j%2?x+4:x+3),10,moss,r,.8)
    scuff(g,m,8,paper,r,.8)
    for(let i=0;i<13;i++){
     const u=x+w*(.12+r()*.54),v=y+h*(.1+r()*.37)
     stroke(g,[u,v,u+3+r()*9,v+r()*13+8],1.2+r()*2.3,i%4?jade:i%2?paper:moss)
    }
   }
   scuff(g,[46,25,101,36,162,55],9,paper,r)
   scuff(g,[218,64,261,87,292,105],5,paper,r)
   scuff(g,[70,48,104,74,125,105],5,jade,r)
   const lips=[...q(39,32,61,32,94,81),...q(94,81,122,121,125,168),...q(125,168,120,175,111,171),...q(111,171,42,145,20,154)]
   scuff(g,lips,16,paper,r)
   const mouth=[...q(36,42,33,11,71,55),...q(71,55,104,92,120,164),...q(120,164,94,157,76,154), ...q(76,154,37,75,36,42)]
   wax(g,mouth,'#c43629',red,'#ad2819',1.16,r,.069,6)
   scuff(g,[49,48,57,64,63,76],2,ink,r)
   scuff(g,[73,82,87,111,92,133],2.6,ink,r)
   scuff(g,[64,60,72,68,81,82],3,ink,r)
   scuff(g,[56,77,67,103,69,117],3,'#ff7740',r)
   scuff(g,[84,133,97,131,107,147],3,ink,r)
   wax(g,[74,151,83,142,100,142,112,128,120,164],ink,ink,'#412120',.8,r,.042,3)
   const jaw=[...q(16,159,17,143,43,149),...q(43,149,84,158,114,167)]
   scuff(g,jaw.map((x,j)=>j%2?x+5:x),11,paper,r)
   scuff(g,jaw,5.6,ink,r)
   scuff(g,[20,168,67,205,100,244,130,293],4,paper,r)
   for(const [x,y,w,h] of [[93,45,4,2],[105,50,7,4]]){
    wax(g,ell(x,y,w,h),ink,ink,ink,1.0,r,.06,2.4)
   }
   wax(g,ell(158,95,34,35,0,TAU,.83),paper,bleach,'#ffe9c3',-.4,r,.038,5)
   scuff(g,ell(158,95,36,35,-1.2,1.98),4,ink,r)
   g.restore()
  })
 }
 // The surface cuts the drawings. Broken mirror marks stay below that cut.
 function mirror(g,x,y,w,h,draw){
  if(h<0)return
  g.save()
  g.beginPath()
  for(let i=0,u=0;u<h;i++,u+=9+(i%3)*2){
   const row=x-w*.5+6*sin(i*13)
   g.rect(row,y+u+1,w,6-(i%3))
  }
  g.clip();g.translate(0,y*1.46);g.scale(1,-.46);g.globalAlpha=.41
  draw(g);g.restore()
 }
 function glint(g,x,y,rx,ry,start,end,w,c,r){
  const p=ell(x,y,rx,ry,start,end,.39)
  stroke(g,p,w*.73,c)
  for(let i=0;i<p.length-2;i+=2){
   if(r()<.51)continue
   const u=p[i],v=p[i+1]+w*(r()-.45)
   stroke(g,[u,v,p[i+2]-r()*3,p[i+3]+w*(r()-.45)],w*(r()*.54+.17),c)
  }
 }
 function ring(g,x,y,start,t,span,spanR,seed){
  const u=((t+9-start)%9)/span
  if(u>=1)return
  const r=rand(seed),radius=22+spanR*(1-(1-u)**1.65)
  g.save()
  g.globalAlpha=step(u,0,.085)*(1-step(u,.49,1))
  for(const [a,b]of [[-.75,.77],[.97,2.75],[2.89,4.32],[4.56,5.22]]){
   const w=8.2-3.9*u,f=.21*r(),k=radius*(1+r()*.01)
   glint(g,x,y+2,k*1.025,k*.224,a+f,b,w+3,deep,r)
   glint(g,x,y,k,k*.218,a+f,b,w,paper,r)
   glint(g,x,y,k+7,k*.224+2,a+f,b-.04,1.7,light,r)
  }
  g.restore()
 }
 function drips(g,x,y,t,start,seed,size){
  const age=(t-start)/.53
  if(age<0||age>=1)return
  const r=rand(seed)
  for(let i=0;i<8;i++){
   const k=(age-r()*.13)/(.44+r()*.41),sign=i%2?1:-1
   const d=size*(.4+r()*.74),a=sign*(18+r()*d*1.1),b=d*(.23+r()*.85)
   if(k<=0||k>1)continue
   const u=x+sign*13+k*a,v=y-4*k*(1-k)*b,s=2+r()*3.5
   stroke(g,[u,v,u+a*.06,v-(1-2*k)*b*.23],s+1.7,deep)
   stroke(g,[u,v,u+a*.06,v-(1-2*k)*b*.23],s,paper)
  }
 }
 function waterline(g,x,y,w,seed){
  const r=rand(seed)
  glint(g,x,y-.8,w*1.1,8,-.15,3.27,9,deep,r)
  glint(g,x,y-1,w,7,-.08,3.21,5.2,paper,r)
  glint(g,x,y+6,w*.72,5,.37,2.29,2.2,light,r)
 }
 function peek(g,t,shaft,dot,second,frame){
  const h=pull(t,second?
   [2.0,-70,2.58,40,2.78,35,2.93,35,3.53,146,3.68,142,4.72,142,5.03,162,5.12,162,5.39,-70]:
   [.09,-70,.55,4,.64,4,1.23,163,1.36,157,2.03,157,2.42,138,2.88,138,3.4,156,
   4.69,156,4.96,174,5.32,174,5.63,-70,7.21,-70,7.67,15,7.89,15,8.13,46,8.58,46,8.96,-70])
  if(h<=-59)return
  const tilt=pull(t,second?
   [2,.25,3.58,.32,4.48,.32,4.98,.18,5.14,.15,5.43,.26]:
   [.1,.27,1.24,.24,1.58,.19,2.38,.27,2.75,.27,3.53,.21,4.43,.21,4.94,.039,5.26,.039,5.64,.23,7.22,.33])
  const along=pull(t,second?
   [2,-22,3.1,-22,3.28,24,4.32,24,4.5,21,4.73,21,4.88,24]:
   [.13,-19,1.37,-19,1.62,19,1.94,19,2.16,16,2.89,16,3.22,23,4.4,23,4.57,22,5.12,22,5.43,24,7.22,23,7.91,23,8.07,4,8.35,4,8.49,22])
  const down=pull(t,second?
   [2,-7,2.98,-7,3.3,-8,4.27,-8,4.47,14,5.16,14,5.41,19]:
   [.08,-17,1.37,-17,1.62,-12,1.95,-12,2.21,20,2.99,20,3.27,-9,
    4.43,-9,4.57,13,5.17,13,5.38,10,7.22,-4,7.86,-4,8.07,-18,8.36,-18,8.52,6])
  const x=second?416:288,y=second?425:412,sx=x+h*Math.tan(tilt),sy=y-h
  const draw=ctx=>{
   ctx.save();ctx.translate(sx,sy);ctx.rotate(tilt)
   shaft(ctx,-74,-67)
   const r=rand(frame+34)
   for(let i=0;i<75;i++){
    const a=TAU*r(),d=46+r()*8
    const x=cos(a)*d,y=sin(a)*d
    stroke(ctx,[x,y,x+2.4*sin(a),y-2.4*cos(a)],1,i%4===1?paper:glade)
    if(i%3===1){
     const x=r()*26-13,y=59+r()*126
     stroke(ctx,[x,y,x+.4,y+4],1.2,i%5?jade:paper)
    }
   }
   ctx.restore()
   dot(ctx,sx+along-19,sy+down-19)
  }
  mirror(g,sx,y,155,(h+54)*.46,draw)
  g.save();g.beginPath();g.rect(0,0,960,y+.8);g.clip()
  draw(g);g.restore()
  // The rim follows the actual cross-section, including the wider eyeball.
  const a=sqrt(max(0,56*56-h*h))
  waterline(g,x+(sx-x)*min(1,a/19),y,max(min(39,(h+59)*3),a+10),second?298:260)
 }

 function visitor(g,t,fish,dot,frame){
  const y=537,h=pull(t,[3.77,0,4.39,234,4.55,228,5.76,228,6.06,237,6.21,237,6.8,0])
  if(!h)return
  const x=pull(t,[3.77,673,4.41,559,5.82,559,6.15,547,6.8,730]),top=y-h
  const ahead=pull(t,[3.86,5,4.38,5,4.57,-17,5.56,-17,5.84,-20,6.29,-20,6.65,-13])
  const up=pull(t,[3.78,-18,4.37,-18,4.57,-10,5.26,-10,5.59,1,5.96,1,6.19,-9,6.71,-16])
  const draw=ctx=>{
   ctx.save();ctx.translate(x,top);fish(ctx)
   dot(ctx,158+ahead-19,95+up-19)
   const r=rand(frame+801)
   for(let i=0;i<128;i++){
    const u=129+r()*188,v=124+r()*119
    if(v>u*.83+69||v<u*.72-68)continue
    stroke(ctx,[u,v,u+2,v+5*r()],1.1,i%4?jade:paper)
   }
   ctx.restore()
  }
  mirror(g,x+184,y,394,h*.46,draw)
  g.save();g.beginPath();g.rect(0,0,960,y+1);g.clip();draw(g);g.restore()
  const left=pull(h,[0,45,41,32,139,83,156,19,180,27,232,93])
  const right=pull(h,[0,35,37,139,78,247,144,321,234,376])
  waterline(g,x+(left+right)/2,y,abs(right-left)/2+15,732)
 }
 function air(g,t,frame){
  const u=(t-5.94)/1.26
  if(u<0||u>=1)return
  const r=rand(32),x=pull(t,[5.94,615,6.14,548,6.31,539,6.64,485,6.91,492]),y=425-217*u**1.39
  const scale=step(u,0,.125),s=29*scale+step(u,.39,.86)*5
  if(u<.86&&s>.35){
   g.save()
   g.fillStyle='#91d8d6c9'
   const orb=ell(x,y,s,s*.96,0,TAU,.93)
   g.fill(shape(orb))
   scuff(g,orb,11,deep,r,.41)
   scuff(g,orb,5.2,bleach,r,.65)
   glint(g,x,y,s*.65,s*.65,3.52,4.74,5,paper,rand(frame+781))
   stroke(g,[x+s*.58,y+s*.38,x+s*.52,y+s*.45],3,bleach)
   g.restore()
  }else if(u>=.86){
   for(let i=0;i<7;i++){
    const a=i*TAU/7,v=(u-.86)/.14,d=33+v*44,h=16*(1-v)
    stroke(g,[x+d*cos(a),249+d*sin(a),x+(d+h)*cos(a),249+(d+h)*sin(a)],6*(1-v),deep)
    stroke(g,[x+d*cos(a),249+d*sin(a),x+(d+h)*cos(a),249+(d+h)*sin(a)],3.2*(1-v),paper)
   }
  }
 }
 function make(){
  const scene=landscape(),front=foreground(),a=stalk(140,1),b=stalk(510,2),fish=head(),dot=pupil(382)
  return (g,time)=>{
   const t=((time%9)+9)%9,frame=floor(t*8)%6
   g.save();g.lineCap='round';g.lineJoin='round';g.globalAlpha=1
   scene(g)
   const r=rand(732+frame)
   for(let i=0;i<88;i++){
    const x=r()*960,y=290+395*r()
    stroke(g,[x,y,x+r()*10,y-r()*2],r()+.52,i%3?light:paper)
   }
   ring(g,288,412,.18,t,1.4,134,720)
   ring(g,416,425,2.11,t,1.46,117,890)
   ring(g,774,537,3.85,t,1.5,215,812)
   ring(g,416,425,5.29,t,1.93,114,50)
   ring(g,288,412,5.53,t,1.77,118,40)
   ring(g,774,537,6.49,t,1.37,191,434)
   ring(g,288,412,7.32,t,1.2,88,261)
   ring(g,288,412,8.75,t,.55,65,123)
   peek(g,t,b,dot,true,frame);peek(g,t,a,dot,false,frame)
   drips(g,416,425,t,5.29,462,87)
   drips(g,288,412,t,5.54,871,78)
   visitor(g,t,fish,dot,frame)
   air(g,t,frame)
   front(g,0,410)
   g.restore()
  }
 }
 return {make}
})();

;
// 白纸河，水面以下。大嘴只吐一个小泡，合拢以后鳞片才会依次放气。
// 单眼、尖嘴、层叠的弧鳞与两片短鳍。河面固定，气泡脱离鳞缘后独自上浮。
// 奶纸、钴蓝、青绿，线圈上的缺角纸片是一小处朱红。
const LensScale=(()=>{
  'use strict'
  const ink='#221e19',cream='#ffedc6',blue='#1263a1',deep='#123964'
  const fir='#00574e',green='#008562',tau=2*Math.PI
  const {min,max,cos,sin}=Math
  function random(seed){return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)}
  const mix=(a,b,t)=>a+(b-a)*t
  function ease(a,b,t){
    const r=max(0,min(1,(t-a)/(b-a)))
    return r*r*(3-2*r)
  }
  function pose(t,...pairs){
    let x=pairs[1]
    for(let j=2;j<pairs.length;j+=2)x+=(pairs[j+1]-pairs[j-1])*ease(pairs[j-2],pairs[j],t)
    return x
  }
  // Data are in scene coordinates. Only the moving shapes are composited per exposure.
  function cel(x,y,w,h,paint){
    const cv=document.createElement('canvas'),d=1.5
    cv.width=Math.ceil(w*d);cv.height=Math.ceil(h*d)
    const c=cv.getContext('2d')
    c.scale(d,d);c.translate(-x,-y)
    c.lineJoin=c.lineCap='round'
    paint(c)
    return(g,X=0,Y=0)=>g.drawImage(cv,x+X,y+Y,w,h)
  }
  function stroke(c,p,col,w){
    c.strokeStyle=col;c.lineWidth=w;c.stroke(p)
  }
  function fill(c,p,col){
    c.fillStyle=col;c.fill(p)
  }
  function swish(c,x,y,u,v,col,w){
    c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=col;c.lineWidth=w;c.stroke()
  }
  // A blunt stick and the short torn slivers of the same mark, laid along one curve.
  function brush(c,r,x,y,cx,cy,u,v,width,col,tooth=1){
    const dx=u-x,dy=v-y,len=Math.hypot(dx,dy)||1
    const nx=-dy/len,ny=dx/len
    const pt=(a,d)=>[x*(1-a)*(1-a)+cx*2*a*(1-a)+u*a*a+nx*d,y*(1-a)*(1-a)+cy*2*a*(1-a)+v*a*a+ny*d]
    let p=pt(.035,0),q=pt(.97,0)
    c.beginPath();c.moveTo(...p);c.quadraticCurveTo(cx,cy,...q);c.strokeStyle=col;c.lineWidth=.64*width;c.stroke()
    c.save();c.lineCap='butt'
    const N=Math.ceil(width*tooth+len*.18*tooth)
    for(let i=0;i<N;i++){
      const pos=r(),off=(r()-.5)*width*1.08
      p=pt(pos-.03,off)
      q=pt(min(1.02,pos+(6+32*r())/len),off+r()*1.7-.85)
      swish(c,...p,...q,col,.43+r()*min(width*.55,2.4))
    }
    c.restore()
  }
  function freckles(c,r,col,x0,y0,w,h,n,angle,len=14){
    const dx=cos(angle),dy=sin(angle)
    c.save();c.lineCap='butt'
    for(let i=0;i<n;i++){
      const x=x0+w*r(),y=y0+h*r(),l=1+len*r()**2,t=2.2*(r()-.5)
      swish(c,x,y,x+l*dx+t*dy,y+l*dy-t*dx,col,.38+r()**2*1.6)
    }
    c.restore()
  }
  function halo(c,x,y,rx,ry,col,w,seed){
    const r=random(seed),N=Math.ceil((rx+ry)*1.22)
    let prev=[x+rx,y]
    for(let i=1;i<=N;i++){
      const an=i*tau/N,dx=cos(an),dy=sin(an)
      const next=[x+(rx+sin(an*3)*rx*.024+r()*.8)*dx,y+(ry+cos(an*5)*ry*.023+r()*.7)*dy]
      swish(c,...prev,...next,col,w*(.55+r()*.8))
      const b=(r()-.5)*w*1.4
      swish(c,next[0]+b*dx,next[1]+b*dy,next[0]+b*dx-dy*(6*r()+2),next[1]+b*dy+dx*(6*r()+2),col,.55+r())
      prev=next
    }
  }
  function oval(c,x,y,rx,ry,col){
    c.beginPath();c.ellipse(x,y,rx,ry,0,0,tau);c.fillStyle=col;c.fill()
  }
  function riverside(){
    const r=random(28)
    return cel(0,0,960,720,c=>{
      c.fillStyle=cream;c.fillRect(0,0,960,720)
      for(let j=0;j<28000;j++){
        const x=r()*960,y=r()*720
        c.fillStyle=r()<.44?'#eee3c6':'#ffefd5';c.fillRect(x,y,1+r()*3,1.2+r())
      }
      // Warm paper at the far edge of the water. A few broad strokes run against the current.
      for(let j=0;j<27;j++){
        const x=970*r(),y=80*r(),l=r()*72
        brush(c,r,x,y,x+l*.6,y-l*.25,x+l,y-l*.58,1.6+r()*4,'#efaa3e80')
      }
      for(let i=0;i<33;i++){
        const y=86+r()*18,x=r()*1010-55,w=r()*182+25
        brush(c,r,x,y,x+w/2,y+r()*6-3,x+w,y+r()*3,3+r()*5,r()<.77?blue:'#288bac')
      }
      c.save()
      const current=new Path2D('M-3 108 Q160 127 332 106 T673 99 Q818 89 967 106 L967 722 H-3 Z')
      c.clip(current)
      c.fillStyle='#4089ae';c.fillRect(-3,80,966,648)
      for(let layer=0;layer<3;layer++){
        for(let i=0;i<[850,490,88][layer];i++){
          const x=r()*1160-182,y=120+r()*820
          const len=64+r()*160,turn=sin(x/233+y/110)*.21
          const u=x+len,v=y-(.44+turn)*len
          const col=layer===2?cream:layer===0?(r()<.53?'#6cb0bd':'#3797ac'):(r()<.55?'#286da1':'#337ea6')
          if(layer===2&&y<450&&r()<.83)continue
          brush(c,r,x,y,x+len*(.45+r()*.19),v+(y-v)*.22+18*r(),u,v,(4+28*r())*(layer===0?1:layer===1?.62:.135),col,.56)
        }
      }
      freckles(c,r,cream,-4,99,978,624,6700,-.43,10)
      // White current curls between the rushes, giving the broadest marks breathing room.
      for(let j=0;j<38;j++){
        const x=r()*1180-166, y=103+sin(x*.009)*9+r()**3*56
        brush(c,r,x,y,x+83,y-13-r()*21,x+96+r()*114,y+3,1+r()*6,r()<.69?cream:blue,.64)
      }
      c.restore()
      for(let j=0;j<20;j++){
        const x=504+r()*485,y=76+r()*23
        brush(c,r,x,y,x+36,y-3,x+r()*157,y-8,2.3+r()*6,j%2?blue:deep,.65)
      }
    })
  }
  function reeds(){
    return cel(0,238,960,482,c=>{
      const r=random(592)
      function blade(x,y,d,h,w,col,shine){
        const tilt=d*.45+sin(h)*30
        const p=new Path2D()
        p.moveTo(x,y)
        p.bezierCurveTo(x+tilt*.28,y-h*.61,x+d-57,y-h*1.06,x+d,y-h)
        p.quadraticCurveTo(x+tilt*.24+w,y-h*.72,x+w,y)
        p.closePath()
        fill(c,p,col);stroke(c,p,col,2)
        brush(c,r,x+w*.31,y,x+tilt*.6,y-h*.85,x+d,y-h,w*.52,col)
        brush(c,r,x+w*.31,y,x+tilt*.58,y-h*.78,x+d*.88,y-h*.94,w*.11+1,shine)
        c.save();c.clip(p);freckles(c,r,cream,x-10,y-h,Math.abs(d)+30,h,Math.ceil(h*.55),-1.18,16);c.restore()
      }
      for(let j=0;j<15;j++){
        const y=759+57*r(),x=-179+r()*241,h=135+r()*279
        blade(x,y,51+r()*91,h,10+r()*21,[blue,fir,'#1d796b'][j%3],j%3?cream:'#8ac189')
      }
      for(let j=0;j<12;j++){
        const x=767+r()*254,h=78+r()*129
        blade(x,750+34*r(),70+r()*141,h,13+r()*20,[deep,'#176755','#138170'][j%3],j%3?'#7aaf5b':cream)
      }
      for(let j=0;j<17;j++){
        const x=-40+r()*298,h=53+r()*83
        blade(x,748+15*r(),50+r()*82,h,11+r()*12,[deep,fir,'#277683'][j%3],j%3?'#86af60':cream)
      }
    })
  }
  // Short rough, torn marks are sampled on the current jaw curves. They cling to the lip as it opens.
  function waxEdge(contour){
    const charcoal=new Path2D(),gaps=new Path2D(),crumbs=new Path2D()
    let [x0,y0]=contour[0]
    for(let i=1;i<contour.length;i++){
      const [x1,y1,x2,y2,x3,y3,n]=contour[i]
      const r=random(145+i)
      for(let k=0;k<n;k++){
        const t=(k+r())/n,u=1-t
        const x=x0*u*u*u+3*x1*u*u*t+3*x2*u*t*t+x3*t*t*t
        const y=y0*u*u*u+3*y1*u*u*t+3*y2*u*t*t+y3*t*t*t
        const dx=(x1-x0)*u*u+(x2-x1)*u*t*2+(x3-x2)*t*t
        const dy=(y1-y0)*u*u+(y2-y1)*u*t*2+(y3-y2)*t*t
        const l=Math.sqrt(dx*dx+dy*dy)||1
        const along=2+9*r()**2,d=3.7-r()*7.4
        const w=dx/l,h=dy/l
        const path=r()<.78?charcoal:gaps
        path.moveTo(x-h*d,y+w*d)
        path.lineTo(x-h*d+along*w+r()-.5,y+w*d+along*h+r()-.5)
        if(r()<.32){
          const b=-7-7*r()
          crumbs.moveTo(x-h*b,y+w*b)
          crumbs.lineTo(x-h*b+along*w,y+w*b+along*h)
        }
      }
      x0=x3;y0=y3
    }
    return {charcoal,gaps,crumbs}
  }
  // Lower jaw and upper muzzle meet along a shared hinge. The far red cheek sits behind them.
  function muzzle(open){
    const f=(a,b)=>mix(a,b,open)
    const outline=[[247,209],[262,264,344,331,364,397,120],
      [f(344,314),f(331,391),f(262,245),f(264,350),f(247,195),f(209,336),99],
      [f(229,164),f(200,327),f(208,151),f(223,341),f(220,161),f(249,360),34],
      [f(250,183),f(316,399),f(254,232),f(347,426),f(286,275),f(429,490),117],
      [f(307,304),f(492,532),f(295,300),589,326,655,89],[363,745,404,801,506,850,45],
      [616,850,816,850,916,850,0],[871,536,762,388,590,302,302],
      [522,267,463,253,403,232,143],[334,208,270,168,250,193,101],[246,197,245,203,247,209,12]]
    const face=new Path2D()
    face.moveTo(247,209)
    for(let i=1;i<outline.length;i++){
      const [a,b,h,k,x,y]=outline[i]
      face.bezierCurveTo(a,b,h,k,x,y)
    }
    face.closePath()
    const cheek=new Path2D('M249 210 C266 264 345 328 365 398')
    cheek.quadraticCurveTo(f(344,329),f(331,393),f(305,281),f(293,371))
    cheek.bezierCurveTo(f(286,294),f(266,314),f(267,238),f(239,283),249,210)
    cheek.closePath()
    return {face,cheek,...waxEdge(outline)}
  }
  function bodyPigment(){
    return cel(143,168,806,678,c=>{
      const r=random(365)
      c.fillStyle=green;c.fillRect(143,168,806,678)
      for(let i=0;i<1280;i++){
        const x=135+816*r(),y=128+701*r(),length=12+r()*91,slope=(x<370?.42:x<500?.27:.6)+r()*.28
        const toX=x+length*slope
        const pigment=r()<.6?(r()<.42?'#03705b':'#13976d'):(r()<.55?'#0c865a':'#00735f')
        brush(c,r,x,y,x+length*slope*.7,y+length*.47,toX,y+length,2+12*r(),pigment,.54)
      }
      freckles(c,r,cream,143,168,798,682,6600,1.09,11)
      freckles(c,r,ink,143,168,783,678,1320,1.08,19)
      const band=new Path2D('M230 192 C293 184 370 238 404 269 Q338 231 297 229 L312 239 Q264 208 238 214 Z')
      fill(c,band,cream);stroke(c,band,cream,4)
      for(let i=0;i<8;i++)brush(c,r,250,192+r()*23,312,207+r()*14,369+46*r(),241+20*r(),2+r()*5,i%3?cream:green)
      for(const [x,y,dx] of [[302,212,10],[323,220,12],[349,235,9]])brush(c,r,x,y,x+dx/2,y+2,x+dx,y+dx*.56,8,ink)
      brush(c,r,253,210,270,224,323,309,12,fir)
      brush(c,r,357,403,385,409,371,362,5,fir)
    })
  }
  function eyeArt(){
    return cel(392,242,147,149,c=>{
      const r=random(8180)
      oval(c,464,318,49,51,cream)
      freckles(c,r,'#dabe8b69',419,288,77,45,59,-.47,6)
      halo(c,464,318,49,51,ink,5,72)
      brush(c,r,425,350,434,369,472,371,3,fir)
    })
  }
  function pupilArt(){
    return cel(-26,-26,52,52,c=>{
      const r=random(77)
      oval(c,0,0,18,19,ink)
      halo(c,0,0,17,18,ink,2.7,66)
      freckles(c,r,'#ffefc375',-13,-11,21,19,10,.7,4)
    })
  }
  function finArt(near){
    return cel(-174,-39,212,176,c=>{
      const r=random(near?916:71)
      const palm=new Path2D('M18 18 Q-12 -32 -66 1 C-128 33 -181 85 -158 88 Q-150 90 -101 55 C-129 93 -135 116 -119 112 Q-106 110 -69 68 C-87 115 -85 123 -72 118 Q-58 113 -38 88 Q-7 45 24 56')
      stroke(c,palm,cream,18);stroke(c,palm,ink,10);fill(c,palm,near?green:fir)
      c.save();c.clip(palm)
      for(let j=0;j<148;j++){
        const x=-173+r()*213,y=-36+142*r()
        swish(c,x,y,x+43,y-45,near?(j%3?fir:green):'#084c51',r()*4)
      }
      freckles(c,r,cream,-171,-35,206,168,413,-.81,10)
      c.restore()
      // Interrupted ink at the bends keeps the short fins as coarse as the lip.
      brush(c,r,17,17,-8,-31,-66,1,5,ink)
      brush(c,r,-78,8,-125,36,-151,68,5.5,ink)
      brush(c,r,-131,77,-121,68,-102,56,3,cream)
      brush(c,r,-101,56,-127,91,-127,102,5,ink)
      brush(c,r,-82,116,-80,95,-70,70,4,ink)
      brush(c,r,-38,87,-7,46,21,55,4.3,ink)
      for(let j=0;j<9;j++){
        const x=-55+r()*57,y=2+18*r()
        swish(c,x,y,x+19,y+23,fir,1+r()*2)
      }
    })
  }
  // Curved scale boundaries. Small apertures open one after the other, never all at once.
  const scales=[
    [537,306,1.08,0],[509,378,1.08,1],[463,452,1.06,2],[406,514,.94,3],
    [620,350,1,1],[587,421,1.02,2],[540,494,1.04,3],[490,572,1.06,4],
    [688,415,.92,2],[653,482,1.04,3],[618,551,1.14,4],[582,632,1.10,5],
    [737,497,.96,4],[704,567,1.04,5],[680,645,1.12,6],[781,594,1,6],[760,676,1.03,7]
  ]
  function scalePaint(j){
    return cel(-48,-27,144,134,c=>{
      const r=random(24+j)
      const a=new Path2D('M-17 -10 Q38 -17 60 25 Q88 90 -2 77 Q-46 66 -36 28 Z')
      c.save();c.clip(a);fill(c,a,green)
      for(let i=0;i<110;i++){
        const x=-49+r()*111,y=-36+r()*86
        swish(c,x,y,x+16+r()*14,y+48,r()<.7?fir:'#1b956a',1+r()*7)
      }
      freckles(c,r,cream,-44,-27,131,137,250,1.06,9)
      c.restore()
      const offset=r()*8-4
      brush(c,r,43,-3,76,30,58,64+offset,15,ink)
      brush(c,r,55,59,36,85,-11,68+offset,14,ink)
      brush(c,r,44,0,74,29,54,60+offset,10,cream)
      brush(c,r,56,56,37,81,-18,67+offset,11,cream)
      brush(c,r,41,-1,51,16,55,29,6,fir)
      brush(c,r,-4,14,7,22,11,39,5,fir)
      oval(c,17,29,3.1,3.5,ink)
    })
  }
  function diskArt(){
    return cel(-53,-50,105,98,c=>{
      const p=new Path2D('M28 -21 C5 -55 -42 -36 -38 4 C-35 42 18 52 35 13 Q39 5 35 -3 C18 6 12 -15 28 -21 Z')
      fill(c,p,'#e43d25');const r=random(71)
      c.save();c.clip(p)
      for(let j=0;j<35;j++){
        const x=-35+r()*72,y=-39+r()*59
        swish(c,x,y,x+21,y+14,j%2?'#f26334':'#d43724',4)
      }
      freckles(c,r,cream,-35,-35,70,70,93,.56,8)
      c.restore();stroke(c,p,ink,4.7)
    })
  }
  function airArt(seed){
    return cel(-51,-51,102,102,c=>{
      const r=random(seed)
      // Unpainted centre: the scales, then the water, remain legible through each bubble.
      oval(c,0,0,42,41,'#79d7ee91')
      halo(c,0,0,43,42,deep,6.8,seed+737)
      halo(c,0,0,38.5,37.5,'#e3fbf0',4.8,seed+88)
      brush(c,r,-35,-4,-34,-34,-1,-34,13,'#fff8dc')
      brush(c,r,-31,-10,-25,-28,-9,-28,8,cream)
      brush(c,r,8,-36,11,-36,18,-32,5.7,cream)
      brush(c,r,13,33,31,28,33,13,5,'#dcf4ed')
    })
  }
  function make(){
    const sky=riverside(),front=reeds(),paint=bodyPigment(),pupil=pupilArt(),eye=eyeArt()
    const fronts=[finArt(true),finArt(false)],disk=diskArt(),edge=Array.from({length:4},(_,i)=>scalePaint(i))
    const air=[airArt(5),airArt(81),airArt(45)]
    const throat=cel(211,191,184,225,c=>{
      const r=random(106)
      c.fillStyle='#e04a32';c.fillRect(211,191,184,225)
      for(let i=0;i<77;i++){
        const x=225+r()*136,y=190+r()*206
        swish(c,x,y,x+18,y+49,i%3?'#bb3924':ink,1+r()*3)
      }
      brush(c,r,275,376,302,350,362,359,8,ink)
      freckles(c,r,cream,224,186,143,201,340,1.2,9)
    })
    function bodyPose(t){
      const x=pose(t,.55,0,1.52,-7,2.34,-7,2.68,0,4.3,0,4.7,10,5.45,-8,6.79,1,7.85,0)
      const y=pose(t,.59,0,1.56,-20,2.29,-20,2.75,-8,3.43,0,4.15,0,4.59,16,5.22,-15,6.5,-10,7.8,0)
      const a=pose(t,.69,0,1.57,.047,2.3,.047,3.4,0,4.17,0,4.75,-.12,5.6,-.014,6.15,.043,7.62,0)
      return {x,y,a}
    }
    function place(c,t){
      const {x,y,a}=bodyPose(t)
      c.translate(506+x,463+y);c.rotate(a);c.translate(-506,-463)
    }
    function project(u,v,t){
      const {x,y,a}=bodyPose(t),dx=u-506,dy=v-463
      return [506+x+dx*cos(a)-dy*sin(a),463+y+dy*cos(a)+dx*sin(a)]
    }
    function fin(c,t,index){
      const a=pose(t,.7,0,1.55,.2,2.19,.2,2.63,.09,3.35,0,4.23,0,4.61,-.31,5.22,.22,6.75,.12,7.7,0)
      c.save();c.translate(index?322:531,index?531:565);c.rotate(index?.19-a*.9:a)
      if(index)c.scale(.82,.87)
      fronts[index](c)
      c.restore()
    }
    function fishEye(c,t){
      eye(c)
      const blink=pose(t,3.57,0,3.64,1,3.71,0,4.37,0,4.46,1,4.51,1,4.62,0,8.12,0,8.19,1,8.31,0)
      if(blink>.5){
        oval(c,464,318,42,42,cream)
        brush(c,random(39),427,318,465,366,501,317,8,ink)
        return
      }
      const x=pose(t,.31,15,.53,-19,1.73,-19,2.07,-26,2.47,-26,3.28,-19,3.73,-19,3.90,1,4.11,1,4.26,24,4.9,24,5.1,27,5.56,21,6.05,18,6.49,25,7.08,16,7.32,16,7.49,-8,7.91,-8,8.26,15)
      const y=pose(t,.31,-19,.53,-17,1.73,-17,2.07,4,2.47,4,3.28,-19,3.73,-19,3.9,1,4.11,1,4.26,12,4.9,12,5.1,-1,5.56,-17,6.05,-21,6.49,-8,7.08,-23,7.32,-23,7.49,-27,7.91,-27,8.26,-19)
      pupil(c,464+x,318+y)
    }
    function airAt(c,x,y,sz,i,stretch=1){
      if(sz<1)return
      c.save();c.translate(x,y);c.scale(sz/(42*stretch),sz*stretch/42);air[i%3](c);c.restore()
    }
    const emit=[
      [0,4.69,32,1.4],[1,4.94,21,1.61],[4,5.04,25,1.28],[5,5.20,32,1.76],
      [7,5.32,17,1.98],[8,5.43,24,1.42],[6,5.54,27,1.64],[9,5.68,21,1.58],
      [12,5.76,30,1.65],[10,5.89,33,1.71],[13,6.02,21,1.33],[15,6.18,26,1.53]
    ]
    const closed=muzzle(0),wide=muzzle(1),half=muzzle(.91)
    function actor(c,t){
      const open=pose(t,.74,0,1.43,1,2.05,1,2.29,.91,2.74,.91,3.14,0)
      const {face,cheek,charcoal,gaps,crumbs}=open<.0001?closed:open>.9999?wide:Math.abs(open-.91)<.0001?half:muzzle(open)
      c.save();place(c,t);fin(c,t,1)
      if(open>.016){
        c.save();c.clip(cheek);throat(c);c.restore();stroke(c,cheek,ink,5)
      }
      stroke(c,face,ink,10)
      c.save();c.clip(face);paint(c)
      // Shoulders rise in a short travelling wave, exposing the small air traps.
      for(let i=scales.length-1;i>=0;i--){
        const [x,y,s,row]=scales[i]
        const k=emit.find(v=>v[0]===i)
        const wind=k?pose(t,k[1]-.3,0,k[1]+.04,1,k[1]+.27,0):0
        const lift=wind*18
        if(wind>0)oval(c,x+19,y+51,44,23,fir)
        c.save();c.translate(x+lift*.25,y-lift);c.rotate(-wind*.09);c.scale(s,s)
        edge[(i+row)%4](c);c.restore()
      }
      const phase=Math.floor(t*7)%3
      const r=random(786+phase)
      freckles(c,r,cream,152,187,735,534,500,1.05,9)
      freckles(c,r,'#00574e',230,229,694,533,211,1.11,13)
      c.restore()
      stroke(c,face,cream,11)
      // Outside charcoal and the cream lip share an outline throughout the jaw action.
      c.save();c.clip(face)
      stroke(c,face,cream,20)
      stroke(c,crumbs,fir,1.04)
      c.restore()
      stroke(c,face,ink,5)
      stroke(c,charcoal,ink,1.8)
      stroke(c,gaps,cream,1.14)
      fin(c,t,0);fishEye(c,t)
      c.restore()
    }
    function wake(c,x,y,k,seed){
      if(k<.04)return
      const r=random(seed)
      for(let i=0;i<5;i++){
        const off=(i%2?1:-1)
        brush(c,r,x+off*k*(30+7*i),y+i*4,x+off*k*(63+i*14),y+i*4-7,x+off*k*(64+i*15),y+i*4+2,2.7+i*.43,i%2?cream:blue)
      }
    }
    function buoy(c,t){
      const lift=pose(t,3.25,0,3.39,-17,3.63,3,3.85,-1,4.2,0)
      const X=163,Y=101+lift
      c.save();c.translate(X,Y)
      const r=random(998)
      brush(c,r,-49,-132,-7,-77-1.4*lift,-4,-36,3,ink)
      disk(c)
      c.restore()
      brush(c,r,X-57,108,X,111,X+52,105,7,cream)
      brush(c,r,X-66,110,X-4,117,X+63,108,3.5,blue)
      wake(c,X,102,1,2)
    }
    function release(c,t){
      if(t>2.14&&t<3.32){
        const k=max(0,(t-2.21)/1.11)
        const [sx,sy]=project(264,300,2.21)
        const x=mix(sx,163,1-(1-k)**2.7)
        const y=mix(sy,128,k**1.65)
        airAt(c,x,y,17.5*ease(2.14,2.34,t)*(1-ease(3.28,3.32,t)),0,1+.1*sin(10*k))
      }
      if(t>3.25&&t<3.94)wake(c,163,106,ease(3.25,3.56,t)*(1-ease(3.56,3.94,t)),394)
      for(const [j,start,R,duration] of emit){
        const [x,y,s]=scales[j]
        const count=1+[0,0,1,0,1,0,0,2,2,1,0,0,2,1,0,2][j]
        for(let k=0;k<count;k++){
          const delay=k*(.108+.02*(j%3)),dt=t-start-delay
          const span=duration+.061*k
          if(dt<-.13||dt>=span+.23)continue
          const hold=j===0?.16:0
          const r=R*[1,.43,.29][k],p=max(0,min(1,(dt-hold)/(span-hold)))
          const q=p*(.72+p*.28)
          const a=(j+2)*3.3
          const [sx,sy]=j===0?project(x+35*s,y+58*s,min(t,start+hold)):project(x+31*s,y+60*s+5*k,start+delay)
          const drift=(j===7?30:j===1?9:j===0?-24:j%2?-29:49)
          const spread=k===0?0:k===2?14:j===13?22+25*p:-21
          const u=sx+sin(p*5+a)*p*20+sin(p*10)*5+drift*ease(0,.92,p)+spread
          const v=mix(sy,104+r*.64,q)
          const sz=r*ease(j===0?-.13:-.08,j===0?.14:.18,dt)*(1-ease(.944,1,p))
          airAt(c,u,v,sz,j+k,1+.075*sin(p*9+a))
          if(p>.936&&k===0)wake(c,u,100,.59*ease(span-.11,span+.05,dt)*(1-ease(span+.05,span+.23,dt)),j+90)
        }
      }
    }
    return(c,seconds)=>{
      const t=((seconds%9)+9)%9
      c.save();c.lineCap='round';c.lineJoin='round'
      sky(c);buoy(c,t);actor(c,t);release(c,t);front(c)
      c.restore()
    }
  }
  return {make}
})()

;
// Six dry, close-up Foley sounds. Each cue is synthesized on first use.
const LensAudio=(()=>{
  'use strict'
  const rate=32000,tau=Math.PI*2
  const specs=new Map([
    // seconds, peak, minimum retrigger interval, noise seed
    ['iris', [.290,.44,.115,12]], ['wind',[.384,.38,.155,27]],
    ['print',[.845,.28,.360,68]], ['turn',[.257,.19,.084,19]],
    ['plip', [.192,.18,.066,23]], ['reed',[.675,.15,.290,81]]
  ])
  function compose(ctx,key){
    const [length,peak,,seed]=specs.get(key)
    const buffer=ctx.createBuffer(1,Math.ceil(rate*length),rate)
    const x=buffer.getChannelData(0)
    let state=seed
    const rand=()=>((state=Math.imul(1664525,state)+1013904223|0)>>>0)/4294967296
    // Each patch of friction has a separate passband and pressure curve.
    function rub(t,d,lo,hi,level,crest=.4,fall=1.7){
      const a=1-Math.exp(-tau*lo/rate),b=1-Math.exp(-tau*hi/rate)
      const start=Math.round(t*rate),n=Math.min(Math.ceil(rate*d),x.length-start)
      let low=0,high=0,smoothed=0
      for(let i=0;i<n;i++){
        const white=rand()*2-1,u=i/n
        low+=a*(white-low);high+=b*(white-high)
        smoothed+=b*(high-low-smoothed)
        const env=u<crest?u/crest:((1-u)/(1-crest))**fall
        x[start+i]+=level*smoothed*env
      }
    }
    function body(t,decay,hz,end,level,bend=.008){
      const start=Math.round(t*rate),n=Math.min(Math.ceil(6*rate*decay),x.length-start)
      const k=Math.exp(-1/(rate*decay)),q=Math.exp(-1/(rate*bend))
      let p=0,amp=level,delta=hz-end
      for(let i=0;i<n;i++){
        x[start+i]+=amp*Math.sin(p)*Math.min(1,i/15)
        p+=tau*(end+delta)/rate;delta*=q;amp*=k
      }
    }
    function metal(t,v,pitch){
      rub(t,.015,1550,10000,v,.04,2.8)
      rub(t,.032,350,3200,.68*v,.09,2.5)
      body(t,.012,1130*pitch,1090*pitch,.19*v)
      body(t+.001,.010,2960*pitch,2920*pitch,.12*v)
      body(t+.003,.016,489*pitch,413*pitch,.21*v)
    }
    function drop(t,f,v){
      rub(t,.037,650,4800,.29*v,.12)
      body(t,.017,1.08*f,2.41*f,v,.023)
      body(t+.002,.010,2.25*f,4.5*f,.19*v,.018)
      body(t+.012,.024,.43*f,.68*f,.14*v)
    }
    function paper(t,d,v){
      rub(t,d,310,4200,.49*v,.53)
      rub(t+.17*d,d*.72,1850,8100,.3*v,.73)
      for(let i=0;i<20;i++){
        const u=(i+rand())/24
        rub(t+d*u,d*(.04+.08*rand()),540+rand()*2000,4210+rand()*3800,
          v*(.18+rand()*.39)*Math.sin(Math.PI*u),.19)
      }
    }
    if(key==='iris'){
      // Release, first curtain, blade travel, spring return and damped latch.
      metal(0,.45,1.53);metal(.017,1.02,.91)
      body(.017,.023,277,162,.35)
      body(.018,.025,3297,3119,.094)
      body(.021,.035,1719,1631,.1)
      rub(.021,.086,360,4800,.44,.14,1.1)
      rub(.035,.065,1800,6700,.27,.67)
      metal(.092,1.32,1.16);metal(.102,.59,.78)
      body(.095,.019,395,214,.34)
      rub(.086,.067,980,9350,.55,.15,2.1)
      metal(.133,.27,1.11);body(.113,.029,650,627,.052)
      body(.109,.041,2265,2185,.068);body(.150,.019,810,654,.05)
    }else if(key==='wind'){
      // The ratchet accelerates, then slows at its physical stop.
      rub(.021,.254,400,3700,.35,.55)
      for(const [i,t] of [.006,.052,.086,.114,.137,.159,.184,.213,.249].entries())
        metal(t,.55+.1*(i%3),1.27+.15*Math.sin(i*.6))
      metal(.289,1,.73);body(.290,.016,316,226,.39)
      metal(.314,.25,1.07)
    }else if(key==='print'){
      rub(0,.395,115,1340,.7,.22)
      rub(.082,.32,850,3450,.21,.41)
      for(let i=0;i<12;i++)
        drop(.022+.027*i+rand()*.01,368+rand()*622,.047+rand()*.097)
      paper(.261,.421,1)
      rub(.433,.27,760,2340,.31,.37)
      rub(.663,.085,190,4500,.78,.037,2.3)
      body(.663,.027,235,137,.28)
      rub(.709,.091,420,3850,.38,.093)
    }else if(key==='turn'){
      paper(.003,.172,1.08)
      rub(.029,.123,230,860,.58,.37)
      rub(.123,.099,570,3880,.62,.13)
      body(.139,.017,274,119,.17)
      rub(.167,.050,720,6800,.36,.11)
    }else if(key==='plip'){
      rub(.001,.108,95,1390,.77,.22)
      drop(.018,516,.87);drop(.069,850,.125)
      rub(.039,.129,330,2430,.21,.21)
    }else if(key==='reed'){
      rub(.001,.53,140,1260,.4,.25)
      rub(.114,.438,850,3210,.096,.47)
      for(let i=0;i<17;i++)drop(.048+.018*i+rand()*.015,240+rand()*530,.033+rand()*.084)
      drop(.387,345,.135);drop(.463,620,.061)
      for(const t of [.06,.182,.237,.414,.473]){
        rub(t,.082+rand()*.11,1850,6700,.18,.44)
        rub(t+.02,.119,3610,7500,.082,.38)
      }
      rub(.296,.357,200,1510,.22,.52)
    }
    let top=0
    for(let i=0;i<x.length;i++){
      x[i]*=Math.min(1,i/9,(x.length-1-i)/240)
      top=Math.max(top,Math.abs(x[i]))
    }
    if(top>0)for(let i=0;i<x.length;i++)x[i]*=peak/top
    return buffer
  }
  function make(){
    let ctx=null,bus=null,enabled=false,closed=false
    const sounds=new Map(),voices=new Set()
    function discard(v){
      voices.delete(v)
      v.src.onended=null
      v.src.disconnect();v.env.disconnect()
    }
    function mute(){
      enabled=false
      if(bus)bus.gain.value=0
      for(const v of voices){
        try{v.src.stop()}catch{}
        discard(v)
      }
    }
    function close(){
      if(closed)return
      closed=true;mute()
      if(bus)bus.disconnect()
      try{if(ctx&&ctx.state!=='closed')ctx.close().catch(()=>{})}catch{}
      sounds.clear();bus=ctx=null
    }
    function enable(on){
      if(closed)return false
      if(!on){mute();return false}
      try{
        if(!ctx){
          const Context=globalThis.AudioContext||globalThis.webkitAudioContext
          if(!Context)return false
          ctx=new Context()
          bus=ctx.createGain()
          bus.connect(ctx.destination)
        }
        if(ctx.state==='closed'){close();return false}
        if(ctx.state==='suspended'||ctx.state==='interrupted')ctx.resume().catch(mute)
        // Bound even the sum of all six simultaneous attacks to < 0.82.
        bus.gain.value=.5
        enabled=true;return true
      }catch{close();return false}
    }
    function play(key){
      if(!enabled||!specs.has(key)||ctx.state==='closed')return false
      try{
        if(!sounds.has(key))sounds.set(key,compose(ctx,key))
        const t=ctx.currentTime
        for(const v of voices){
          if(v.key!==key||v.retiring)continue
          if(t-v.t<specs.get(key)[2])return false
          v.retiring=true
          v.env.gain.setValueAtTime(1,t)
          v.env.gain.linearRampToValueAtTime(0,t+.005)
          v.src.stop(t+.006)
        }
        const src=ctx.createBufferSource(),env=ctx.createGain()
        src.buffer=sounds.get(key)
        src.connect(env);env.connect(bus)
        const v={key,t,src,env}
        src.onended=()=>discard(v)
        voices.add(v);src.start(t)
        return true
      }catch{mute();return false}
    }
    return {enable,play,close,get enabled(){return enabled}}
  }
  return {make}
})()

;
/* Six postmarks. One wet, salty souvenir hides by the third picture. */
const LensMarks=(()=>{
 function seal(id){
   const paper=document.createElement('canvas')
   paper.width=480;paper.height=336
   const c=paper.getContext('2d'),{oil,black,mark,rng,ring}=LensBlink.brush
   c.scale(2.4,2.4);c.lineCap='round';c.lineJoin='round'
   const lemon=['#ffbd19','#f1790d','#ffdf63'],berry=['#084389','#142952','#408fd9'],skin=['#fd7660','#d64032','#ffab85'],cloud=['#ffedcd','#c69255','#ffffee'],purple=['#696283','#4f4166','#a698b2'],ink='#1b2434'
   function draw(d,col,seed=126,theta=-.99,bounds=[0,0,200,140],weight=3.8){
     const p=typeof d==='string'?new Path2D(d):d
     oil(c,p,...col,...bounds,theta,seed,2)
     if(weight)black(c,p,weight,ink)
   }
   const line=(d,w=3,color=ink)=>black(c,new Path2D(d),w,color)
   const r=rng(id)
   const shade=(x,y)=>{for(let k=0;k<60;k++){
     let dx=r()*92-46,dy=(r()-.5)*(1-Math.abs(dx)/46)*15
     mark(c,x+dx,y+dy,x+dx+r()*21,y+dy-r()*3,'#21487b69',.6+r()*1.3)}}
   switch(id){
     case 35:
      // Tail of the fisherman, caught on a corner of the photograph.
      draw('M34 23L169 15L176 119L43 125Z',cloud,657,.36)
      draw('M46 32L159 26L164 93L52 102Z',berry,49,-.18)
      draw('M166 73Q154 61 131 53L136 71L107 74L126 88L113 101Q138 102 161 91L168 91Z',lemon,116,.6)
      line('M163 82 L137 79M158 85L135 92',1.9)
      line('M15 39L31 50M10 64L29 62M22 87L35 76',3.1,'#125080')
      break
     case 34:
      draw('M22 46L90 43Q112 40 123 58Q132 47 164 44L184 105Q134 109 115 124L36 121Z',berry,821)
      draw('M29 37Q86 30 106 60Q123 31 166 31L177 101Q127 99 115 116Q94 92 43 111Z',cloud)
      line('M106 60L115 115M37 54Q79 47 98 68M41 67Q80 58 99 79M132 72L161 64M123 84L163 76',2.5,'#163073')
      for(let [x,y,z] of [[111,41,10],[90,24,6],[134,15,9]]){
        draw(ring(x,y,z,z+1,.3),['#86cec6','#00727f','#89e5ca'],49,-.72,[x-z,y-z,2*z,2*z],2.2)
        mark(c,x-3,y-2,x-1,y-4,'#fff6db',2.5)
      }break
     case 27:
      shade(93,119)
      draw(ring(99,78,39,40,1.25),berry,912,-1.22)
      line('M100 39 L94 53 L108 62 L94 82 L103 92 L100 115',2.9,'#fdedce')
      line('M45 42Q18 62 36 99M60 50Q40 61 48 90M147 36Q170 53 153 85M157 23Q187 49 170 81',3.6,'#103774')
      break
     case 26:
      shade(94,120)
      draw('M98 15L114 51L158 49L130 79L147 117L102 101L67 121L74 83L39 61L81 54Z',lemon,199)
      line('M37 33L24 14M19 54L7 49M133 26L146 9M161 31L184 21',4,'#f09d10')
      break
     case 6:
      draw('M188 104Q135 86 130 57Q130 22 114 25Q99 27 106 54 Q79 10 66 18Q53 25 81 65Q39 37 32 52Q24 66 70 87Q39 83 35 99Q32 118 80 110Q109 107 151 134Z',skin,2005,.85)
      line('M47 19 Q23 20 16 39M25 9 Q11 12 6 21M149 17 Q159 23 160 38M160 5Q174 13 176 24',3,'#114878')
      break
     case 16:
      draw('M25 114L66 92L43 78L77 73L55 53L85 60L75 32L100 52L108 14L122 49L145 25L142 54L176 43L152 68L181 68L153 88L172 104L130 99L111 110L92 108L64 120L28 125Z',purple,401,-.75,[0,0,200,140],0)
      for(let j=0;j<19;j++)mark(c,13+j*5,121+r()*5,33+j*5,118+r()*5,'#61597591',2+r())
      break
   }
   return paper
 }
 return {seal}
})()

;
const PhotoRoom=(()=>{
 const scenes=[
   [21,'岸上的合照','五只眼睛，一枚红纸眼罩。来帮忙的朋友想把每一只眨眼都遮住。',LensBlink,[[125,'turn'],[302,'turn'],[427,'turn'],[628,'reed']].map(([t,k])=>[t/100,k])],
   [29,'不要叫我的名字','芦苇里冒出的第一只眼睛在探路。要看见第二只，先别招呼它。',LensReed,[[.33,'plip'],[2.25,'plip'],[3.89,'reed'],[5.42,'reed'],[6.99,'plip'],[7.59,'plip']]],
   [12,'等水烧开','听说她能把整条河烧开。有人等了半天，只等到一个小泡。',LensScale,[[2.24,'plip'],[3.32,'reed'],[4.86,'plip'],[5.05,'plip'],[5.44,'plip'],[5.68,'plip'],[6.02,'plip'],[6.18,'plip']]]
 ]
 const guest={
 '012':[35,'钓照片','菲娅把相片晾在河上。沐澄从水下看，五只眼睛全多了一圈蓝。汐亚吐了个泡，把相片托上了岸。','金吉赶来收线。它头一次钓到自己，只有一截尾巴，在照片的右下角。'],
 '021':[34,'三页的河','菲娅把照片折成一本小书。汐亚吐的泡被夹在里面，书总也合不上。沐澄拿眼柄顶住书脊。','修伊借去看了一晚。第二天还回来，泡都跑到了页脚。原来它倒着读了一夜。'],
 '102':[27,'没出声的那一张','沐澄请照相馆别喊“一、二、三”。菲娅闭起眼，替大家在心里数。数到三，汐亚吐了个泡，把那声快门含住了。','鲁音捡到一颗会响的蓝粒。每唱到末尾，河两岸的朋友就站直一次。'],
 '120':[26,'多值一个晚上','沐澄看见水底有星星。汐亚翻过身，星星就一颗颗浮了起来。菲娅替它们照了张合影。','奈特把相片别在胸口。那晚他睡得很香，胸口的星星一颗也没掉。'],
 '201':[6,'总有人在画外','汐亚请大家挤一挤。菲娅往左挪，沐澄往右挪，终于给那两只忙前忙后的手腾出了地方。','洗完照片，莫里看了好久。一只手收好了照片，另一只还在相纸里挥。'],
 '210':[16,'背面也洗一张','汐亚用泡泡托着相纸。沐澄从底下看见一个小小的刺球。菲娅把相纸翻过来，刺球又不见了。','皮可来取照片，挑了一张空白的。回到家，他等灯亮了才拆开给影子看。']
 }
 const phrases=[
 [[1.04,'五只眼睛都到齐了。'],[2.31,'先挡哪只好呢？'],[4.48,'红纸又晚了一步。'],[5.68,'手比眼睛还忙。'],[6.12,'一只接一只。'],[7.38,'五位都睡着了。'],[8.17,'先醒的，先别出声。'],[9,'再来一次吧。']],
 [[.21,'连水也没出声。'],[2.18,'左眼先去探路。'],[3.91,'两只眼睛都来了。'],[5.14,'嘘，别叫我的名字。'],[5.55,'先藏好一只。'],[5.66,'沐澄躲下去了。'],[6.93,'扑了个空。'],[7.56,'只剩下水纹。'],[8.61,'再看最后一眼。'],[9,'藏好了。']],
 [[.75,'今天谁在岸上？'],[2.25,'等一个大动静。'],[3.31,'就这么一小颗。'],[4.68,'嘴巴先歇一歇。'],[5.27,'鳞片里漏了点气。'],[6.76,'白纸河开锅了。'],[7.92,'最后几个，慢点儿。'],[9,'水凉了。']]
 ]
 const who=id=>cast.find(o=>o.id===id), name=i=>who(scenes[i][0]).name, solo=()=>document.body.classList.contains('lensSolo')
 const label=([i,f])=>phrases[i].find(v=>f/24<v[0])[1],code=a=>a.map(v=>v[0]).join('')
 const stamp=f=>`0${Math.floor(f/24)}.${('0'+Math.floor((f%24)*100/24)).slice(-2)}`
 let leave=null, shots=[],history=[],book=new Map(),paint=[]
 const html=()=>`<section class="ph" id="photo">
 <div class="phTop"><div><strong>GRUMO　/　河畔暗房</strong><h1>白纸河照相馆</h1></div><p>每位拍一张，凑成一卷。<br>看你先拍谁，六个故事里会洗出一个。</p></div>
 <div class="phDesk"><div class="phLeft">
 <div class="phTabs" role="group" aria-label="挑一个先拍">${scenes.map(([id],i)=>`<button data-scene="${i}"><span>0${i+1}</span>${name(i)}<i></i></button>`).join('')}</div>
 <div class="phFrame"><canvas id="finder" width="1440" height="1080" aria-label="动画取景框"></canvas><span class="phProof" hidden>已留底</span></div>
 <div class="phPlay"><button id="pausePh"></button><input aria-label="拖动到想拍的一格" type="range" min="0" max="215" value="0" step="1"><output></output><button id="soundPh" aria-pressed="false">开声音</button></div>
 </div>
 <div class="phRight"><div class="phNote"><strong id="phIndex"></strong><h2 id="phTitle"></h2><p id="phHint"></p></div>
 <div class="phAct"><button id="shutter"></button><button id="retake" hidden>重拍</button></div>
 <div class="phRoll"><div class="phMini"><b>本卷底片</b><span id="phCount" role="status"></span></div><div class="phStrip"></div>
 <div id="lab"></div></div></div></div>
 <details id="phArchive" hidden><summary></summary><div></div></details>
 <div class="phBottom"><span>${solo()?'格鲁莫世界　 /　白纸河':'白纸河　 /　互动故事'}</span>
 <div>${solo()?'':`<a href="#watch/snap">看《拍好了？》</a><a href="../../18/格鲁莫世界/river.pdf" target="_blank" rel="noopener">两张纸，玩照相馆 ↗</a><a href="#dock">去半拍码头</a><a href="#lost">去失物坡认领</a>`}<button id="clearPh">换一卷</button><button id="undoPh" hidden>取回上卷</button></div></div>
 </section>`
 const board=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c}
 function project(i,f,canvas){
   const g=canvas.getContext('2d')
   g.save();g.setTransform(canvas.width/960,0,0,canvas.height/720,0,0)
   ;(paint[i]??=scenes[i][3].make())(g,f/24)
   g.restore()
 }
 const view=([i,f],w=1440)=>{let c=board(w,w*.75);project(i,f,c);return c}
 function print(list){
   const one=list.length===1,paper=board(one?1560:1080,one?1490:1920),g=paper.getContext('2d')
   const ink='#102e54',red='#c03418',gray='#4d6273',left=one?60:52
   g.fillStyle='#fff5df';g.fillRect(0,0,paper.width,paper.height)
   const line=(s,x,y,size,c=ink,wt='bold',max=paper.width-x-left)=>{
     g.fillStyle=c;g.font=wt+' '+size+'px "Microsoft YaHei","PingFang SC",sans-serif';g.fillText(s,x,y,max)
   }
   const rule=(x,y,w)=>{g.fillStyle=ink;g.fillRect(x,y,w,3)}
   line('GRUMO',left,one?91:87,one?60:48,red,'900')
   line('格鲁莫世界　 /　白纸河照相馆',one?805:551,one?88:84,one?44:31)
   rule(left,one?121:117,paper.width-left*2)
   for(let j=0;j<list.length;j++){
     const v=list[j],[i,f]=v,m=view(v),x=one?60:52,y=one?148:153+j*431,w=one?1440:548
     g.imageSmoothingQuality='high';g.drawImage(m,x,y,w,w*.75)
     if(one){
       line(label(v),60,1340,71);line(name(i)+'　 /　'+scenes[i][1],61,1420,39);line(stamp(f)+' s',1270,1419,39,red)
     }else{
       line('0'+(j+1),650,y+102,71,red);line(stamp(f)+' s',904,y+99,27,gray)
       line(name(i),650,y+222,50);line(label(v),650,y+293,31,ink,'normal')
       rule(650,y+352,375)
     }
   }
   if(!one){
     const [id,title,u,v]=guest[code(list)]
     line(title,51,1517,60);line('寄给'+who(id).name,630,1512,31,red,'bold',217)
     g.drawImage(LensMarks.seal(id),852,1393,200,140)
     let y=1594
     for(const words of [u,v]){
       let group=''
       for(const l of words){if(group.length>=26&&!'，。！？、”'.includes(l)){line(group,54,y,33,ink,'normal');group='';y+=49}group+=l}
       line(group,54,y,33,ink,'normal');y+=60
     }
   }
   const file=document.createElement('a')
   file.download='白纸河照相馆_'+(one?name(list[0][0])+'_'+stamp(list[0][1]):guest[code(list)][1])+'_格鲁莫.png'
   file.href=paper.toDataURL('image/png');file.click()
 }
 function mount(start){
   if(leave)leave()
   let i=Math.max(0,scenes.findIndex(s=>s[0]===+start)),f=0,running=false,last=0,timer=0,pending=0,active=true,editing=false
   const root=document.getElementById('photo'),q=s=>root.querySelector(s),many=s=>Array.from(root.querySelectorAll(s))
   const a=LensAudio.make(),frame=q('#finder'),scrub=q('input'),snap=q('#shutter'),pause=q('#pausePh'),sound=q('#soundPh')
   const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches, seek=j=>shots.find(o=>o[0]===j)
   function run(v){running=v;last=performance.now();pause.textContent=v?'暂停':'播放';pause.setAttribute('aria-pressed',String(!v))}
   function show(n){
     f=n;project(i,f,frame)
     scrub.value=f;scrub.setAttribute('aria-valuetext',stamp(f)+' 秒');q('output').textContent=stamp(f)+' s'
   }
   function tick(now){
     if(!active)return
     if(!document.hidden&&running){
       const step=Math.floor((now-last)*.024)
       if(step>0){
         const prev=f
         last+=step*1000/24;show((f+step)%216)
         for(const [sec,k] of scenes[i][4])if(f>=prev?prev<sec*24&&f>=sec*24:f>=sec*24||prev<sec*24)a.play(k)
       }
     }
     timer=requestAnimationFrame(tick)
   }
   function showAlbum(){
     const list=q('.phStrip');list.replaceChildren()
     for(let n=0;n<3;n++){
       const v=shots[n],c=document.createElement(v?'button':'div')
       if(v){
         c.appendChild(view(v,300));c.insertAdjacentHTML('beforeend',`<b>0${n+1}　${name(v[0])}</b>`)
         c.title=label(v);c.onclick=()=>{open(v[0]);q('.phLeft').scrollIntoView({block:'nearest'})}
         if(v[0]===i)c.classList.add('focused')
       }else{c.innerHTML='<span>0'+(n+1)+'</span>'}
       list.appendChild(c)
     }
     q('#phCount').textContent=shots.length+' / 3'
     const lab=q('#lab'),hit=seek(i)
     lab.innerHTML=(hit?`<div class="phSaved"><em>${label(hit)}</em><button id="single">存这张相片</button></div>`:`<p>${shots.length?'点底片可以回看、保存或重拍。':'先挑一处。拖动时间条，能慢慢挑到想拍的那一格。'}</p>`)
     if(editing)q('.phSaved em').textContent='旧照保留到再次按下快门。'
     if(hit)q('#single').onclick=()=>{a.play('print');print([hit])}
     if(shots.length===3){
       const order=code(shots),[id,title,u,v]=guest[order],actor=who(id)
       book.set(order,shots.slice())
       lab.insertAdjacentHTML('beforeend',`<div id="secret"><div class="phPostmark" aria-hidden="true"></div><strong>相纸背面　 /　已读 ${book.size} 种，共 6 种</strong><h2>${title}</h2>
       <p>${u}</p><p>${v}</p><button id="stripSave">保存三联照和故事</button>
       ${solo()?`<details><summary>接着读${actor.name}的《${actor.title}》</summary>${actor.story.split('\n').map(para=>'<p>'+para+'</p>').join('')}</details>`:`<a href="#read/${id}">接着读${actor.name}的《${actor.title}》　→</a>`}</div>`)
       q('.phPostmark').appendChild(LensMarks.seal(id))
       q('#stripSave').onclick=()=>{a.play('print');print(shots)}
     }
     const archive=q('#phArchive')
     archive.hidden=!book.size
     if(book.size){
       const items=q('#phArchive>div')
       q('#phArchive summary').textContent=book.size===6?'六个故事都在这里了':'翻看旧底片，找找下一种顺序'
       items.replaceChildren()
       for(const key of ['012','021','102','120','201','210']){
         const roll=book.get(key),row=document.createElement(roll?'button':'span')
         row.innerHTML=`<small>${Array.from(key,s=>name(+s)).join(' → ')}</small><b>${roll?guest[key][1]:'还没冲洗'}</b>`
         if(roll)row.onclick=()=>{
           a.play('turn');shots=roll.slice();open(shots[2][0])
           q('#secret').scrollIntoView({block:'center'})
         }
         items.appendChild(row)
       }
     }
     q('#clearPh').disabled=!shots.length
     q('#undoPh').hidden=!history.length||shots.length>0
   }
   function state(){
     const hit=editing?null:seek(i)
     many('.phTabs button').forEach((b,n)=>{b.setAttribute('aria-pressed',String(n===i));b.querySelector('i').textContent=seek(n)?'✓':''})
     q('#phIndex').textContent='取景　0'+(i+1)+'　 /　'+name(i)
     q('#phTitle').textContent=scenes[i][1];q('#phHint').textContent=scenes[i][2]
     q('.phProof').hidden=!hit
     q('#retake').hidden=!hit&&!editing;q('#retake').textContent=editing?'取消':'重拍'
     frame.setAttribute('aria-label',name(i)+'，'+scenes[i][1])
     snap.className=hit?'phNext':'phShoot'
     const next=[1,2].map(n=>(i+n)%3).find(j=>!seek(j))
     snap.textContent=editing?'替换这一张':!hit?'按下快门':next!==undefined?'去拍'+name(next)+'　→':'翻到相纸背面　↓'
     snap.onclick=()=>{
       if(hit){
         if(next!==undefined){a.play('wind');open(next)}
         else q('#secret').scrollIntoView({block:'center'})
         return
       }
       run(false)
       if(editing)shots.splice(shots.findIndex(o=>o[0]===i),1,[i,f])
       else shots.push([i,f])
       editing=false;a.play('iris')
       state()
       if(shots.length===3){
         pending=setTimeout(()=>{if(!active||shots.length<3)return;a.play('print');q('#secret').scrollIntoView({block:'center',behavior:reduce?'instant':'smooth'})},380)
       }
     }
     showAlbum()
   }
   function open(j){
     clearTimeout(pending)
     editing=false
     i=j
     const hit=seek(j)
     run(!reduce&&!hit);show(hit?hit[1]:0);state()
     last=performance.now()
   }
   function free(){
     if(!seek(i)||editing)return
     editing=true;clearTimeout(pending);state()
   }
   many('.phTabs button').forEach((b,n)=>b.onclick=()=>{if(i!==n){a.play('turn');open(n)}})
   q('#retake').onclick=()=>{a.play('wind');if(editing){open(i);return}free();run(true)}
   pause.onclick=()=>{if(!running)free();run(!running)}
   scrub.oninput=()=>{const value=+scrub.value;run(false);free();show(value)}
   sound.onclick=()=>{const enabled=a.enable(!a.enabled);sound.textContent=enabled?'关声音':'开声音';sound.setAttribute('aria-pressed',String(enabled));if(enabled)a.play('turn')}
   q('#clearPh').onclick=()=>{history=shots.slice();shots=[];a.play('wind');open((history.at(-1)[0]+2)%3);q('.phLeft').scrollIntoView({block:'nearest'})}
   q('#undoPh').onclick=()=>{shots=history;history=[];open(shots[0][0])}
   function key(e){
     if(e.repeat||e.metaKey||e.altKey||e.ctrlKey||e.target.closest('button,input,select,summary,a'))return
     if(e.code==='Space'){e.preventDefault();snap.click()}
     else if(['1','2','3'].includes(e.key))open(+e.key-1)
   }
   const refocus=()=>{last=performance.now()}
   document.addEventListener('visibilitychange',refocus)
   document.addEventListener('keydown',key)
   leave=()=>{active=false;cancelAnimationFrame(timer);clearTimeout(pending);document.removeEventListener('keydown',key);document.removeEventListener('visibilitychange',refocus);a.close();paint=[];leave=null}
   open(i);timer=requestAnimationFrame(tick)
 }
 function unmount(){leave?.()}
 return {html,mount,unmount,album:{guest,view,label,name,scenes,who}}
})()

;
/* 失物坡晚班 · 翻得卷边的凭条和柜台，各用自己的笔触纸层。 */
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
 function slipIcon(c,i){
   if(i===0){
     fill(c,'M92 111Q90 119 92 170Q103 186 111 169L110 110Z','wood',[86,109,27,66],1.55,65,4.2)
     fill(c,ring(100,78,59,61,1.6),'ice',[38,16,122,126],-1.21,401,4.6,1.5)
     line(c,'M56 85Q50 56 77 39',6,'#ffe699')
     line(c,'M82 36L88 34',5,'#fff0b1')
     for(let j=0;j<6;j++)mark(c,113,97,113+14*cos(j*PI/3),97+14*sin(j*PI/3),paper,2.7)
   }else if(i===1){
     fill(c,'M57 27Q88 37 132 25L131 98Q181 94 182 132Q182 164 139 165L73 162Q38 160 48 117L63 86Z','blue',[44,23,143,147],-1.35,21,4.1)
     fill(c,'M53 19Q90 28 137 19L136 57Q92 66 54 57Z','blue',[51,17,88,45],-.3,1,4)
     line(c,'M58 30Q91 39 130 29M58 42Q84 51 130 42',5.7,paper)
     line(c,'M147 107Q119 126 138 160M50 115Q83 118 74 157',4,paper)
   }else if(i===2){
     line(c,'M25 155Q100 139 99 83C98 7 40 69 97 78Q136 84 164 29',11,ink)
     line(c,'M26 152Q96 133 95 82C92 16 49 72 88 76Q140 90 166 29',3.7,'#463137')
     line(c,'M161 39L180 19M167 38L184 32M160 35L171 12',3.1,ink)
   }else{
     line(c,'M98 10L98 33M88 12L108 12',7,'#713d22')
     fill(c,ring(100,98,72,74,.9),'gold',[25,19,153,156],.44,71,3.5)
     flat(c,ring(100,99,60,61,.65),paper,3)
     for(let j=0;j<12;j++)mark(c,100+cos(j*PI/6)*50,99+sin(j*PI/6)*50,100+cos(j*PI/6)*55,99+sin(j*PI/6)*55,ink,3.2)
     line(c,'M83 69L100 98L100 47',5.7)
     flat(c,ring(100,98,5,5),C.red[0])
   }
 }
 function face(c,id){
   c.save()
   if(id===23){
     const d='M72 176 L89 117 C31 103 50 16 108 21 C165 24 170 107 114 119 L103 177Z'
     fill(c,d,'orange',[42,18,125,158],-1.2,195,3)
     eye(c,93,72,13,.52,.18);eye(c,126,68,12.2,.55,.18);line(c,'M99 95L104 94L108 98',3)
   }else if(id===13){
     const d='M50 173L49 97Q53 79 62 67 Q57 36 67 15 Q69 49 79 58 Q92 51 110 54 L121 18 L129 60 Q151 68 151 112 L152 175Z'
     fill(c,d,'red',[46,12,110,164],-1.52,21,3)
     eye(c,80,93,17,-.51,-.37);eye(c,119,93,16.6,-.51,-.4)
     line(c,'M95 123L94 116M102 116L102 122',2.4)
   }else if(id===5){
     const d='M58 174L52 124L5 95L48 93L16 44L71 79L52 12L95 69L106 7L117 67L153 19L139 77L183 37L160 87L193 78L152 119L146 176Z'
     fill(c,d,'orange',[4,5,191,174],-1.4,711,3)
     eye(c,89,104,15,.57,.1);eye(c,123,98,14,.57,.04)
     line(c,'M107 117L108 127M102 137Q115 132 118 139',2.4)
   }else if(id===24){
     line(c,'M77 95L87 40M124 101L137 50',11,ink)
     eye(c,85,40,19,.97,.13);eye(c,145,51,19,-.91,.11)
     fill(c,'M21 174Q29 72 110 78Q177 81 180 175Z','coral',[24,75,157,100],-1.2,173,3.6)
     line(c,'M53 146L68 121L81 140L94 117L106 139L119 116L130 137L141 113L151 131',6,ink)
   }
   c.restore()
 }
 // A single cut path used from both sides of the paper.
 const cut=[
   [[0,0],[35,0],[90,49],[140,-19],[171,3],[230,0]],
   [[0,0],[36,-25],[77,36],[119,-29],[160,30],[196,-5],[230,0]],
   [[0,0],[31,0],[41,28],[69,-12],[97,24],[126,-9],[165,41],[196,-27],[230,0]],
   [[0,0],[20,0],[46,28],[70,-19],[93,26],[118,-20],[140,25],[168,-23],[190,20],[209,0],[230,0]]
 ]
 function seam(i,rev=false){
   return (rev?[...cut[i]].reverse():cut[i]).map(([x,y])=>'L'+x+' '+(180+y)).join('')
 }
 function stub(i,upper,variant=false){
   const d='M0 180'+seam(i)+(upper?'L228 9Q145 1 2 6Z':'L228 364Q106 368 2 362Z')
   return plate(246,379,c=>{
     c.translate(7,6)
     c.save();c.translate(3,4);flat(c,d,'#6d391f48');c.restore()
     fill(c,d,upper?'chalk':['#fee6ac','#f7c979','#fff6d1'],[0,upper?0:140,236,231],-.29,87+i,2.8,.62,'#764934')
     c.save();c.clip(path(d))
     const y=upper?23:344
     mark(c,16,y,212,y+1,C.red[0],2.8)
     for(let j=0;j<17;j++)mark(c,18+12*j,y+(upper?7:-7),21+12*j,y+(upper?7:-7),C.red[0],1.5)
     c.translate(upper?46:53,upper?24:218);c.scale(upper?.682:.611,upper?.682:.611)
     if(upper)slipIcon(c,i)
     else face(c,[23,13,5,24][i])
     c.restore()
   },1.7)
 }
 const makeKit=()=>{
   const items=[0,1,2,3].map(i=>plate(200,192,c=>slipIcon(c,i)))
   const upper=items.map((_,i)=>stub(i,true)),lower=items.map((_,i)=>stub(i,false))
   const faces=[23,13,5,24].map(i=>plate(200,186,c=>face(c,i)))
   return {items,upper,lower,faces}
 }
 return {eye,fill,flat,line,ink,paper,deep,night,light,C,plate,makeKit,cut}
})()

;
/* The counter at the foot of the hill. The clerk's stalks act independently.
   World coordinates 960 by 800. */
const LostDesk=(()=>{
 const {oil,black,mark,ring,rng}=LensBlink.brush
 const {eye,fill,flat,line,ink,paper,deep,night,light,C,plate}=LostArt
 const {sin,cos,PI,max,min,atan2,hypot}=Math
 const ease=(a,b,t)=>{const u=max(0,min(1,(t-a)/(b-a)));return u*u*(3-2*u)}
 const span=(t,a,b,c,d)=>ease(a,b,t)*(1-ease(c,d,t))
 const shapes=[[-1,-1],[-.72,-.14],[.54,.76],[1,.27],[-.3,.89]]
 function forest(c){
    const r=rng(7701)
    c.fillStyle=paper;c.fillRect(0,0,960,800)
    fill(c,'M40 6L940 -5L947 491L47 504Z',['#ffdfa2','#efac61','#fff3cd'],[34,0,912,500],-.62,8,0,.76)
    for(const [y,clr,s] of [[304,'sky',1],[330,'pine',2],[390,'teal',3]]){
      let d='M0 580L0 '+y
      for(let j=0;j<30;j++){
        const x=j*35,v=y+42*sin(j*.3+s)
        d+=' Q'+(x+11)+' '+(v-r()*68)+' '+(x+35)+' '+v
      }
      d+='L995 580Z'
      fill(c,d,clr,[0,200,970,349],-.83,73+s,0,.9)
    }
    for(const [x,t,h] of [[255,.41,38],[739,.25,33],[821,.32,60],[325,-.33,27]]){
      c.save();c.translate(x,361);c.rotate(t)
      const br=new Path2D('M-24 3L-5 -367L32 -392L13 8Z')
      fill(c,br,'pine',[-27,-385,59,391],-1.48,x,2.4)
      line(c,'M4 -244 L-115 -315 M17 -192Q33 -241 87 -285',12,'#165040')
      c.restore()
    }
    for(let j=0;j<43;j++){
      const x=r()*975,y=2+159*(x/483-1)**2+r()*47
      const rad=20+r()*61
      fill(c,ring(x,y,rad*1.3,rad,5),j%4?'teal':'pine',[x-rad*1.3,y-rad,rad*2.6,rad*2],-.52,j,0,1)
    }
    line(c,'M126 3Q426 120 814 15',5.3,ink)
    for(const [x,y,a] of [[230,35,.24],[346,52,.11],[667,46,-.13]]){
      c.save();c.translate(x,y);c.rotate(a)
      fill(c,'M-30 -4 L29 -2 L38 62 L-34 64Z','chalk',[-37,-5,77,72],.45,x,2.4)
      line(c,'M-19 26L19 22 M-19 40L7 38',3.1,'#a55c38')
      fill(c,'M-4 -11L2 -10L6 13L-2 12Z','wood',[-5,-11,12,25],-1.52,x,2)
      c.restore()
    }
 }
 function shelf(c){
    const r=rng(914)
    for(let s=0;s<2;s++){
      c.save()
      if(s){c.translate(960,0);c.scale(-1,1)}
      const h=s?214:25,w=s?177:211
      fill(c,'M-6 '+h+' L'+w+' '+(h-13)+'L'+(w+4)+' 611L-2 614Z','bark',[-8,h-17,w+20,630-h],-1.58,42+s,6)
      for(let j=0;j<5;j++){
        let y=h+24+j*116
        if(y>552)break
        c.save();c.translate(0,y);c.rotate(-.034)
        fill(c,'M-6 4L'+(w-17)+' 0L'+(w-13)+' 95L-8 104Z',j%3===0?'teal':'pine',[-3,-2,w,112],-.53,480+j,3.7)
        const x=w*.5
        fill(c,'M'+(x-46)+' 20l78 -3l2 44l-78 5Z','bark',[x-50,14,89,52],-.28,149+j,3.5)
        flat(c,'M'+(x-38)+' 28l63 -2l1 26l-62 4Z','#f4dca4')
        const g=new Path2D();g.moveTo(x-29,39);g.lineTo(x+8,38)
        line(c,g,3,night)
        for(let k=0;k<5;k++)mark(c,x+r()*30-27,45,x+12,43,'#aa8056',r()*1.66)
        fill(c,ring(x-5,81,11,7,.5),'gold',[x-18,70,25,21],-.52,40,3)
        c.restore()
      }
      c.restore()
    }
    fill(c,'M-5 2L32 -6L44 612L-5 616Z','wood',[-10,-10,61,630],-1.56,71,4)
    fill(c,'M935 -5L970 -2L971 605L927 605Z','bark',[926,-6,50,615],-1.62,32,4)
 }
 function counter(c){
    const r=rng(443)
    fill(c,'M-4 555Q332 543 595 551L965 544L964 801L-4 804Z','wood',[-8,538,980,275],-.07,977,6,1.18)
    for(let j=0;j<632;j++){
      const x=-38+r()*1025,y=563+184*r(),l=5+r()**2*115
      mark(c,x,y,x+l,y-3+r()*4,j%3?'#ffdf929a':'#91481b74',.7+2.2*r())
    }
    line(c,'M-1 627Q351 620 603 625L979 614M-8 726Q477 712 965 719',2.5,'#64381f')
    fill(c,'M-7 751Q574 743 971 747L970 805L-7 809Z','bark',[-11,742,995,70],-.09,5,4)
    for(let x of [58,903])flat(c,ring(x,772,9,8,1.2),'#705239',3)
 }
 function make(kit){
   const wood=plate(960,800,c=>{forest(c);shelf(c)})
   const counterFront=plate(960,800,c=>counter(c))
   const body=plate(610,444,c=>{
     const d='M5 441Q12 284 66 169Q102 78 216 27Q286 -2 355 13Q457 18 520 105Q598 209 603 449Z'
     fill(c,d,'coral',[5,2,600,440],-1.21,55,7,1.5)
     const r=rng(11);c.save();c.clip(new Path2D(d))
     for(let k=0;k<1650;k++){
        const x=r()*610,y=r()*456,a=1.57+(307-x)*.0016,b=4+r()**2*48
        mark(c,x,y,x+cos(a)*b,y+sin(a)*b,k%4===0?'#bf43308e':k%6===1?'#ffd79eaf':'#ff62415d',r()*3+1)
     }
     c.restore()
   })
   const dial=plate(220,220,c=>{
     line(c,'M110 -7L107 36',5)
     fill(c,ring(108,112,91,89,1.6),'bark',[12,18,188,192],-.9,38,5)
     fill(c,ring(107,111,78,77,1.2),'chalk',[27,31,164,162],-.31,6,3)
     for(let i=0;i<12;i++){
       const a=i*PI/6;mark(c,108+60*cos(a),112+60*sin(a),109+70*cos(a),111+70*sin(a),ink,4.4)
     }
   })
   const shutter=plate(960,800,c=>{
     for(let i=0;i<8;i++){
       const y=i*100
       c.save();c.translate(-5,y)
       fill(c,'M3 -1L968 -4L974 99Q443 96 0 106Z',i%2?'teal':'pine',[0,-5,970,115],.04,233-i,3.7)
       line(c,'M4 16Q417 4 978 8',3,'#6e9a78')
       for(let x of [81,888])flat(c,ring(x,48,9,10,.7),'#26493b',2)
       c.restore()
     }
     fill(c,'M328 706L632 700L638 794L330 798Z','bark',[322,698,319,97],-.08,3,4)
     flat(c,'M356 737L605 735L606 763L356 766Z',deep,3)
   })
   const shadow=plate(205,90,c=>{
     const r=rng(33)
     for(let j=0;j<222;j++){
       const x=r()*166,y=34+(r()-.5)*46*(1-Math.abs(x-83)/84)
       mark(c,x,y,x+8+r()*32,y-r()*6,j%2?'#412f549c':'#77383094',r()*4+1)
     }
   })
   const path=d=>new Path2D(d)
   function stem(c,x,y,u,v,xx,yy,closed,phase){
     const d=new Path2D()
     d.moveTo(x,y);d.quadraticCurveTo((x+u)/2-4,(y+v)/2,u,v)
     line(c,d,20,ink);line(c,d,10,'#fa8b76')
     for(let k=1;k<13;k++){
       let p=k/13,r=sin(p*25+phase)
       mark(c,x+(u-x)*p+r,y+(v-y)*p,x+(u-x)*p+r+1,y+(v-y)*p-5,'#ffe0a9',1.8)
     }
     const a=xx-u,b=yy-v,m=Math.max(121,hypot(a,b))
     eye(c,u,v,53,a/m,b/m,closed)
   }
   function clerk(c,t,x,y,pose,drop,look,phase){
      c.save();c.translate(x,y)
      const vx=(look[0]-x),vy=look[1]-y
      const sizes=[-105,103]
      for(let j=0;j<2;j++){
        const sx=sizes[j]*.91,sy=47,tr=look[0]<447?-.45:1
        const X=sx+32+(.05*vx)+tr*(j?3:8),Y=-105+j*39+drop[j]
        stem(c,sx,sy,X,Y,vx,vy,pose[j],phase)
      }
      body(c,-305,0)
      const r=rng(713+phase)
      for(let i=0;i<286;i++){
        const a=r()*300-143,b=r()*244+36
        mark(c,a,b,a-3,b+r()*12,'#ffdfad94',.5+r()*1.3)
      }
      line(c,'M-169 226L-132 157L-104 215L-65 141L-32 196L5 136L38 190L73 129L109 183L147 124L176 169',13,ink)
      c.restore()
   }
   function draw(c,t,o={}){
     c.save();c.lineJoin=c.lineCap='round'
     const {items=[true,true,true],pick=-1,focus,phase='desk',stage=0,squeeze=0}=o
     const start=phase==='open',end=phase==='close',C=end?t:0
     const f=Math.floor(7*t)%4
     wood(c)
     if(stage||end){
       flat(c,'M0 0H960V600H0Z','rgba(20,27,73,'+(end?.285+.225*ease(.82,1.32,C):stage*.095)+')')
       for(let i=0;i<stage*3;i++){
          let x=238+((143*i)%490),y=16+(i*37)%102
          flat(c,ring(x,y,i%4===2?5:3,3,.2),paper)
       }
     }
     dial(c,707,-8)
     const angle=(stage-3)*.21
     c.save();c.translate(815,104);c.rotate(angle)
     line(c,'M0 0L0 -56',5.7);c.restore()
     line(c,'M815 104L795 70',8);flat(c,ring(815,104,7,7),ink)
     const dropIn=start?1-ease(.51,1.82,t):0,down=ease(3.41,4.57,C)
     const stay=1-(end?ease(4.05,4.54,C):0)
     const slide=end?52*ease(2.22,3.4,C):0
     const y=238+dropIn*508+down*508+13*squeeze
     const lid=(dt,k)=>span(dt,1.77+k,1.88+k,1.96+k,2.06+k)
     const a=t%7.8
     const gaze=focus||(end?(C<1.3?[815,104]:C<2.43?[106,427]:[258,457]):pick>=0?[[180,616],[469,634],[763,626],[815,104]][pick]:a<2.5?[165,641]:a<4.62?[781,608]:a<6.45?[512,636]:[803,97])
     const squint=end?[span(C,.17,.55,.84,1.03),span(C,.42,.63,.88,1.19)]:[lid(a,.0),lid(a,.086)]
     const drops=[13*squeeze+42*squint[0],11*squeeze+31*squint[1]]
     if(stay||down<.93)clerk(c,t,465+slide,y,squint,drops,gaze,f)
     // The visitor was hidden by the wood front, not shrunk into a dot.
     if(end){
       const enter=ease(1.25,2.32,C)*(1-ease(3.34,4.5,C))
       if(enter>.001){
         const x=94+48*enter,Y=669-260*enter
         c.save();c.translate(x,Y);c.rotate(-.06+.18*ease(2,2.64,C))
         line(c,'M-6 61L-30 198',35,'#f68416')
         line(c,'M-3 66L-27 200',19,'#ffa224')
         fill(c,ring(0,0,80,83,1.4),'orange',[-86,-86,177,181],-1.14,34,4)
         for(const e of [-21,26])eye(c,e+10,-17,20,.82,-.48,0)
         line(c,'M6 17L12 16L16 20',3.5,ink);c.restore()
       }
     }
     counterFront(c)
     for(let j=0;j<3;j++){
       if(!items[j])continue
       const X=[174,480,774][j],Y=[648,657,649][j],a=[-.82,.18,.13][j]
       c.save();c.translate(X,Y)
       if(j===2)shadow(c,-86,19,109,25);else shadow(c,-107,13,215,85)
       c.rotate(a)
       kit.items[j](c,-96,-117,194,186);c.restore()
       if(pick===j){
         c.save();c.translate(X,Y)
         line(c,'M-91 -21L-88 -1M-92 -27L-126 -29 M88 6L110 18M80 -18L120 -24',5,'#af341d')
         line(c,'M-85 67Q-26 60 65 67M-62 75L35 71',4,'#a32d20');c.restore()
       }
     }
     if(start||end){
       const s=start?1-ease(0,1.06,t):ease(4.45,5.58,t)
       if(s>.002)shutter(c,0,-800*(1-s))
     }
     c.restore()
   }
   return {draw}
 }
 return {make}
})()

;
/* On the walk down the hill, the cloud moves. What was hanging above the hill? */
const LostWalk=(()=>{
 const {rng,mark,black,ring}=LensBlink.brush
 const {eye,fill,flat,line,ink,paper,night,deep,C,plate}=LostArt
 const {PI,cos,sin,max,min}=Math
 const E=(a,b,t)=>{let v=min(1,max(0,(t-a)/(b-a)));return v*v*(3-2*v)}
 function drawPine(c,x,y,h,seed,shade){
   const r=rng(seed)
   c.save();c.translate(x,y);c.rotate(-.12+r()*.22)
   const p=new Path2D();p.moveTo(-4,-h+7);p.lineTo(5,-10)
   line(c,p,4+h*.016,shade)
   for(let k=0;k<65;k++){
     const u=r()*.89,dx=h*(.02+u*.24)*(.61+r()*.53),b=h*(u-1)
     mark(c,0,b,(k%2===0?1:-1)*dx,b+h*r()*.16,shade,3.1+r()*h*.059)
   }
   c.restore()
 }
 function make(){
   const r=rng(3311)
   const field=plate(960,800,c=>{
      c.fillStyle='#fff0bb';c.fillRect(0,0,960,800)
      fill(c,'M-1 -1H965V790H-1Z',['#173d70','#152d59','#245486'],[-10,-10,975,773],-.67,889,0,.59)
      for(let j=0;j<250;j++){
        let x=r()*960,y=r()*416,h=1+r()**4*9
        mark(c,x,y,x+h*.46,y-h,'#ffdb9a',r()*2+.6)
      }
      for(let [x,y] of [[205,74],[487,178],[397,224],[595,46],[60,184],[394,98],[857,70]]){
         mark(c,x-10,y,x+12,y-1,'#ffdf93',3.5);mark(c,x,y-11,x-2,y+13,paper,4.5)
      }
      // The stick is painted before the cloud, never stamped on afterwards.
      fill(c,'M696 224L735 220L729 359Q711 377 699 358Z','wood',[690,203,50,166],-1.59,71,4)
      fill(c,ring(715,181,108,105,1.44),'ice',[605,69,223,234],-1.21,401,3.8,1.32)
      line(c,'M631 182Q634 132 678 109',10,'#fff6cd')
      line(c,'M689 103L699 100',9,paper)
      for(let j=0;j<6;j++)mark(c,736,217,736+22*cos(j*PI/3),217+22*sin(j*PI/3),paper,4.2)
      fill(c,'M-6 321Q113 231 318 384Q507 494 950 318L973 802H-7Z',['#2d706f','#1c515f','#4d9084'],[-8,235,983,575],-.79,501,0,.5)
      for(let j=0;j<38;j++){
        let x=r()*992;drawPine(c,x,458+sin(x/205)*37,72+86*r(),j+17,'#153950')
      }
      fill(c,'M-6 407Q218 352 467 485Q782 545 967 433L961 811H-6Z',['#183644','#0b2f46','#22535b'],[-6,346,982,468],-.83,939,0,.68)
      for(let [x,y,w,h] of [[710,449,104,124],[573,466,94,96],[824,416,64,106],[25,437,119,153],[162,465,108,138]]){
        c.save();c.translate(x,y)
        fill(c,'M0 0L'+w+' -6L'+w+' '+h+'H-1Z','teal',[-1,-6,w+6,h+7],1.48,x,2.8)
        const roof=new Path2D()
        roof.moveTo(-18,3);roof.lineTo(w*.58,-w*.52);roof.lineTo(w+14,2);roof.closePath()
        fill(c,roof,'navy',[-20,-w*.56,w+40,w*.62],-.37,y,4)
        for(let k of [.22,.61]){
           const xx=w*k
           fill(c,ring(xx+6,27,9,15,.6),r()>.72?'chalk':'gold',[xx-3,11,19,34],-.41,x,2)
        }
        c.restore()
      }
      fill(c,'M-4 605Q268 444 598 593Q754 650 964 532V825H-4Z','pine',[-5,469,975,364],-.38,507,0,.81)
      fill(c,'M-3 620Q340 499 631 634Q833 701 983 573L981 731Q666 794 -22 754Z','wood',[-6,485,995,289],-.14,545,4)
   })
   const cloud=plate(380,170,c=>{
      fill(c,'M20 138Q5 128 35 117C41 91 48 80 82 82Q88 49 143 61Q176 12 216 66Q271 38 284 91Q320 79 345 109Q375 124 359 135Q167 153 20 138Z',
       ['#245888','#1a3c73','#3978a7'],[12,19,363,136],-.56,55,4,.87,'#193151')
      line(c,'M39 140Q179 149 346 136',3,'#ffe198')
   })
   const ridge=plate(960,800,c=>{
     fill(c,'M-12 678Q330 554 590 667T975 588V820H-12Z','teal',[-13,581,994,240],-.76,11,0)
     for(let j=0;j<400;j++){
       let x=r()*970,y=727+104*r()
       mark(c,x,y,x+19*r(),y-39*r(),r()>.35?'#1c343c':'#49644b',2+r()*8)
     }
     for(let [x,y,h,j] of [[-3,791,562,73],[64,779,404,122],[124,783,213,122],[939,778,559,77],[841,816,241,82],[796,857,177,1]]){
       drawPine(c,x,y,h,j,'#10273b')
     }
   })
   const clerk=plate(350,367,c=>{
      fill(c,'M8 365L8 286Q20 37 157 19Q311 -12 342 289L347 365Z','coral',[0,7,352,363],-1.12,78,4.1)
      line(c,'M91 136L112 99L131 128L151 94L169 123L187 89L206 116L222 87L243 114L257 80L271 106',8)
   })
   const companion=plate(172,385,c=>{
      fill(c,'M47 382L70 129Q15 112 21 64Q29 14 79 10Q155 6 152 79Q146 128 99 136L82 383Z','orange',[20,6,143,383],-1.45,68,3)
      line(c,'M74 100L79 98L86 100',3.1)
   })
   return (c,t)=>{
     c.save();c.lineJoin=c.lineCap='round'
     field(c)
     const release=E(1.38,3.62,t)
     cloud(c,514+410*release,198-7*release,395,236)
     const d=E(-.2,2.48,t),look=E(1.48,1.79,t),surprise=E(2.58,2.8,t)
     let X=728-197*d,Y=433-33*d-6*sin(d*PI*5)
     for(let j of [0,1]){
       const shift=E(1.52+j*.21,1.77+j*.21,t)
       const x=X+(j?85:-28)+20*shift,y=Y-(j?30:56)-24*surprise
       mark(c,X+(j?55:-42),Y+43,x,y,ink,11)
       mark(c,X+(j?55:-42),Y+43,x,y,'#fa7662',6)
       eye(c,x,y,30,-.72+(j?1.10:1.39)*shift,.43-1.25*shift)
     }
     clerk(c,X-175,Y)
     c.save();c.translate(X-236-17*d,Y+116+5*sin(d*PI*8))
     c.rotate(-.11-.097*sin(d*PI*4)+look*.17);companion(c,-82,-73)
     for(const j of [-13,19])eye(c,j,-7,15,-.81+1.53*look,.05-.83*look)
     c.restore()
     ridge(c)
     const q=rng(333+Math.floor(t*7)%4)
     for(let i=0;i<92;i++){
       const xx=45+q()*841,yy=30+156*q()
       mark(c,xx,yy,xx+2,yy-2,'#c4daa873',.55+q()*.86)
     }
     c.restore()
   }
 }
 return {make}
})()

;
/* 失物坡晚班 · 认领
   画像、来冒领的和正主，按同一高度排开。藏起脸就能蒙混过关。
   欧泊的细身始终连着窗台背后。真棒冰以木柄端为支点，最后主动靠过来。
   黄昏的靛青树林 / 熟绿柜子 / 蜜色木台。造型据群像左下两位。 */
const LostIce=(()=>{
  const {oil,mark,black,ring,rng}=LensBlink.brush
  const ink='#261e1c',cream='#fff0cd',paper='#ffedc8',peel='#f98011',pink='#fc7964'
  const {sin,cos,max,min,hypot}=Math
  const path=s=>new Path2D(s)
  function paint(c,p,col){c.fillStyle=col;c.fill(p)}
  function chip(c,p,base,lo,hi,x,y,w,h,a,seed,edge=4,col=ink,density=1.1){
    oil(c,p,base,lo,hi,x,y,w,h,a,seed,density)
    if(edge)black(c,p,edge,col)
  }
  function layer(w,h,draw){
    const e=document.createElement('canvas');e.width=w*1.5;e.height=h*1.5
    const c=e.getContext('2d');c.scale(1.5,1.5);c.lineCap=c.lineJoin='round';draw(c)
    return (d,x=0,y=0)=>d.drawImage(e,x,y,w,h)
  }
  function ease(t,a,b){let q=min(1,max(0,(t-a)/(b-a)));return q*q*(3-2*q)}
  function span(t,a,b,c,d){return ease(t,a,b)*(1-ease(t,c,d))}
  function pos(t,k){
    let j=1
    while(j<k.length-1&&t>k[j][0])j++
    let a=k[j-1],b=k[j],s=ease(t,a[0],b[0])
    return b.slice(1).map((v,i)=>a[i+1]+(v-a[i+1])*s)
  }
  function hatch(c,x,y,X,Y,col,w,seed){
    const r=rng(seed)
    for(let i=0;i<12;i++){
      const h=w*(r()-.5),j=(r()-.5)*4
      mark(c,x+j,y+h,X+3*r(),Y+h+j,col,.85+2.3*r())
    }
  }
  function scuff(c,seed,lo,hi,reps,tint){
    const r=rng(seed)
    for(let i=0;i<reps;i++){
      let u=lo+r()*(hi-lo),v=2*r()-1
      let x=(104+v*4)*cos(u),y=(104+4*v)*sin(u),l=5+18*r()
      mark(c,x,y,x-l*sin(u)+3*r(),y+l*cos(u)-3*r(),r()<.61?tint:'#2f201ba6',.7+r()*2)
      if(i%4===1)mark(c,x-5,y+2,x-3,y-2-r()*11,'#ffebbc9e',.4+r()*1.1)
    }
  }
  function pulls(c,x,y,s){
    c.save();c.translate(x,y);c.scale(s,s)
    const f=path('M-52 10 Q-48 -20 2 -21 Q42 -22 50 10 Q-5 5 -52 10Z')
    paint(c,ring(0,11,48,10),'#103e39')
    chip(c,f,'#d19a46','#9c5731','#ffd372',-52,-23,105,34,-.3,797,3.2,'#392820')
    hatch(c,-34,-7,12,-14,'#ffdb89a1',3,4732)
    for(const u of [-43,42])paint(c,ring(u,2,2,2),ink)
    c.restore()
  }
  function woods(c){
    const r=rng(2291)
    c.fillStyle=paper;c.fillRect(0,0,960,800)
    for(let j=0;j<19000;j++){
      let x=960*r(),y=690*r()
      mark(c,x,y,x+2*r(),y+.5*r(),r()<.55?'#dc865138':'#fff7ddba',.5+1.3*r())
    }
    for(let i=0;i<540;i++){
      let x=335+675*r(),y=57+295*r()
      mark(c,x,y,x+15+36*r(),y-4-14*r(),i%2?'#f6ad6845':'#ffc36a7e',1+r()*5)
    }
    // The tree line is combed up from the hill, leaving the sky between strokes.
    for(let i=0;i<43;i++){
      let x=245+i*19,y=212+r()*77+76*sin((x-335)/193)
      for(let k=0;k<26;k++){
        let X=x+r()*38
        mark(c,X-39,492,X,y+32*r(),k%5?'#554d79':'#867095',2+r()*9)
      }
    }
    const ridge=path('M258 305 Q306 231 345 290 Q385 291 393 345 Q444 303 493 376 Q542 336 578 357 Q634 315 675 356 Q732 263 786 309 Q820 209 870 265 Q942 166 1004 233 L1006 612 H256Z')
    chip(c,ridge,'#273d70','#19294e','#40568e',260,182,708,416,-1.26,111,0,ink,.77)
    for(let i=0;i<360;i++){
      let x=284+747*r(),y=217+153*sin((x-238)/210)+r()*80
      mark(c,x-39,y+154,x,y,i%3?'#263d70':'#374c81',2+6*r())
      mark(c,x-21,y+78,x-9,y+34,'#ffe1ae60',1.5*r())
    }
    for(const [x,y,q] of [[365,194,22],[651,302,-28],[886,199,29],[944,180,23]]){
      for(let j=0;j<16;j++){
        const d=(r()-.5)*17
        mark(c,x+d-q,562,x+d,y+r()*28,j%4?'#1a2c51':'#2c3c69',2+r()*6)
      }
      for(let i=0;i<12;i++){
        let Y=y+53+16*i+6*r(),X=x-q*(Y-y)/(562-y)
        let l=(i%2?1:-1)*(16+i*2+14*r())
        for(let j=0;j<5;j++){
          mark(c,X,Y+3*r(),X+l+6*r(),Y-23-22*r(),j%3?'#192b53':'#2b3e69',1+4*r())
        }
      }
      for(let j=0;j<23;j++){
        let Y=y+26+r()*183,X=x-q*(Y-y)/(562-y)+11*r()-7
        mark(c,X,Y,X+2,Y-3-23*r(),j%4?'#43578799':'#f3be8868',.7+r()*2)
      }
    }
    const rail=path('M-10 -22 H980 L975 44 L690 48 L-16 55Z')
    chip(c,rail,'#1a614e','#144937','#448569',0,0,976,58,-.014,6272,5)
    hatch(c,231,42,804,35,'#19393485',4,428)
    chip(c,path('M-8 -5 L333 -8 L342 603 L-8 612Z'),'#247154','#125045','#4d8d57',-8,-5,355,607,-1.38,4523,5)
    chip(c,path('M-12 24 L302 21 306 137 -9 142Z'),'#196650','#114337','#43875d',0,21,316,126,-.15,2162,3)
    pulls(c,144,79,.9)
    hatch(c,315,3,320,543,'#e7c47c60',2,5242)
    hatch(c,326,102,332,462,'#103d32a1',4,5442)
    // The pin and folded corner distinguish the drawing from its two visitors.
    c.save();c.translate(179,346);c.rotate(-.032)
    const poster=path('M-145 -183 L-41 -181 138 -185 142 -4 137 157 106 198 -27 194 -145 200 -140 85Z')
    c.save();c.translate(6,7);paint(c,poster,'#123b38');c.restore()
    chip(c,poster,'#fff3d1','#edc288','#fffbdc',-146,-187,289,391,-1,846,3.4,ink,.42)
    chip(c,path('M137 157 L107 197 103 156Z'),'#f1c988','#e5a05d','#ffe1a0',99,153,44,49,-.65,385,2.5)
    paint(c,ring(-1,-152,12,13),'#9b633d')
    chip(c,ring(-3,-157,12,12),'#ce4132','#9a3133','#fc8261',-18,-170,27,27,1,771,2.5)
    c.save();c.scale(.965,.965);ice(c,true);c.restore()
    c.restore()
  }
  function desk(c){
    const r=rng(582)
    c.translate(0,-530)
    chip(c,path('M-5 619 H969 V822 H-4Z'),'#165542','#0d4237','#337863',0,619,969,198,-.2,991,0)
    for(let i=0;i<3;i++){
      c.save();c.translate(i*345,0)
      chip(c,path('M-42 671 L280 664 283 811 H-42Z'),'#267657','#1a5247','#51915a',-43,661,334,159,-.18,173+i,4,'#1c342b')
      pulls(c,124,737,1.18)
      c.restore()
    }
    chip(c,path('M-18 589 L985 584 972 644 -14 657Z'),'#aa6337','#8e4633','#ed954b',0,584,970,77,-.012,5602,4.8)
    chip(c,path('M-6 556 Q442 551 978 557 L977 595 777 596 495 602 0 604Z'),'#edaa4c','#bb6c32','#ffcf6e',0,551,964,60,-.04,987,4)
    for(let j=0;j<225;j++){
      const x=960*r(),y=561+70*r()
      mark(c,x,y,x+6+54*r(),y-1-2*r(),j%2?'#fff3be83':'#8e412f87',r()*1.6+1)
    }
    hatch(c,118,601,485,598,'#ffdd918a',6,565)
    hatch(c,644,603,950,599,'#753f2b9e',6,21)
    for(let x of [66,920]){
      paint(c,ring(x,624,6,6),'#523020')
      mark(c,x-4,623,x+4,621,'#eea967',1.8)
    }
  }
  function frost(c,x,y,s,col){
    c.save();c.translate(x,y);c.rotate(.27)
    for(let i=0;i<6;i++){
      let l=s*(.94+.06*sin(i*7))
      mark(c,0,0,1,l,col,s*.115)
      mark(c,0,s*.54,s*.26,s*.72,col,s*.102)
      mark(c,0,s*.54,-s*.21,s*.76,col,s*.092)
      c.rotate(Math.PI/3)
    }
    c.restore()
  }
  function ice(c,print=false){
    c.save()
    if(print){c.translate(0,99);c.scale(1,.62);c.translate(0,-99)}
    const stick=path('M-23 79 L-22 206 Q-21 225 0 226 Q21 226 22 207 L21 76Z')
    chip(c,stick,'#f2b25e','#aa5731','#ffe795',-23,67,47,176,1.59,417,4)
    hatch(c,-9,111,-10,202,'#98583485',3,508)
    mark(c,8,157,7,195,'#ffe197',4)
    black(c,path('M10 114 Q4 124 6 143 M-3 171 L-2 200'),1.7,'#ad6737')
    c.restore()
    const cake=path('M-103 -18 Q-97 -58 -70 -80 C-46 -106 -9 -109 19 -106 Q68 -97 91 -58 Q113 -20 102 22 Q97 56 66 81 Q62 85 62 102 Q61 120 50 119 Q38 118 39 100 Q38 93 31 98 Q-3 111 -37 99 Q-70 88 -87 61 Q-113 21 -103 -18Z')
    chip(c,cake,print?'#f38417':'#ff8010','#d5460e','#ffb415',-113,-114,224,241,-.88,print?39:921,5)
    scuff(c,737,1.94,6.56,71,'#f37c0faf')
    // Citrusy water ice, scraped pale along the top. No glassy highlight.
    c.save();c.clip(cake)
    for(let i=0;i<25;i++){
      const x=-87+i*4,y=-87+.008*x*x
      mark(c,x,y,x+28,y-28,'#ffe69b',2+4*sin(i)**2)
      mark(c,x+13,y-11,x+35,y-34,'#fff0ce',3)
    }
    hatch(c,-80,-24,-44,-64,'#fff2c5',7,5452)
    hatch(c,-73,-13,-59,-30,'#ffde84',4,454)
    hatch(c,62,39,89,-4,'#da4614cc',4,231)
    c.restore()
    frost(c,6,53,27,'#ffeab2')
    if(print){
      c.save();c.translate(-6,0)
      chip(c,path('M55 128 Q77 158 55 158 Q36 156 55 128Z'),'#ea6711','#bd5213','#ffab23',43,122,23,37,1,79,2.8)
      c.restore()
    }
  }
  // Only these short pastel strokes boil, locked to coordinates on the object.
  function grit(c,x,y,w,h,phase,seed,n,light,dark){
    const r=rng(seed)
    for(let i=0;i<n;i++){
      let q=phase+i*3.4,a=x+r()*w+1.8*sin(q),b=y+r()*h+1.75*cos(q)
      mark(c,a,b,a+1+6*r(),b-3-8*r(),r()>.35?light:dark,.7+r()*1.9)
    }
  }
  function eye(c,x,y,a,b,dx,dy,close=0){
    c.save();c.translate(x,y)
    if(close>.87){
      const p=new Path2D();p.moveTo(-a*.8,0);p.quadraticCurveTo(-3,b*.38,a*.81,-2);black(c,p,3.5)
    }else{
      const p=ring(0,0,a,b*(1-close),.87)
      paint(c,p,cream);black(c,p,3.5)
      c.clip(p)
      const g=max(1,hypot(dx,dy))
      paint(c,ring(a*.665*dx/g,b*.63*dy/g*(1-close),a*.335,b*.39,.72),ink)
    }
    c.restore()
  }
  function clerkBody(c){
    const p=path('M-13 355 Q25 121 106 51 Q175 -7 247 24 Q331 61 383 235 L417 366Z')
    chip(c,p,pink,'#d94736','#ffa479',-15,9,440,346,-1.11,555,5)
    black(c,path('M87 151 L103 103 119 132 139 92 154 126 170 90 185 118 202 86 218 115 236 85 249 116'),8)
    hatch(c,42,228,70,158,'#fff0bd7e',4,644)
  }
  function stalk(c,x,y,X,Y,gx,gy,b){
    const m=(X+x)*.5+13,n=(Y+y)*.5+9
    const p=new Path2D();p.moveTo(x-9,y+4);p.quadraticCurveTo(m-11,n,X-11,Y)
    p.lineTo(X+10,Y);p.quadraticCurveTo(m+9,n,x+9,y+3)
    paint(c,p,pink);black(c,p,3.8)
    const k=new Path2D();k.moveTo(x-2,y+7);k.quadraticCurveTo(m-3,n,X-4,Y)
    black(c,k,2.3,'#ffbf8f')
    mark(c,x-7,y+5,x+8,y+5,pink,6)
    eye(c,X,Y,36,37,gx,gy,b)
  }
  function clerk(c,t,body,phase){
    if(t>=7.21)return
    // Keep the clerk and both visitors in shot together until the stick lands.
    // The clerk crouches to clear the trajectory, then ducks behind the ledge.
    const [x,y]=pos(t,[[0,612,381],[1.05,612,381],[1.44,600,364],[2.35,600,364],[3.01,616,395],[3.91,616,395],[4.37,582,382],[4.92,582,382],[5.36,610,355],[5.55,610,355],[5.96,533,420],[6.18,495,454],[6.44,466,523],[6.61,466,523],[6.77,466,526],[7.21,466,761]])
    const [dx,dy]=pos(t,[[0,-1,.07],[.88,-1,.07],[1.1,-.68,.74],[1.95,-.68,.74],[2.51,-.91,.38],[2.84,-1,.06],[3.68,-1,.06],[4.31,-.93,.29],[4.94,-.93,.29],[5.16,.95,.1],[6.12,.95,-.08]])
    const lean=span(t,3.67,4.41,4.93,5.32),start=span(t,1,1.51,2.19,2.81)
    c.save();c.translate(x,y)
    body(c)
    grit(c,98,162,177,64,phase,846,60,'#ffedbca4','#da301588')
    const [lx,ly,rx,ry]=pos(t,[[5.55,167,-94,286,-68],[5.96,138,-87,243,-60],[6.18,138,-68,223,-47],[6.44,130,-65,209,-28],[6.61,130,-65,209,-28],[6.77,142,-90,222,-47]])
    const [stickX,stickY,angle]=landing(max(t,5.85)),follow=ease(t,5.55,5.9)
    function glance(u,v){
      const a=stickX+226*sin(angle)-x-u,b=stickY-226*cos(angle)-y-v,d=max(1,hypot(a,b))
      return [dx+(a/d-dx)*follow,dy+(b/d-dy)*follow]
    }
    stalk(c,157,27,lx-84*lean-18*start,ly+59*lean+18*start,...glance(lx,ly),span(t,.39,.49,.53,.63)+span(t,4.61,4.68,4.77,4.89))
    stalk(c,234,31,rx-47*lean-14*start,ry+7*lean+17*start,...glance(rx,ry),span(t,.42,.52,.57,.67)+span(t,4.63,4.7,4.8,4.92))
    c.restore()
  }
  const outline=()=>path('M-105 -5 Q-101 -47 -79 -72 Q-51 -105 -10 -107 Q33 -113 69 -88 Q104 -62 106 -17 Q110 14 96 45 Q78 83 38 98 Q-5 116 -48 94 Q-86 80 -98 48 Q-110 27 -105 -5Z')
  function orangeHead(c){
    c.translate(122,122)
    const p=outline()
    chip(c,p,peel,'#db4d09','#ffab13',-112,-121,229,233,-1.1,201,5.4)
    scuff(c,537,2.01,7.46,79,'#fa751294')
    c.save();c.clip(p)
    hatch(c,-76,-28,-45,-72,'#ffcf688f',4,7273)
    hatch(c,-77,57,-57,16,'#e54b0bc2',3,550)
    c.restore()
  }
  const orangeKeys=[
    [0,466,689,-.32],[.33,466,689,-.32],[1.08,456,518,-.25],[1.21,460,526,-.22],
    [1.71,460,526,-.22],[1.94,457,555,-.17],[2.57,473,316,.08],[2.83,483,342,.055],
    [3.1,483,342,.055],[3.6,486,346,-.03],[4.93,486,346,-.03],
    [5.39,482,347,-.05],[6.01,482,347,-.05],[6.57,459,374,-.2],[6.79,464,365,-.16],
    [7.6,464,365,-.16],[7.98,471,393,.14],[8.94,470,543,.2],[9.42,470,543,.2],
    [9.7,475,519,.09],[9.96,475,519,.09],[10.53,504,351,.06],[10.68,498,359,.03],[10.97,505,358,.03]
  ]
  function orange(c,t,head,phase){
    const [x,y,a]=pos(t,orangeKeys)
    const [gx,gy]=pos(t,[[0,-.83,-.52],[1.23,-.83,-.52],[1.43,.79,-.51],[1.92,.79,-.51],[2.3,-.98,.01],[2.61,-.98,.01],[2.76,-.26,.91],[2.94,-.26,.91],[3.12,.96,-.15],[6.66,.96,-.15],[7.11,.84,.52],[7.51,.84,.52],[7.76,.04,.93],[9.43,.04,.93],[9.61,.49,-.91],[10.02,.49,-.91],[10.51,.98,-.12],[12,.98,-.12]])
    // Hide one eye, check the clerk, show both again when the real ice arrives.
    const [turn]=pos(t,[[0,-.17],[1.23,-.17],[1.59,.14],[2.02,.14],[2.42,-.21],[2.86,-.21],[3.08,.07],[3.58,1.47],[4.14,1.47],[4.35,.955],[4.57,.955],[4.78,1.47],[5.49,1.47],[5.83,.91],[6.18,.91],[6.47,.11],[7.43,.11],[8.09,-.13],[9.37,-.13],[9.69,.13],[12,.13]])
    c.save();c.translate(x,y);c.rotate(a)
    const len=333
    const dx=pos(t,[[0,-35],[2.32,-46],[3.45,0],[5.97,0],[6.6,8],[8.7,-29],[10.51,-7]])[0]
    const k=new Path2D()
    k.moveTo(-25,87);k.quadraticCurveTo(-24+dx*.57,171,-31+dx,len)
    k.lineTo(31+dx,len);k.quadraticCurveTo(22+dx*.54,177,23,87);k.closePath()
    paint(c,k,peel);black(c,k,4.9)
    c.save();c.clip(k)
    let r=rng(267)
    for(let i=0;i<381;i++){
      let u=-32+64*r(),v=90+160*r(),l=2+37*r()**2
      mark(c,u+dx*(v-90)/240,v,u+dx*(v+l-90)/240,v+l,r()<.3?'#ffedb9bf':r()<.55?'#e9540b9f':'#ffbc248d',.7+r()*2)
    }
    c.restore()
    head(c,-122,-122)
    const patch=path('M-28 91 L23 91 21 109 18 118 0 108 -20 115Z')
    paint(c,patch,peel)
    hatch(c,9,83,6,120,'#f79412df',6,9123)
    hatch(c,-11,90,-18,124,'#ffb83bba',5,1873)
    grit(c,-19,92,35,34,phase,391,18,'#ffdf92bb','#e4580c93')
    c.save();c.clip(outline())
    grit(c,-98,-78,186,159,phase,221,154,'#ffefb58e','#d54a1191')
    const blink=span(t,1.69,1.77,1.8,1.9)+span(t,7.37,7.47,7.55,7.69)+span(t,10.43,10.52,10.66,10.79)
    const faceX=92*turn
    for(let i=0;i<2;i++){
      const h=faceX+(i?49:-13)
      // A far eye narrows and disappears around the cheek before the near eye.
      if(h<109)eye(c,min(h,102),i?-18:-16,(i?25:27)*(1-.9*ease(h,67,109)),i?26:28,gx,gy,blink)
    }
    const mouth=new Path2D(),m=faceX+18,n=43
    let f=span(t,7.45,8,9.62,9.92)-ease(t,10.51,10.91)
    mouth.moveTo(m-10,n);mouth.quadraticCurveTo(m,n-1-11*f,m+10,n-1)
    mouth.lineTo(m+9,n-5);black(c,mouth,3.8)
    c.restore();c.restore()
  }
  function landing(t){
    const [a]=pos(t,[[5.85,.07],[6.2,-.24],[6.5,-.11],
      [6.69,.08],[6.93,-.027],[7.1,0],[9.21,0],[9.68,-.21],[10.21,-.21],[10.53,-.262],[10.68,-.236],[10.97,-.259]])
    // Constant horizontal velocity until touchdown, then rock on the tip of the stick.
    const jump=min(1,(t-5.85)/.65),x=1100-329*jump,y=579-462*jump*(1-jump)
    return [x,y,a]
  }
  function visitor(c,t,prop,phase){
    if(t<5.85)return
    const [x,y,a]=landing(t)
    const w=23+59*ease(y,460,580)
    c.save();c.translate(x,580);paint(c,ring(0,0,w,7),'#8944269d');c.restore()
    c.save();c.translate(x,y);c.rotate(a);c.translate(0,-226)
    prop(c,-122,-122)
    grit(c,-80,-61,149,127,phase,803,128,'#ffebac88','#d94a1685')
    if(t>8.99){
      const l=ease(t,8.99,9.16),r=ease(t,9.19,9.35)
      const [gy]=pos(t,[[9,.66],[9.95,.66],[10.5,-.04]])
      if(l>0)eye(c,-44,-16,23,25,-.97,gy,1-l)
      if(r>0)eye(c,12,-14,23,24,-.97,gy,1-r)
    }
    if(t>=6.82&&t<7.25){
      let f=ease(t,6.82,7.25)
      c.translate(50,111+24*f);c.scale(.18+.82*f,.12+.88*f)
      mark(c,0,-20,0,-8,peel,7)
      paint(c,ring(0,0,10,14),peel)
      black(c,path('M-9 -15 Q-14 9 -2 13 Q13 15 8 -18'),3)
    }
    c.restore()
    if(t>=7.25&&t<7.48){
      const f=(t-7.25)/.23
      paint(c,ring(821,488+89*f*f,10,14),peel)
      black(c,ring(821,488+89*f*f,10,14),2.7)
    }
    if(t>=7.48){
      const s=ease(t,7.48,7.58)
      paint(c,ring(821,578,10+13*s,10-5*s),'#f0610c')
      black(c,ring(821,578,10+13*s,10-5*s),1.9,'#7e3017')
    }
  }
  function make(){
    const bg=layer(960,800,woods),ledge=layer(960,270,desk)
    const head=layer(244,244,orangeHead),body=layer(408,310,clerkBody)
    const pop=layer(244,360,c=>{c.translate(122,122);ice(c)})
    return (c,t)=>{
      t=max(0,min(t,12))
      const phase=Math.floor(t*8)%6
      c.save();c.lineCap=c.lineJoin='round';bg(c)
      clerk(c,t,body,phase)
      orange(c,t,head,phase)
      ledge(c,0,530)
      visitor(c,t,pop,phase)
      c.restore()
    }
  }
  return {make}
})()

;
/* 失物坡晚班 · 一人一只
   两只袜口向下，晾衣绳暂借柯奇的体重，转眼把另一只袜子也还给他。
   洛尼是窄拱和一双细角，柯奇在右边高台，长短不一的刺围着一张小脸。
   绳有两个固定端点，一个落脚点。袜尖靠夹子，松夹后袜口靠角色的角尖。
   黄昏的杏黄纸、蓝林、老木屋。靛蓝袜子上的两道浅杠留给视线追。 */
const LostSock=(()=>{
 const {black,oil,mark,ring,rng}=LensBlink.brush
 const {sin,cos,PI,sqrt,max,min,floor,abs,hypot}=Math
 const ink='#251d1d',cream='#fff0cc',blue='#1657af',amber='#fc7b16',red='#f43f30'
 const p=d=>new Path2D(d),clip=x=>max(0,min(1,x)),mix=(a,b,k)=>a+(b-a)*k
 function ease(t,a,b){const k=clip((t-a)/(b-a));return k*k*(3-2*k)}
 function hold(t,a,b,c,d){return ease(t,a,b)*(1-ease(t,c,d))}
 function key(t,a){
  for(let i=2;i<a.length;i+=2)if(t<=a[i])return mix(a[i-1],a[i+1],ease(t,a[i-2],a[i]))
  return a[a.length-1]
 }
 function paper(x,y,w,h,fn){
  const el=document.createElement('canvas')
  el.width=w*1.5;el.height=h*1.5
  const g=el.getContext('2d')
  g.scale(1.5,1.5);g.translate(-x,-y);g.lineCap=g.lineJoin='round'
  fn(g)
  return c=>c.drawImage(el,x,y,w,h)
 }
 function fill(c,q,color){c.fillStyle=color;c.fill(q)}
 function line(c,d,col,w){black(c,p(d),w,col)}
 function stain(c,q,palette,x,y,w,h,a,seed,e=1){
  oil(c,q,...palette,x,y,w,h,a,seed,e*(w*h>38000?.51:.79))
  const u=cos(a),v=sin(a),r=rng(3*seed+5)
  c.save();c.clip(q)
  for(let i=0;i<w*h*.0023*e;i++){
   const X=x+r()*w,Y=y+r()*h,l=4+28*r()**2
   mark(c,X,Y,X+l*u+r()-.5,Y+l*v+r()-.5,i%3?cream+'9a':ink+'60',r()*1.8+.55)
  }
  c.restore()
 }
 const indigo=['#1b365c','#15263b','#34517d'],turf=['#276353','#173f43','#478859']
 const wood=['#e2a345','#a75c2b','#ffcd5a'],branch=['#3c4c68','#253757','#557586']
 // 一笔里有压实、露纸和蹭出去的边，颜色按轮廓转向。
 function edge(c,points,col,sz,seed){
  const r=rng(seed)
  for(let j=2;j<points.length;j+=2){
   const x=points[j-2],y=points[j-1],X=points[j],Y=points[j+1],len=hypot(X-x,Y-y),u=(X-x)/len,v=(Y-y)/len
   for(let i=0;i<len*.24;i++){
    const f=r(),o=(r()-.5)*sz*2.14,l=min((1-f)*len+2,4+r()**2*32),a=mix(x,X,f)-o*v,b=mix(y,Y,f)+o*u
    mark(c,a,b,a+u*l+r()-.5,b+v*l+r()-.5,i%8?col:cream+'bc',r()*2+.56)
   }
  }
 }
 function shrub(c,x,y,sz,seed,deep=false){
  const r=rng(seed)
  for(let i=0;i<13;i++){
   const a=-2.91+i*.21+r()*.16,d=sz*(.62+r()*.58),X=x+d*cos(a),Y=y+d*sin(a),w=sz*(.05+r()*.10)
   const q=p('M'+x+' '+y)
   q.quadraticCurveTo(mix(x,X,.55)+w*sin(a),mix(y,Y,.5)-w*cos(a),X,Y)
   q.quadraticCurveTo(mix(x,X,.6)-w*sin(a),mix(y,Y,.6)+w*cos(a),x+6,y-2)
   fill(c,q,deep?['#19483f','#225740','#122f35'][i%3]:['#34754b','#4b7944','#286257'][i%3])
   for(let k=0;k<14;k++){
    const s=r()*.75,f=s+r()*.18,n=(r()-.5)*w*.54
    mark(c,mix(x,X,s)+n*sin(a),mix(y,Y,s)-n*cos(a),mix(x,X,f)+n*sin(a),mix(y,Y,f)-n*cos(a),
      k%4===1?'#d9db90a4':k%3?'#80a15f92':'#102f3ead',.75+r()*2)
   }
  }
 }
 function dusk(c){
  const r=rng(2634)
  c.fillStyle='#ffdfa7';c.fillRect(0,0,960,800)
  for(let i=0;i<20400;i++){
   const x=r()*960,y=r()*800
   mark(c,x,y,x+r()*4,y-.45,i%3?'#fff6dbb0':'#bf6a3945',.3+r()*1.6)
  }
  for(let i=0;i<830;i++){
   const x=r()*1020-54,y=r()**1.7*192
   mark(c,x,y,x+10+r()*87,y-2-r()*8,i%2?'#fa995953':'#ffe9b670',1+8*r())
  }
  // 远山退成浅紫蓝，树梢让出两只袜子的净空。
  const far=p('M-20 363 C80 255 231 456 360 470 Q515 509 716 406 Q918 245 985 265 V735 H-20Z')
  stain(c,far,['#748097','#4f6181','#a09da4'],0,280,970,380,-1.19,725,.51)
  const fir=(x,y,h,w,col,seed)=>{
   const rnd=rng(seed);mark(c,x,y,x+w*.12,y-h,col,w*.1)
   for(let i=0;i<42;i++){
    const a=rnd(),X=x+w*.12*a,Y=y-h*a,f=(1-a*.86)*(.7+.3*rnd()),s=i%2?-1:1
    mark(c,X,Y,X+w*s*f,Y+f*h*.29,col,w*(.08+rnd()*.18))
    mark(c,X,Y,X+w*s*f*.8,Y+f*h*.21,'#fbdd9d61',1+rnd()*1.3)
   }
  }
  for(let i=0;i<35;i++){
   const x=r()*670+96,h=22+88*r()
   fir(x,570-(x-467)**2*.00147,h,8+h*.087,'#495b78',655+i)
  }
  for(const [x,y,h,w] of [[147,452,155,39],[199,462,215,32],[256,502,106,21],[748,472,159,31],[709,518,93,21],[671,535,95,18]])
   fir(x,y,h,w,'#2d496e',555+x)
  const trees=p('M-10 372 L153 341 Q236 392 286 501 L321 488 Q476 511 561 491 Q661 470 709 453 L933 330 971 780 H-10 Z')
  stain(c,trees,branch,0,335,940,408,-1.36,833,.63)
  for(let i=0;i<110;i++){
   const x=93+r()*730,y=507-(x-437)**2*.0012+30*r()
   mark(c,x,y,x+9+r()*13,y-28*r()+5,'#314259a8',2+r()*8)
  }
  const shoulder=p('M-11 486 Q150 428 256 515 Q353 588 565 545 Q782 473 987 464 V770 H-11Z')
  stain(c,shoulder,turf,0,445,987,298,-1.16,595,.82)
  edge(c,[19,518,256,516,344,553,510,550,700,525,852,508],'#2d6e50',12,233)
  edge(c,[100,667,234,652,348,656,555,648,723,627],'#36704e',8,473)
  // 旧屋侧面、屋檐与伸入画面的三级木踏板。
  const wall=p('M764 163 L939 44 1000 80 V737 H765Z')
  stain(c,wall,wood,761,53,220,652,1.61,515)
  black(c,wall,4)
  for(let i=0;i<4;i++){
   const x=800+i*48
   mark(c,x,153-i*31,x-4+i,666,'#904427b8',3)
   mark(c,x+4,157-i*31,x+1+i,660,'#ffdc75',1.7)
  }
  const roof=p('M704 135 L903 -23 H997 V99 L948 63 757 194Z')
  stain(c,roof,indigo,670,-12,320,227,-.62,316)
  black(c,roof,4)
  line(c,'M710 134 L919 -28 M737 165 L955 -6','#42718d',4)
  const eave=p('M721 147 L948 -13 998 17 984 67 946 41 751 183Z')
  stain(c,eave,['#a96031','#7d3922','#f19742'],687,-10,307,221,-.56,343,.65)
  black(c,eave,4)
  edge(c,[721,147,948,-13,998,17,984,67,946,41,751,183],'#602c1c',5,268)
  fill(c,p('M796 237 L792 179 909 114 921 213 Z'),'#593b39')
  fill(c,p('M803 228 L803 185 898 132 910 203 Z'),'#ffd36a')
  line(c,'M854 158 L856 219 M802 208 L906 170','#67412e',5)
  for(let i=0;i<37;i++){
    const x=797+r()*110,y=212+16*r()
    mark(c,x,y,x+4,y-r()*35,cream+'7a',1+r()*3)
  }
  const door=p('M796 228 L933 206 V464 L795 465Z')
  stain(c,door,indigo,788,207,155,266,1.521,530)
  black(c,door,4)
  edge(c,[798,449,796,226,933,207,933,460],'#472c1b',5,713)
  const floor=p('M-10 694 Q150 638 318 654 Q554 669 773 608 L998 616 V830 H-10 Z')
  stain(c,floor,['#ebbe77','#c08a48','#ffe3a0'],0,605,986,206,-.061,599,.72)
  for(let i=0;i<235;i++){
   const x=r()*960,y=683+r()*140
   mark(c,x,y,x+r()*33,y-r()*2,i%4?'#ffedbe':'#a3643d87',.96+r()*2)
  }
  for(let i=0;i<3;i++){
   const x=780-i*23,y=442+i*78
   const riser=p('M'+(x+25)+' '+(y+1)+' H990 V'+(y+97)+' L'+(x+18)+' '+(y+101)+'Z')
   stain(c,riser,['#a46134','#743727','#cc8041'],x+14,y,278,113,.061,353+i,.8)
   black(c,riser,4)
   const step=p('M'+x+' '+y+' L992 '+(y-7)+' V'+(y+13)+' L'+(x+3)+' '+(y+24)+'Z')
   stain(c,step,wood,x,y-12,335,38,-.035,413+i)
   black(c,step,4)
   edge(c,[x,y,992,y-7,992,y+13,x+3,y+24,x,y],'#582f27',4.7,803+i)
   for(const X of [x+20,x+37]){
    fill(c,ring(X,y+12,3.2,3.8,.5),'#6c4033')
    mark(c,X-2,y+10,X+1,y+12,cream,1)
   }
  }
  // 左侧树干承担实际绳结，树冠和草叶压住地平线两边。
  const trunk=p('M-35 -21 L143 -20 Q128 64 111 136 L139 244 111 273 Q118 438 147 562 L247 644 99 702 -24 708Z')
  stain(c,trunk,indigo,-8,-8,237,734,1.45,919,1.12)
  const limb=p('M44 193 L71 69 206 -10 H310 L138 77Z')
  stain(c,limb,indigo,38,-30,288,234,-.61,441)
  for(let i=0;i<96;i++){
   const x=9+91*r(),y=126+396*r()
   mark(c,x,y,x+9*r(),y+65*r(),i%2?'#0d2a4da8':'#45678dbb',1+r()*4)
  }
  edge(c,[141,-5,112,140,136,245,111,274,145,560,241,646],'#183055',9,338)
  const canopy=p('M6 -20 Q-6 92 25 108 Q39 124 74 88 Q142 61 148 6 Q194 76 232 16 Q274 45 301 -19 Z')
  stain(c,canopy,['#185747','#122d36','#347249'],0,-22,321,147,1.94,336,.95)
  edge(c,[23,105,75,85,115,57,162,21,202,43,233,21,275,28,291,12],'#376542',11,333)
  for(let i=0;i<17;i++){
   const x=r()*271,y=10+75*(1-x/288)**2
   mark(c,x,y,x-7+r()*11,y-12-r()*31,'#43884d',2+r()*4)
  }
  shrub(c,185,603,152,164)
  shrub(c,18,701,278,126,true)
  shrub(c,180,699,80,426)
  shrub(c,788,704,68,721,true)
  shrub(c,909,714,123,443)
  shrub(c,947,812,201,936,true)
  shrub(c,33,820,173,43,true)
  shrub(c,211,817,87,722)
  for(let i=0;i<6;i++){
   const x=73+24*i,y=581+31*sin(i)
   mark(c,x,y,x+8,697,'#30644c',4)
   const q=ring(x,y,5+r()*6,9,.9)
   fill(c,q,i%2?'#d08b34':'#eec259')
   mark(c,x-2,y-3,x+1,y-6,'#fae0a1',3)
  }
  // 手缠的绳套和一枚旧钉。
  for(let i=0;i<3;i++){
   const y=203+i*11
   line(c,'M-4 '+(y+11)+' Q55 '+(y+38)+' 127 '+y,ink,8)
   line(c,'M-4 '+(y+11)+' Q53 '+(y+38)+' 127 '+y,'#cca15c',3.5)
  }
  fill(c,ring(930,192,10,11),ink)
  line(c,'M925 198 L932 188','#b39062',2.5)
  line(c,'M120 199 Q111 235 143 234 M111 207 L120 228 Q148 223 127 200Z','#573926',6)
  mark(c,120,202,125,225,'#f2c375',3)
 }
 function coat(c){
  const q=p('M-61 -11 Q-67 -64 -66 -118 C-64 -175 -58 -208 -28 -220 L-19 -273 -12 -224 Q0 -227 8 -225 L19 -278 22 -222 C62 -211 68 -171 65 -128 Q67 -67 60 -10 Q14 -3 -61 -11Z')
  stain(c,q,[red,'#d42623','#ff7454'],-69,-279,141,277,1.69,115,1.01)
  black(c,q,4.3)
  edge(c,[-61,-11,-66,-119,-60,-175,-50,-198,-29,-220,-19,-272,-12,-224,8,-225,19,-278,22,-222,43,-212,59,-190,64,-160,66,-120,60,-10,22,-7,-61,-11],'#532021',3.9,880)
  const r=rng(580)
  for(let i=0;i<84;i++){
   const x=-58+r()*116,y=-93+r()*78
   mark(c,x,y,x-1,y-2-r()*26,i%4?'#ef4026d0':'#ec2519cc',.76+r()*3)
  }
  mark(c,-20,-242,-19,-230,'#ff8863',2)
  mark(c,20,-260,17,-242,'#ff705e',2.8)
 }
 function sun(c){
  const q=p('M-36 -16 L-37 -42 -76 -23 -56 -71 -103 -63 -66 -96 -110 -119 -58 -116 -87 -179 -21 -138 -23 -207 -4 -149 24 -214 18 -137 78 -169 54 -124 106 -145 66 -88 99 -84 55 -53 79 -35 38 -39 40 -17 9 -19 -1 -26 -12 -16Z')
  stain(c,q,[amber,'#df5512','#ffa127'],-110,-215,218,211,1.25,556,1)
  black(c,q,3.7)
  edge(c,[-36,-16,-37,-42,-76,-23,-56,-71,-103,-63,-66,-96,-110,-119,-58,-116,-87,-179,-21,-138,-23,-207,-4,-149,24,-214,18,-137,78,-169,54,-124,106,-145,66,-88,99,-84,55,-53,79,-35,38,-39,40,-17,9,-19,-1,-26,-12,-16,-36,-16],'#5c301b',4.2,691)
  const r=rng(591)
  for(const [x,y] of [[-103,-63],[-110,-119],[-87,-179],[-23,-207],[24,-214],[78,-169],[106,-145],[99,-84]]){
   for(let i=0;i<12;i++){
    const w=mix(.1,.36,r()),sx=mix(x,0,w),sy=mix(y,-90,w)
    mark(c,sx+r()*9-3,sy+6*r()-3,sx*.81,sy*.8-18,i%4?'#ee5e0cc7':'#ffd361',1.1+r()*2.7)
   }
  }
 }
 function face(c,x,y,spacing,r,dx,dy,blink,smile,isOrange){
  for(const n of [-1,1]){
   c.save()
   c.translate(x+n*spacing*.5,y+n*(isOrange?-3:1))
   if(blink>.87){
    c.beginPath();c.moveTo(-r*.86,0);c.quadraticCurveTo(1,r*.34,r*.72,-3)
    c.strokeStyle=ink;c.lineWidth=3.8;c.stroke()
   }else{
    const h=r*(1-blink*.93),q=ring(0,0,r,h,.76)
    fill(c,q,cream);black(c,q,3.75)
    c.clip(q)
    fill(c,ring((dx-.04*n)*r*.64,dy*h*.63,r*.34,h*.36,.49),ink)
   }
   c.restore()
  }
  c.beginPath();c.moveTo(x-5,y+r+21);c.quadraticCurveTo(x-.3,y+r+15+smile*13,x+8,y+r+20)
  c.lineWidth=3.1;c.strokeStyle=ink;c.stroke()
  if(!isOrange&&smile<.34)mark(c,x+2,y+r+20,x+1,y+r+24,ink,2.1)
 }
 function foot(c,x,y,w,h,col,tip=0){
  c.save();c.translate(x,y-h);c.rotate(tip)
  const q=ring(0,0,w,h,.54)
  fill(c,q,col);black(c,q,3.2)
  mark(c,-w*.5,-2,w*.37,-4,cream+'94',1.5)
  c.restore()
 }
 function boil(c,dark,bright,seed,phase,n,x,y,w,h,tilt=2){
  const r=rng(seed+phase)
  for(let i=0;i<n;i++){
   const X=x+r()*w,Y=y+r()*h
   mark(c,X,Y,X+tilt*r(),Y-2-r()**2*11,i%4?dark:bright,.56+r()*.98)
  }
 }
 // 两个袜子共用原型，衣夹的咬口位于局部 (0,0)。袜口朝下，前后边分开作画。
 function wool(c,fold){
  // 松夹后袜跟先塌下来，空着的袜尖再折向外侧。袜口和两道白线的位置始终不动。
  const xy=(x,y,X,Y)=>[mix(x,X,fold),mix(y,Y,fold)]
  const q=new Path2D()
  q.moveTo(...xy(-48,29,-45,81))
  q.quadraticCurveTo(...xy(-52,8,-40,47),...xy(-30,3,-25,34))
  q.quadraticCurveTo(...xy(-19,-1,-9,18),...xy(13,0,13,17))
  q.quadraticCurveTo(...xy(35,.5,32,16),...xy(56,1,56,19))
  q.quadraticCurveTo(...xy(82,1,83,22),...xy(80,27,80,45))
  q.lineTo(...xy(76,64,76,72));q.quadraticCurveTo(76,94,85,122)
  q.quadraticCurveTo(53,132,7,124);q.lineTo(...xy(16,52,15,69))
  q.quadraticCurveTo(...xy(-2,54,6,105),...xy(-20,55,-20,105))
  q.quadraticCurveTo(...xy(-44,56,-48,103),...xy(-48,29,-45,81))
  q.closePath()
  stain(c,q,[blue,'#12377b','#238ed5'],-54,-8,145,152,-1.47,694,1.09)
  c.save();c.clip(q)
  const toe=new Path2D()
  toe.moveTo(...xy(-16,-8,-55,63));toe.quadraticCurveTo(...xy(-35,25,-31,55),...xy(-12,64,1,82))
  toe.lineTo(-1,114);toe.lineTo(-55,113);toe.lineTo(-55,-9);toe.closePath()
  stain(c,toe,['#72bcda','#5094c5','#a8dedf'],-55,-5,61,122,1.14,671)
  c.save();c.translate(0,fold*18)
  stain(c,p('M82 38 Q48 32 49 -6 H93 V42Z'),['#72bcda','#5094c5','#a8dedf'],45,-6,45,53,1.26,663)
  line(c,'M47 -2 Q50 33 83 38','#173e7a',2)
  c.restore()
  c.strokeStyle='#173e7a';c.lineWidth=2;c.stroke(toe)
  line(c,'M2 93 Q38 101 92 92 M2 107 Q46 113 95 106',cream,6.2)
  c.restore();black(c,q,3.2)
  mark(c,...xy(16,53,15,69),...xy(28,52,21,55),'#2a3862',2.5)
  edge(c,[...xy(-47,29,-45,81),...xy(-41,11,-36,54),...xy(-29,3,-19,30),...xy(5,1,5,18),...xy(59,2,59,20),...xy(76,10,76,28),...xy(80,29,80,49),76,68,85,122,49,128,7,124,...xy(16,52,15,69),...xy(-21,55,-14,103),...xy(-38,50,-38,99),...xy(-47,29,-45,81)],'#16325a',3.3,288)
  for(let i=0;i<13;i++)mark(c,11+i*5.7,112,10+i*6,122,'#6fb9de',1.72)
 }
 function peg(c,x,y,sign,open){
  c.save();c.translate(x,y);c.rotate(.14*sign)
  for(const s of [-1,1]){
   c.save();c.translate(0,-5);c.rotate(s*(.13-open*.24))
   const q=p('M'+(s*2.6)+' -26 l'+(s*7)+' 1 L'+(s*6)+' 15 l'+(s*-7)+' 1Z')
   fill(c,q,s>0?'#ebad47':'#ad642d');black(c,q,2.3)
   c.restore()
  }
  fill(c,ring(0,-5,4.1,4.5,.5),'#483228')
  mark(c,0,-6,1,-6,cream,2)
  c.restore()
 }
 function shadow(c,x,y,w,h,alpha){
  c.save();c.globalAlpha*=alpha
  fill(c,ring(x,y,w,h,.94),'#743a31')
  const r=rng(922)
  for(let i=0;i<50;i++){
   const k=r()*1.92-1,v=(r()-.5)*h*2*sqrt(1-k*k)
   mark(c,x+k*w,y+v,x+k*w-10*r(),y+v+2*r(),i%3?'#523333':cream,1+r()*2)
  }
  c.restore()
 }
 // 一次起跳按两侧高度分别积分，让落脚时仍有向下的速度。
 function arc(t,t0,t1,t2,start,top,end){
  if(t<=t0)return start
  if(t>=t2)return end
  return t<t1?mix(top,start,((t-t1)/(t1-t0))**2):mix(top,end,((t-t1)/(t2-t1))**2)
 }
 function redPose(t){
  const y=arc(t,.82,1.09,1.36,730,690,730)
  const x=key(t,[0,350,.81,350,1.36,353,2,353,2.47,348,3.18,350,5,350,6.31,354,6.86,354,7.21,350,7.69,350])
  const bend=key(t,[0,4,.57,0,.85,3,1.1,1,1.43,6,1.7,0,2.05,8,2.36,-22,2.65,-16,3.08,-10,4.13,7,4.61,9,5.08,-2,5.45,2,6.31,-1,6.78,2,7.21,-11,7.49,-7,7.91,1,8.55,5,9.17,14,9.67,6,10.3,13,10.7,8])
  const sy=key(t,[0,1,.4,1.018,.71,.904,.87,1.038,1.1,1.054,1.36,1.006,1.47,.88,1.74,1,2.12,1.02,2.46,.945,3.11,.98,3.99,.97,4.64,.99,4.98,.928,5.36,1,5.62,.969,6.31,1.128,6.69,1.118,7.21,.967,7.32,.936,7.57,1.037,7.92,1,8.53,1.015,9.06,1,9.34,1.022,9.68,1,10.17,.995,10.58,1.02,10.91,1])
  return {x,y,sy,bend}
 }
 function mechanism(t){
  const x=key(t,[0,516,6.7,516,7.21,509,7.53,526,7.82,518,8.25,516])
  const y=key(t,[0,253,4.6,253,4.98,412,5.25,379,5.54,391,6.71,391,7.21,430,7.45,349,7.77,402,7.98,385,8.25,412,8.65,195,8.94,280,9.23,235,9.51,263,9.8,248,10.12,253])
  const weight=hold(t,4.6,4.74,8.25,8.42)
  const x1=121,x2=930,w=20*weight
  const at=X=>{
   const l=X<x,base=l?214:192
   const f=min(1,l?(X-x1)/(x-w-x1):(x2-X)/(x2-x-w))
   const sag=mix((y-base)*.24,4.7,weight)
   return mix(base,y,f)+4*f*(1-f)*sag
  }
  const peg1=mix(x1,x,.466),peg2=mix(x2,x,.533)
  return {x,y,at,x1,x2,a:[peg1,at(peg1)],b:[peg2,at(peg2)]}
 }
 function cord(c,r){
  const q=new Path2D()
  for(let i=0;i<2;i++){
   for(let n=0;n<=46;n++){
    const X=i?mix(r.x,r.x2,n/46):mix(r.x1,r.x,n/46)
    q.lineTo(X,r.at(X)+.47*sin(X/6))
   }
  }
  black(c,q,6.3,'#382425');black(c,q,2.2,'#ac6b36')
  for(let i=r.x1+2;i<r.x2-5;i+=10)mark(c,i,r.at(i)-2,i+3,r.at(i+3)+1,cream,1.58)
 }
 function orangePose(t,rope){
  const y=t<4.6?arc(t,3.78,4.162,4.60,442,189,253):t<8.25?rope.y:mix(412,699,clip((t-8.25)/.82)**1.72)
  const x=t<4.6?mix(838,516,clip((t-3.78)/.82)**1.18):t<8.25?rope.x:mix(516,591,clip((t-8.25)/.82)**1.4)
  const sy=.9*key(t,[0,1,1.66,1,2.08,.93,2.47,.96,2.76,1,3.23,1.02,3.6,.827,3.82,1.028,4.165,.861,4.6,1,4.86,.89,5.15,1.04,5.56,1,6.74,1,7.21,.952,7.5,1.038,7.81,.964,8.08,1,8.25,.924,8.51,1.02,8.94,1,9.07,.984,9.19,.802,9.42,1.039,9.57,1,9.7,.944,9.86,1.029,10.16,1,10.58,.95,10.86,1])
  const angle=key(t,[0,0,1.53,0,1.97,-.256,2.34,-.23,2.8,.04,3.25,.015,3.64,.052,3.85,-.085,4.27,-.055,4.64,-.014,4.95,.1,5.34,-.04,5.66,.014,6.85,0,7.21,-.18,7.54,.097,7.88,.064,8.22,-.061,8.52,-.127,8.87,-.016,9.07,0,9.32,-.059,9.64,0,9.8,-.016,10.1,.06,10.5,-.086,10.9,-.044])
  return {x,y,sy,angle}
 }
 function sockState(t,right,r,a,b){
  const side=right?-1:1,off=right?8.65:7.21
  const [px,py]=right?r.b:r.a
  const wind=(sin(t*3.8+.55*side)*.069+.057*cos(t*1.8))* (1-ease(t,3.63,4.35))
   +side*key(t,[0,0,4.6,0,4.94,-.061,5.19,.054,5.5,-.018,5.8,0,7.18,0,7.56,.141,7.87,-.08,8.22,.035,8.65,-.04])
  let ang=wind,X=px+46*side*cos(ang)-124*sin(ang),Y=py+46*side*sin(ang)+124*cos(ang)
  let x=px,y=py
  if(!right){
   const catchIt=ease(t,6.02,6.41),hat=ease(t,7.21,7.48)
   const stay=mix(248,228,hat)
   X=mix(X,a.x+a.bend*stay/278,catchIt)
   Y=mix(Y,a.y-stay*a.sy,catchIt)
   ang=key(t,[0,0,6.72,0,7.21,-.031,7.38,-.34,7.66,.13,7.94,-.14,8.26,-.04,9.03,.02,9.46,-.04,10.54,.016,10.83,-.031])*catchIt+wind*(1-catchIt)
   if(t>=off){
    x=mix(301.808,X-46*cos(ang)+124*sin(ang),hat)
    y=mix(324.82,Y-46*sin(ang)-124*cos(ang),hat)
   }
  }else if(t>=off){
   const flown=clip((t-off)/1.05),land=ease(t,9.656,9.78),dip=ease(t,9.68,9.835)
   const z=mix(212,158,dip)*b.sy
   ang=key(t,[8.65,.04,8.92,-.32,9.33,-.041,9.66,.018,9.83,.076,10.07,-.033,10.31,.051,10.72,-.05])+b.angle*land
   X=mix(658.414-67.4*(1-(1-flown)**2.5),b.x+sin(b.angle)*z,land)
   Y=mix(316.4-176*flown+382*flown**2,b.y-cos(b.angle)*z,land)
   x=X+46*cos(ang)+124*sin(ang)
   y=Y+46*sin(ang)-124*cos(ang)
  }
  const u=cos(ang)*side,v=sin(ang)*side
  return [u,v,(X-x-46*u)/124,(Y-y-46*v)/124,x,y]
 }
 function sock(c,mat,back,knit,phase){
  c.save();c.transform(...mat)
  if(back){
   const q=ring(46,124,39.8,9.8,.46)
   fill(c,q,'#122849');black(c,q,2.5)
  }else{
   knit(c)
   boil(c,'#3888bec7','#feeccaad',114,phase,39,18,69,60,19,-1)
   line(c,'M7 124 Q42 134 86 122','#103876',2.1)
  }
  c.restore()
 }
 function little(c,t,a,skin,phase){
  const {x,y,bend,sy}=a
  c.save();c.translate(x,y);c.transform(1/sqrt(sy),0,-bend/278,sy,0,0)
  foot(c,-34,0,14,11,red);foot(c,34,-.7,14,11,red)
  skin(c)
  boil(c,'#ff95727e','#ffedc5bb',287,phase,107,-54,-110,110,98,-3)
  boil(c,'#ffac8697','#ffedbdac',725,phase,47,-36,-181,82,65,-2)
  const dx=key(t,[0,.05,.57,.22,.88,.02,1.58,.054,1.82,.79,2.12,.92,2.31,-.87,2.76,-.9,3.15,-.33,4.56,-.22,4.85,.71,5.34,0,7.72,.15,7.97,.702,8.47,.79,9.03,.834,9.27,.69,9.58,.92,10.01,.919])
  const dy=key(t,[0,-1,1.6,-1,1.91,-.38,2.12,-.49,2.38,.33,3.19,.29,4.48,.27,4.83,-.47,5.15,-1,7.66,-1,8.15,-.483,8.89,.04,9.25,-.78,9.64,-.31,10.01,.17,10.8,.081])
  const blink=max(hold(t,.67,.738,.844,.94),hold(t,1.313,1.406,1.51,1.622),hold(t,2.236,2.31,2.4,2.5),hold(t,6.74,6.87,7.33,7.512),hold(t,9.66,9.725,9.786,9.926))
  face(c,dx*11,-161+dy*9,48,20.5,dx,dy,blink,key(t,[0,.02,2.13,.15,2.4,-.283,3.98,-.17,5.51,.008,7.67,.175,8.2,.84,8.58,.101,10.15,.12,10.56,1]),false)
  c.restore()
 }
 function spiky(c,t,b,r,body,phase){
  const {x,y,sy,angle}=b
  c.save();c.translate(x,y);c.rotate(angle);c.scale(.9*sqrt(.9/sy),sy)
  const weight=hold(t,4.5,4.6,8.25,8.33)+1-ease(t,3.78,3.88)+ease(t,8.98,9.07)
  for(const n of [-1,1]){
   const f=23*n,d=weight*(-f*.9*sin(angle)/sy)
   foot(c,f,d,12.2,13.3,amber,n*weight*-.109)
  }
  body(c)
  boil(c,'#ffb045a8','#ffebbdba',682,phase,72,-36,-116,75,91,-1)
  const dx=key(t,[0,-.76,1.17,-.92,1.84,-.745,2.37,-.86,2.97,-.975,3.38,-.59,3.81,-.43,4.18,-.22,4.59,.001,5.38,-.57,6.18,-.47,7.23,-.55,7.68,-.557,8.14,-.53,8.272,.012,8.91,.082,9.128,.103,9.365,.24,9.712,-.042,10.15,.06,10.418,-.917])
  const dy=key(t,[0,.53,.95,.209,1.392,.571,2.47,.39,2.872,-.46,3.34,-.746,3.835,-.608,4.278,.73,4.66,.986,5.36,.701,7.21,.867,7.628,.68,8.14,.715,8.31,.955,9.069,.99,9.373,-.905,10.13,-.992,10.397,-.061])
  const blink=max(hold(t,1.578,1.654,1.708,1.797),hold(t,3.467,3.58,3.73,3.84),hold(t,4.768,4.864,4.97,5.043),hold(t,9.033,9.116,9.191,9.307),hold(t,9.663,9.732,9.879,9.979))
  face(c,dx*9,-91+dy*6,42,16.7,dx,dy,blink,key(t,[0,-.133,2.56,-.24,3.37,.334,4.39,.06,5.79,.117,7.52,.338,7.86,.991,8.15,-.146,10.04,-.155,10.393,.07,10.859,.736]),true)
  c.restore()
 }
 function make(){
  const sky=paper(0,0,960,800,dusk),body=paper(-80,-290,160,308,coat),star=paper(-120,-230,240,248,sun)
  const folds=Array.from({length:11},(_,i)=>paper(-56,-10,154,154,c=>wool(c,i/10)))
  return (c,seconds)=>{
   const t=max(0,min(12,seconds)),phase=floor(t*8)%7
   const a=redPose(t),r=mechanism(t),b=orangePose(t,r)
   const left=sockState(t,false,r,a,b),right=sockState(t,true,r,a,b)
   const knit=folds[Math.round(key(t,[7.29,0,7.58,10,7.85,5,8.18,8]))],other=folds[Math.round(key(t,[9.7,0,9.94,9,10.18,5,10.45,7]))]
   c.save();c.lineJoin=c.lineCap='round'
   sky(c)
   shadow(c,a.x,730,73-(730-a.y)*.33,9,.46-(730-a.y)*.005)
   if(t<4.05)shadow(c,838,439,56,5,.36*(1-ease(t,3.76,4.05)))
   if(t>8.25)shadow(c,b.x,699,66,8,.42*ease(t,8.25,9.07))
   cord(c,r)
   sock(c,left,true,knit,phase)
   little(c,t,a,body,phase)
   sock(c,left,false,knit,phase)
   sock(c,right,true,other,phase)
   if(t<8.65)sock(c,right,false,other,phase)
   peg(c,...r.a,1,hold(t,7.12,7.22,7.249,7.341))
   peg(c,...r.b,-1,hold(t,8.57,8.65,8.689,8.777))
   spiky(c,t,b,r,star,phase)
   if(t>=8.65)sock(c,right,false,other,phase)
   c.restore()
  }
 }
 return {make}
})()

;
/* 失物坡晚班 · 最轻的奖牌
   两个秤盘都空了，回来参赛的是一根毛。柯奇只能用嘴吹，芬恩用牙缝接。
   暖杏纸，靛蓝林，熟草地。固定平视机位让每次倒向哪边都能直接比较。 */
const LostScale=(()=>{
  'use strict'
  const {oil,black,mark,ring,rng}=LensBlink.brush
  const {min,max,cos,sin,hypot,PI}=Math
  const soot='#241c1c',ivory='#fff1cc',orange='#fc7b16',leaf='#41844b',blue='#24497b',red='#db3426'
  const curve=s=>new Path2D(s)
  const fill=(c,p,col)=>{c.fillStyle=col;c.fill(p)}
  const interp=(a,b,u)=>a+(b-a)*u
  function step(t,a,b){
    const u=min(1,max(0,(t-a)/(b-a)))
    return u*u*(3-2*u)
  }
  function pose(t,keys){
    let i=1
    while(i<keys.length-1&&t>keys[i][0])i++
    const a=keys[i-1],b=keys[i],u=step(t,a[0],b[0])
    return b.slice(1).map((v,j)=>interp(a[j+1],v,u))
  }
  function pulse(t,a,b,c,d){return step(t,a,b)*(1-step(t,c,d))}
  function plate(x,y,w,h,draw){
    const cv=document.createElement('canvas')
    cv.width=1.5*w;cv.height=1.5*h
    const c=cv.getContext('2d')
    c.scale(1.5,1.5);c.translate(-x,-y);c.lineJoin=c.lineCap='round'
    draw(c)
    const blit=g=>g.drawImage(cv,x,y,w,h)
    blit.image=cv
    return blit
  }
  // A few short dashes cross a contour. The long, pressured strokes stay put.
  function scuff(c,r,x,y,u,v,col,w,count=7){
    const d=hypot(v,u)||1
    for(let j=0;j<count;j++){
      const k=(r()-.5)*w/d,t=r()*.76,l=(1-t)*(.16+r()*.81)
      const X=x+u*t-v*k,Y=y+v*t+u*k
      mark(c,X,Y,X+l*u+r()-.5,Y+l*v+r()-.5,col,.6+r()*1.95)
    }
  }
  function grain(c,p,phase,seed,n,x,y,w,h,u,v,col){
    const r=rng(seed+phase*207)
    c.save();c.clip(p)
    for(let j=0;j<n;j++){
      const a=x+w*r(),b=y+h*r(),l=r()**2+.13
      mark(c,a,b,a+u*l+r(),b+v*l+r(),j%4?col:'#ffefb8ad',.68+r()*1.32)
    }
    c.restore()
  }
  function grove(c){
    const r=rng(908)
    c.fillStyle='#ffe4b2';c.fillRect(0,0,960,800)
    for(let i=0;i<28700;i++){
      const x=960*r(),y=800*r()
      mark(c,x,y,x+1.8*r(),y-.9*r(),r()<.6?'#fffbdd9a':'#d18c4940',.25+1.46*r())
    }
    for(let i=0;i<360;i++){
      const x=r()*960,y=230+r()*215
      mark(c,x,y,x+10+32*r(),y-6*r(),i%3?'#fbb47147':'#fff3d780',r()*4.2)
    }
    // The saddle between the hills keeps the arc of the returning hair clear.
    for(let side=0;side<2;side++){
      c.save()
      if(side)c.transform(-1,0,0,1,960,0)
      for(let i=0;i<19;i++){
        const x=i*15+14*r(),y=112+x*.83+68*r()+side*17
        scuff(c,r,x,y,-5,290,'#608988',23,29)
        for(let j=0;j<11;j++){
          const X=x+(r()-.43)*18,Y=y+j*16
          scuff(c,r,X,Y,j%2?31:-29,50,j%3?'#648d81':'#779581',10,7)
        }
      }
      const hill=curve('M-12 211 Q124 267 204 333 Q376 472 631 459 L638 625 H-16Z')
      oil(c,hill,'#7b9d5b','#4d7956','#a7af62',-20,194,662,362,-.95,88+side,.85)
      // These are groups of separate dry strokes, not clipped silhouettes.
      for(let i=0;i<68;i++){
        const x=10+r()*220,y=240+r()*68+x*.44
        scuff(c,r,x,y,21,-40,'#739152',12,13)
      }
      const trees=curve('M-22 -5 L117 -6 Q95 94 110 181 L131 215 L143 310 L153 517 H-30 Z')
      oil(c,trees,'#234472','#172f59','#315b8d',-20,-10,200,540,1.67,479+side)
      for(let i=0;i<98;i++){
        let x=r()*114,y=470*r()
        scuff(c,r,x,y,-7+r()*18,-110*r(),i%2?'#152d5a':'#3a6390',9,5)
      }
      for(let i=0;i<(side?6:11);i++){
        const x=79+r()*62,y=-46+r()*155
        scuff(c,r,x,y,8+(side?48:99)*r(),-24-r()*113,i%2?'#204178':'#173966',32,25)
      }
      for(let i=0;i<8;i++){
        const x=97+r()*51,y=42+r()*312
        scuff(c,r,x,y,-31+r()*14,149+81*r(),i%2?'#234b7c':'#143365',18,24)
      }
      c.restore()
    }
    const meadow=curve('M-23 329 Q176 390 292 439 Q478 505 683 415 Q834 338 996 292 L986 835 H-20Z')
    oil(c,meadow,'#729344','#375f42','#acb951',-28,304,1036,509,-1.19,386,1.15)
    for(let j=0;j<330;j++){
      const x=969*r(),y=403+430*r()+55*cos(x*.005+3.1)
      scuff(c,r,x,y,27*r()-6,-20-r()*27,j%5?'#305f42':'#bdc960',12,4)
    }
    const branch=curve('M985 104 Q879 82 774 72 L708 70 Q708 63 740 61 L706 30 L769 53 Q850 58 970 72Z')
    oil(c,branch,'#233e6b','#142f55','#38618b',700,26,296,124,.34,446)
    black(c,branch,2.5,'#162c50')
    scuff(c,r,707,32,89,36,'#1c3d65',8,11)
    // Contact shadows and a few bent grass blades indicate the bank behind the stall.
    for(let i=0;i<92;i++){
      const x=35+r()*76,y=491+r()*21
      mark(c,x,y,x+70+27*r(),y+1.4,'#1d5042bd',r()*5)
      const a=701+r()*135,b=495+r()*29
      mark(c,a,b,a+93+43*r(),b-1.4,'#214f46d1',r()*6)
    }
    for(let j=0;j<34;j++){
      const x=30+r()*844,y=521+13*r()
      scuff(c,r,x,y,9*r()-3,-17*r(),j%4?'#567f3b':'#e5ce59',6,4)
    }
  }
  const table=curve('M46 543 Q230 540 345 543 L711 546 L897 541 L989 681 L598 690 L-28 678Z')
  function stage(c){
    const r=rng(613)
    const edge=curve('M-31 670 L991 663 L984 731 L624 747 L211 734 L-27 727Z')
    oil(c,edge,'#aa5a28','#743623','#d6792b',-4,648,992,112,-.03,992)
    black(c,edge,4)
    oil(c,table,'#e6a638','#be6d29','#ffd272',-7,522,980,180,-.015,717)
    black(c,table,4.5,'#4c2a22')
    for(let j=0;j<97;j++){
      const x=38+r()*852,y=554+r()*117
      scuff(c,r,x,y,34+r()*73,-2+r()*3,j%3?'#ffcd6795':'#8744297b',7,4)
    }
    for(let j=0;j<2;j++){
      const y=581+j*52
      black(c,curve('M'+(17-26*j)+' '+y+' Q291 '+(y-5)+' 621 '+(y+4)+' L'+(922+34*j)+' '+(y-3)),2.2,'#7e451f')
      scuff(c,r,86,y+2,450,2,'#874329ae',4,25)
      scuff(c,r,645,y+6,200,-6,'#ffdd82',4,18)
    }
    for(let j=0;j<4;j++){
      let x=[42,242,776,919][j],y=[704,708,711,703][j]
      fill(c,ring(x,y,5,4),soot)
    }
    for(let s=0;s<2;s++){
      c.save()
      if(s)c.transform(-1,0,0,1,960,0)
      for(let j=0;j<46;j++){
        const x=188*r(),y=813+r()*17,rise=38+97*r()*(1-x/205)
        const a=x-44+r()*80
        const p=curve('M'+x+' '+y+' Q'+(x-23)+' '+(y-rise*.48)+' '+a+' '+(y-rise)+' Q'+(x+3)+' '+(y-rise*.64)+' '+(x+15)+' '+y)
        fill(c,p,j%3?'#134b43':'#183853')
        scuff(c,r,x+4,y,a-x-4,-rise,j%4?'#134b43':'#427753',7,6)
      }
      c.restore()
    }
    for(let i=0;i<54;i++){
      const x=265+227*r(),y=611+32*r()
      mark(c,x,y,x+66+105*r(),y+1.6,'#89481db5',2+r()*5)
    }
    // Central iron tripod and wooden foot. The two equal arms pivot in front of it.
    const pedestal=curve('M375 619 Q416 605 434 558 L446 505 Q456 473 482 471 Q507 470 514 507 Q534 597 585 619Z')
    oil(c,pedestal,'#27535b','#173849','#35847c',367,464,224,167,1.29,871)
    black(c,pedestal,5)
    const foot=curve('M373 600 L587 599 L603 617 L602 638 L361 638 L360 618Z')
    oil(c,foot,'#bc6525','#773d22','#efa541',339,590,289,53,.027,113)
    black(c,foot,4.5)
    scuff(c,r,362,617,240,1,'#62371e',6,19)
    for(let i=0;i<2;i++)fill(c,ring(380+201*i,625,4,4),soot)
  }
  const beamPath=curve('M-181 -12 Q-177 -20 -152 -18 L-46 -21 Q-9 -36 42 -22 L167 -16 Q181 -16 181 -2 Q184 13 164 17 L37 24 Q-1 30 -45 21 L-163 16 Q-187 14 -181 -12Z')
  function lever(c){
    oil(c,beamPath,'#b56424','#783c25','#eda234',-190,-34,379,66,.014,333,1.34)
    black(c,beamPath,4.3)
    const r=rng(798)
    for(let i=0;i<27;i++){
      const x=-171+r()*250,y=r()*30-16
      scuff(c,r,x,y,4+77*r(),1.75*r(),i%3?'#793923':'#f7a94b',6,4)
    }
    for(let j of [-169,169]){
      const p=ring(j,0,9,9)
      fill(c,p,'#f3be54');black(c,p,3.2)
    }
  }
  function basin(c){
    const neck=curve('M-15 28 Q-8 65 -12 137 Q-11 143 11 140 Q6 72 15 24Z')
    oil(c,neck,'#96502a','#682e20','#cb762f',-21,19,46,127,1.56,346)
    black(c,neck,3.4)
    const pan=curve('M-80 -2 Q-75 31 -39 42 Q-5 53 37 41 Q68 34 79 -3Z')
    oil(c,pan,blue,'#182b56','#2f7099',-86,-8,176,67,-.71,883)
    black(c,pan,4)
    const inner=ring(0,-1,80,15,.65)
    oil(c,inner,'#ffedbf','#eeb259','#faf3cf',-84,-21,171,42,-.04,687,.47)
    black(c,inner,3.25)
    const r=rng(227)
    scuff(c,r,-59,17,38,8,'#628c9b',4)
    scuff(c,r,32,24,31,-5,'#5a819b',4)
  }
  const discPath=ring(0,0,42,41,1.1)
  function medal(c){
    oil(c,discPath,red,'#a62126','#ff5d36',-50,-45,98,100,-.88,349,1.07)
    black(c,discPath,3.5)
    c.save();c.clip(discPath)
    const fold=curve('M-45 17 L-17 41 L-16 22 Z')
    fill(c,fold,'#ffe9ac');black(c,fold,2.5)
    scuff(c,rng(439),-28,-4,32,-24,'#f57447',11,7)
    c.restore()
  }
  const quills=curve('M-37 104 L-43 67 L-73 74 L-51 44 L-93 38 L-52 20 L-108 -12 L-48 -5 L-86 -74 L-27 -29 L-39 -112 L-2 -48 L29 -103 L22 -53 L66 -92 L49 -40 L83 -63 L61 -17 Q67 11 54 43 L72 61 L48 60 L55 97 L30 86 L23 109 L3 95 L-14 111 L-20 94 Z')
  function spike(c){
    oil(c,quills,orange,'#d34e0e','#ffa730',-112,-118,212,241,-1.27,868,1.14)
    black(c,quills,3.1)
    const r=rng(915)
    for(let tip of [[-108,-12,-50,12],[-86,-74,-34,-15],[-39,-112,-16,-23],[29,-103,9,-21],[66,-92,34,-25],[83,-63,50,-17]]){
      const [x,y,X,Y]=tip
      scuff(c,r,x,y,X-x,Y-y,orange,8,12)
      scuff(c,r,x,y,X-x,Y-y,'#ffb533',5,4)
      const u=.16+.13*r()
      mark(c,x+(X-x)*u,y+(Y-y)*u,x+(X-x)*.51,y+(Y-y)*.51,'#653019',1.36)
    }
    c.save();c.clip(quills)
    for(let j=0;j<26;j++){
      const x=-49+106*r(),y=32+53*r()
      mark(c,x,y,x+1.5,y+16*r(),j%2?'#a64818':'#ffb440',1.1)
    }
    c.restore()
  }
  const tassels=curve('M-86 212 Q-94 166 -89 108 Q-81 0 -50 -43 C-20 -104 56 -109 102 -80 Q155 -52 178 49 Q198 123 195 204 L183 198 L178 208 L166 202 Q160 153 145 97 L136 196 Q160 204 158 216 L128 211 Q134 224 127 224 L109 211 Q95 226 84 222 L98 196 L99 117 L89 180 Q56 186 2 181 L-1 115 L-6 197 Q19 205 17 216 L-12 211 Q-10 226 -18 225 L-32 211 Q-55 225 -57 219 L-41 196 L-36 105 Q-57 159 -60 209 L-67 203 L-74 211 L-80 206Z')
  function green(c){
    oil(c,tassels,leaf,'#215539','#66a049',-99,-113,313,356,-1.3,985,1.2)
    black(c,tassels,4.5)
    const r=rng(937)
    c.save();c.clip(tassels)
    for(let j=0;j<198;j++){
      const x=-87+r()*280,y=36+r()*186
      const u=(x-45)*.1
      scuff(c,r,x,y,u,31+r()*37,j%6===0?'#263e28':j%3?'#2f693b':'#75a248',6,5)
    }
    for(let j=0;j<82;j++){
      const x=-74+r()*232,y=-98+r()*231
      mark(c,x,y,x+(x-53)*.04,y+4+r()*23,j%4?'#6dbb5eaa':'#224633ae',.8+r()*2.1)
    }
    c.restore()
    for(let x of [-88,-41,1,101,147,182])scuff(c,r,x,109,(x-20)*.043,77,'#245736',9,7)
  }
  // Each pupil is aimed at the object in world space. Leaning never changes the gaze.
  function eye(c,x,y,r,target,blink,greenRim=false){
    const shell=ring(x,y,r,r+1,.65),rim=greenRim?'#183d29':soot
    fill(c,shell,ivory);black(c,shell,greenRim?4.2:3.15,rim)
    c.save();c.clip(shell)
    const u=target[0]-x,v=target[1]-y,d=max(hypot(u,v),49)
    const X=x+.62*r*u/d,Y=y+.62*r*v/d
    if(blink<.85)fill(c,ring(X,Y,r*.33,r*.35,.47),soot)
    if(blink>0){
      // The lower lid meets the upper at the same arc, including on the last closed exposure.
      for(const sign of [-1,1]){
        const y0=y+sign*(r+5)*(1-blink)
        const lid=new Path2D()
        lid.moveTo(x-r-4,y0)
        lid.quadraticCurveTo(x,y0+8,x+r+4,y0-1)
        lid.lineTo(x+r+5,y+sign*(r+5));lid.lineTo(x-r-5,y+sign*(r+5))
        fill(c,lid,greenRim?leaf:orange)
      }
      const edge=y-(r+5)*(1-blink)
      black(c,curve('M'+(x-r-3)+' '+edge+' q'+(r+3)+' 8 '+(r*2+6)+' -1'),3.1,soot)
    }
    c.restore()
  }
  function thorn(c,t,phase,coat,target){
    const [a,k,frown]=pose(t,[
      [0,-.055,1,1],[.72,-.055,1,1],[1.46,.08,.964,.6],[1.99,-.018,1.04,.8],
      [2.33,-.018,1.04,.8],[2.68,-.136,1.08,0],[2.95,.021,1.12,0],[3.32,.035,1.1,0],
      [3.54,.032,1.08,-.38],[3.76,-.03,1.075,-.38],[3.96,-.11,.99,1],[4.23,-.086,.94,1],[4.54,-.086,.94,1],[4.8,.084,.94,1],
      [5.08,-.126,1,1],[5.31,.199,.87,0],[5.54,.2,.87,0],[5.91,.08,.96,1],
      [6.28,.026,1,0],[6.66,.026,1,0],[7.13,-.076,1.078,-.28],[7.78,-.076,1.078,-.28],
      [8.35,-.01,1.041,0],[8.98,.096,.96,.85],[9.29,.103,.949,.85],
      [9.54,-.084,1.071,1],[9.78,-.084,1.071,1],[10.06,.18,.85,1],
      [10.38,.071,.967,1],[10.99,.158,.883,1]
    ])
    const s=1.34,w=s*(1+(1-k)*.39),h=s*k
    const cast=(x,y)=>[122+cos(a)*x*w-sin(a)*(y-106)*h,495+sin(a)*x*w+cos(a)*(y-106)*h]
    for(let x of [93,146]){
      const p=ring(x,496,19,10)
      fill(c,p,orange);black(c,p,3.4)
    }
    c.save();c.translate(122,495);c.rotate(a);c.scale(w,h);c.translate(0,-106)
    coat(c)
    grain(c,quills,phase,67,216,-88,-97,176,209,3,-8,'#ffa321bd')
    const nose=curve('M13 12 l2 10')
    black(c,nose,2.5)
    const pout=max(pulse(t,2.39,2.65,3.24,3.44),pulse(t,4.81,5.07,5.46,5.65))
    const mouth=cast(22+7*pout,31)
    if(pout>.34){
      fill(c,ring(22+7*pout,31,4.6*pout,6.4*pout,.37),soot)
      black(c,curve('M13 31 q1 6 5 7'),1.7,'#a34617')
    }else{
      const p=new Path2D()
      p.moveTo(13,32);p.quadraticCurveTo(22,38-14*frown,31,32)
      black(c,p,2.7)
    }
    c.restore()
    const blink=max(pulse(t,1.45,1.52,1.55,1.64),pulse(t,4.13,4.19,4.24,4.31),pulse(t,6.68,6.76,6.81,6.93),pulse(t,9.84,9.93,10.04,10.18))
    eye(c,...cast(-5,0),22,target,blink)
    eye(c,...cast(36,-8),21,target,blink)
    return mouth
  }
  const catcher=[
    [0,792,275],[.35,792,275],[.77,769,262],[1.07,731,281],[1.33,731,281],
    [1.64,764,278],[2.1,818,326],[2.98,818,326],[3.62,835,357],[4.15,817,305],
    [4.52,812,301],[5.42,812,301],[5.92,838,322],[6.28,796,296],[6.43,812,318],
    [6.91,819,297],[7.5,819,297],[8.32,824,311],[9.33,824,311],[9.85,833,333],
    [10.35,821,294],[10.83,817,300]
  ]
  function watcher(c,t,phase,coat,target,x,y){
    const shear=(810-x)/(519-y),stretch=(519-y-66)/159
    // Keep the fringe planted behind the table as the head dips.
    c.save();c.translate(x,y);c.transform(1,0,shear,1,0,0)
    c.drawImage(coat.image,0,0,465,270,-102,-114,310,180)
    c.drawImage(coat.image,0,268.5,465,256.5,-102,65,310,171*stretch)
    grain(c,tassels,phase,213,294,-91,-96,292,160,-2,12,'#6ca448b3')
    c.translate(0,66);c.scale(1,stretch);c.translate(0,-66)
    grain(c,tassels,phase,135,123,-88,67,271,137,-2,12,'#6ca448b3')
    c.restore()
    const tilt=pose(t,[[0,-6],[.98,-15],[1.5,-14],[2.2,0],[3.19,0],[3.84,15],[4.3,-4],[5.51,-4],[6.27,-18],[6.68,0],[8,5],[8.71,-9],[10.1,-9],[10.61,2]])[0]
    let shut=max(pulse(t,1.22,1.29,1.34,1.42),pulse(t,4.15,4.23,4.29,4.41),pulse(t,6.21,6.28,6.33,6.42))
    for(const i of [0,1]){
      const u=x+(i?65:-1)-87*shear,v=y-79
      const X=u+tilt+(i?9:-5),Y=y-(i?150:146)
      mark(c,u,v,X,Y,'#193c2b',13)
      mark(c,u+1,v,X+1,Y,leaf,8.5)
      scuff(c,rng(191+i),u,v,X-u,Y-v,'#58944c',5,9)
      eye(c,X,Y,i?24:25,target,shut,true)
    }
  }
  function fangs(c,t,x,y){
    const open=max(pulse(t,.97,1.16,1.36,1.65),pulse(t,5.98,6.22,6.26,6.36))
    const pleased=step(t,6.35,6.91)
    c.save();c.translate(x,y)
    const p=new Path2D()
    p.moveTo(-53,-7-17*pleased)
    p.quadraticCurveTo(-11,-30+13*pleased,29,-18)
    p.quadraticCurveTo(48,-17,69,-11-16*pleased)
    black(c,p,4.9)
    for(let i of [-1,1]){
      c.save();c.translate(i*23,-18+5*pleased)
      const tooth=new Path2D()
      tooth.moveTo(-9,0);tooth.lineTo(10,-1);tooth.lineTo(i*(open*10-5),25);tooth.closePath()
      fill(c,tooth,ivory);black(c,tooth,2)
      scuff(c,rng(i+7),-4,2,6,8,'#edd398',4,3)
      c.restore()
    }
    c.restore()
  }
  // Rise is signed. The pan posts translate with their pins and remain vertical.
  const rise=[
    [0,60],[1.32,60],[1.65,-9],[1.83,3],[2.03,0],[3.27,0],[3.65,74],
    [3.82,58],[4.03,65],[5.5,65],[5.86,-8],[6.04,3],[6.23,0],
    [8.95,0],[9.08,16],[9.22,9],[9.38,13],[9.61,-3],[9.74,0],
    [10.02,84],[10.14,75],[10.27,81],[10.4,79]
  ]
  function weigh(t){
    const [dy]=pose(t,rise),dx=Math.sqrt(169**2-dy**2)
    return {a:-Math.asin(dy/169),L:[480-dx,375+dy],R:[480+dx,375-dy]}
  }
  // A light paper crown rides on the long needle behind the balance.
  // The rack has some slack: the pans move first and the winner is declared a beat later.
  const armLength=319
  function winner(t){
    const [x,wobble]=pose(t,[
      [0,124,0],[1.4,124,0],[1.78,-14,-.16],[1.93,5,.06],[2.07,0,0],
      [3.39,0,0],[3.81,160,.15],[3.95,148,-.08],[4.08,155,0],
      [5.58,155,0],[5.98,-10,-.13],[6.14,4,.03],[6.26,0,0],
      [9.03,0,0],[9.2,23,.05],[9.43,15,0],[9.73,-3,-.07],
      [9.82,0,0],[10.14,161,.19],[10.3,142,-.1],[10.48,150,.05],[10.63,150,0]
    ])
    const theta=Math.asin(x/armLength),y=506-armLength*cos(theta)
    return [480+x,y,theta,wobble]
  }
  function needle(c){
    const stick=curve('M-9 0 Q-6 -190 -5 -318 L5 -318 L7 0Z')
    oil(c,stick,'#448589','#1f5460','#92b493',-10,-326,22,336,1.58,631)
    black(c,stick,2.3,'#303634')
    scuff(c,rng(713),-2,-310,1,253,'#a3c2a3',4,14)
  }
  function paperCrown(c){
    const cut=curve('M-29 -4 L-40 -53 L-15 -34 L-2 -67 L14 -36 L40 -56 L29 -5 Q-2 1 -29 -4Z')
    oil(c,cut,'#ffcd13','#ed8e09','#ffe73c',-47,-68,94,75,-1.02,981,.89)
    black(c,cut,4.4)
    const rim=curve('M-33 -18 Q-4 -14 33 -19 L29 -5 Q-3 1 -29 -4Z')
    oil(c,rim,'#ffa616','#d7790a','#ffd639',-35,-23,73,21,-.04,721,.65)
    black(c,rim,2.6)
    const jewel=curve('M-7 -29 L0 -40 L7 -29 L-1 -21 Z')
    fill(c,jewel,red);black(c,jewel,1.8)
  }
  function indicator(c,A,pole,crown){
    const [x,y,angle,wobble]=A
    c.save();c.translate(480,506);c.rotate(angle);pole(c);c.restore()
    c.save();c.translate(x,y);c.rotate(wobble)
    crown(c)
    const hub=ring(0,0,8,8,.55)
    fill(c,hub,'#e79b36');black(c,hub,2.8)
    fill(c,ring(0,0,2.8,2.8,.3),soot)
    c.restore()
  }
  // One curl is the hook, the far end is the foot. The hook catches the twig,
  // then wriggles free. Both ends still use the same path on the downward strike.
  function curl(t,x,y,R,L){
    const [rx,ry]=R,[lx,ly]=L
    if(t<1.32){
      const u=step(t,1.1,1.32)
      return [interp(x+20,rx+60,u),interp(y+4,ry-2,u*u),-.09*(1-u),0]
    }
    if(t<=3.27){
      const u=step(t,3.09,3.27)
      return [rx+60+6*u,ry-2,.22*u,0]
    }
    if(t<3.87){
      let u=(t-3.27)/.6
      const [x0,y0]=weigh(3.27).R
      const a=interp(.22,.61,step(t,3.48,3.87))
      const x1=715+94*cos(.61)-29*sin(.61),y1=62+94*sin(.61)+29*cos(.61)
      return [interp(x0+66,x1,u)+34*sin(u*PI),interp(y0-2,y1,u)-67*sin(u*PI),a,.48*sin(u*PI)]
    }
    if(t<7.85){
      const [a]=pose(t,[[3.87,.61],[4.13,1.71],[4.39,1.27],[4.64,1.49],[4.98,1.41],[7.34,1.41],[7.49,1.72],[7.62,1.48],[7.85,1.93]])
      return [715+94*cos(a)-29*sin(a),62+94*sin(a)+29*cos(a),a,0]
    }
    if(t<8.95){
      const u=(t-7.85)/1.1
      const a=interp(1.93,.0,step(u,0,.71))-.21*sin(u*2*PI)
      const x0=715+94*cos(1.93)-29*sin(1.93),y0=62+94*sin(1.93)+29*cos(1.93)
      const X=interp(x0,365,step(u,.1,.77))+14*sin(u*PI)
      const Y=interp(y0,96,step(u,.2,.55))+277*step(u,.55,1)+9*sin(4*PI*u)
      return [X,Y,a,.37*sin(6*PI*u)]
    }
    const [a,h,squeeze]=pose(t,[
      [8.95,0,0,0],[9.13,.21,0,.13],[9.34,.96,0,.46],[9.39,1.17,0,.19],
      [9.6,1.24,66,-.05],[9.74,1.24,0,0],[9.9,.28,0,.43],[10.02,.01,0,.76],
      [10.22,.61,0,.25],[10.45,.31,0,.4],[10.73,.86,0,.32],[10.9,.79,0,.34]
    ])
    return [lx+54-28*step(t,9.04,9.34),ly-2-h,a,squeeze]
  }
  function hair(c,t,pos,phase){
    const [x,y,a,coil]=pos
    c.save();c.translate(x,y);c.rotate(a)
    const p=new Path2D()
    const s=1-.39*coil
    p.moveTo(0,0)
    p.bezierCurveTo(-21+17*coil,-37-12*coil,-52*s,-9+30*coil,-69*s,-5)
    p.bezierCurveTo(-111*s,7-26*coil,-113*s,-39,-94*s,-39)
    p.bezierCurveTo(-78*s,-40,-79*s,-23,-91*s,-26)
    c.strokeStyle='#231c20';c.lineWidth=8.2;c.stroke(p)
    c.translate(1.4,.4);c.lineWidth=2.45;c.setLineDash([5,9,2.5,4,6,8]);c.strokeStyle='#463234';c.stroke(p);c.setLineDash([])
    scuff(c,rng(995+phase),-9,-11,18,17,soot,6,6)
    c.restore()
  }
  function paper(t,L,x,y){
    const [X,Y]=L
    if(t<=5.5){
      const u=step(t,5.32,5.5)
      return [X+u*37,Y-14-13*u,-.08-.48*u,.42+.21*u]
    }
    if(t<6.28){
      const u=(t-5.5)/.78,[x0,y0]=weigh(5.5).L
      return [interp(x0+37,796,u),interp(y0-27,326,u)-128*sin(u*PI),-.56+6.84*u,.63+.37*u-.53*sin(PI*u)**2]
    }
    const [a]=pose(t,[[6.28,0],[6.4,-.21],[6.59,.1],[6.82,-.05],[7.13,0],[9.7,0],[10.12,.12],[10.4,-.044],[10.73,0]])
    return [x-sin(a)*30,y+30*cos(a),a,1]
  }
  function puff(c,t,mouth,first){
    const [x,y]=mouth
    const start=first?2.76:5.16,d=first?.67:.36,L=first?487:135
    for(let i=0;i<6;i++){
      let z=(t-start-i*.026)/d
      if(z<0||z>1)continue
      const p=new Path2D(),from=max(0,2.06*z-1.06),to=min(1,2.05*z)
      const r=rng(247+i)
      for(let j=0;j<=29;j++){
        const u=interp(from,to,j/29)
        const v=max(0,(u-.032)/.968)
        const rise=first?(y-353)*u+134*(1-(1-v)**9)*(1-v)**2.15:15*sin(u*PI)-15*u
        const X=x+8+L*u,Y=y+(i-2.5)*(1+u*5)-rise+3*sin(PI*(u*4+i*.4))
        p.lineTo(X,Y+r()-.5)
      }
      c.save()
      c.globalAlpha=min(1,(1-z)*6,z*7)*.88
      c.lineWidth=i%2?3.7:2.6
      c.strokeStyle=i%2?'#fff9d6':'#518f96'
      c.setLineDash([25,8,29,7,9,5]);c.stroke(p)
      c.restore()
    }
  }
  function make(){
    const bg=plate(0,0,960,800,grove),deck=plate(0,524,960,276,stage)
    const spikeCoat=plate(-116,-122,216,244,spike),greenCoat=plate(-102,-114,310,350,green)
    const pan=plate(-90,-25,180,180,basin),rail=plate(-196,-42,392,84,lever),coin=plate(-50,-50,100,100,medal)
    const pole=plate(-16,-325,32,332,needle),crown=plate(-48,-76,96,88,paperCrown)
    const pin=plate(-32,-32,64,64,c=>{
      const pin=ring(0,0,22,21)
      oil(c,pin,'#ffbb38','#c6752b','#ffe574',-28,-27,54,56,-1,177)
      black(c,pin,4)
      fill(c,ring(0,0,7,7),soot)
    })
    return (c,t)=>{
      t=min(12,max(0,t))
      const phase=Math.floor(t*8)%7,{a,L,R}=weigh(t),[x,y]=pose(t,catcher)
      const H=curl(t,x,y,R,L),D=paper(t,L,x,y),A=winner(t),title=[A[0],A[1]-43]
      const hook=[H[0]-57*cos(H[2])+18*sin(H[2]),H[1]-57*sin(H[2])-18*cos(H[2])]
      const aim=(...keys)=>pose(t,keys.map(([t,p])=>[t,p[0],p[1]]))
      const orangeLook=aim([0,hook],[1.41,hook],[1.6,title],[2.03,title],[2.21,hook],[3.49,hook],[3.65,title],[4.53,title],[4.68,D],
        [6.1,D],[6.38,title],[7.43,title],[7.61,hook],[9.92,hook],[10.16,title],[10.63,title],[10.9,hook])
      const greenLook=aim([0,R],[1.27,R],[1.57,title],[1.93,title],[2.15,[160,368]],[2.95,[160,368]],[3.19,hook],[3.79,hook],
        [3.97,title],[4.66,title],[4.84,D],[7.13,D],[7.29,[160,362]],[7.61,[160,362]],[7.88,hook],[9.94,hook],[10.16,title],[10.66,title],[10.85,[160,362]])
      c.save();c.lineCap=c.lineJoin='round'
      bg(c)
      const mouth=thorn(c,t,phase,spikeCoat,orangeLook)
      watcher(c,t,phase,greenCoat,greenLook,x,y)
      deck(c)
      grain(c,table,phase,537,133,50,555,828,108,18,-.9,'#f6c067ac')
      indicator(c,A,pole,crown)
      for(const [u,v] of [L,R]){
        c.save();c.translate(u,v);pan(c);c.restore()
      }
      c.save();c.translate(480,506);c.rotate(a);rail(c)
      grain(c,beamPath,phase,28,58,-169,-16,338,32,10,1,'#f6a64896')
      c.restore()
      c.save();c.translate(480,506);pin(c);c.restore()
      if(t>2.74&&t<3.65)puff(c,t,mouth,true)
      if(t>5.14&&t<5.79)puff(c,t,mouth,false)
      hair(c,t,H,phase)
      c.save();c.translate(D[0],D[1]);c.rotate(D[2]);c.scale(1,D[3]);coin(c)
      grain(c,discPath,phase,82,38,-40,-40,80,80,4,-5,'#f58c4c9c')
      c.restore()
      fangs(c,t,x,y)
      c.restore()
    }
  }
  return {make}
})()

;
// 失物坡晚班 | Local Foley. No clock runs independently of the picture.
const LostAudio=(()=>{
  'use strict'
  const rate=24000, tau=Math.PI*2
  // Time on the individual strip, action, and a small L/R offset.
  const sheets=new Map([
    ['open', [[.04,'raise'],[1.30,'peep']]],
    ['ice', [
      [.84,'peek',-.2],[2.57,'stand',-.17],[3.39,'turn',-.16],
      [4.34,'peep',.21],[5.61,'duck',.21],[6.50,'stick',.22],[7.48,'drop',.2],
      [8.94,'deflate',-.11],[9.12,'step',-.15],[9.32,'tip',.23],[10.53,'heads']
    ]],
    ['sock', [
      [1.36,'red',-.16],[3.78,'jump',.28],[4.60,'rope'],[4.98,'stretch'],
      [6.43,'hook',-.15],[7.21,'pin',-.16],[8.25,'slip',.07],[8.65,'spring',.25],
      [9.07,'spike',.16],[9.70,'cap',.17],[10.29,'glance',-.16],[10.69,'turn',.18]
    ]],
    ['scale', [
      [.45,'lean',.27],[1.10,'teeth',.25],[1.32,'level',.14],
      [2.43,'inhale',.22],[2.77,'blow',.08],[3.3,'tilt'],[3.87,'twig',.32],
      [4.81,'breath',.21],[5.16,'puff',.08],[5.50,'fly'],[6.28,'bite',.23],
      [7.35,'twiggle',.31],[7.84,'spiral'],[8.95,'touch',-.13],[9.39,'lift',-.14],
      [9.75,'fall',-.13],[10.03,'strike',-.07],[10.30,'settle']
    ]],
    ['close', [
      [.85,'clock',.25],[1.36,'arrive',-.33],[3.6,'retreat'],[4.45,'lower'],
      [6.02,'trail',.15],[6.29,'out',-.16],[6.58,'walker',.13],[6.92,'foot',-.18],
      [7.21,'trail',.09],[7.5,'night'],[7.59,'walker',.07],[7.93,'out',-.23],
      [8.22,'foot',-.24]
    ]]
  ])
  const buttons=new Set(['tear','flip','match','slide','clock'])

  // Short, reusable mono performances. Their envelopes and grain are fixed
  // to the gesture, so replaying the strip also reproduces the same take.
  function render(ctx,key){
    let seed=117
    for(const ch of key)seed=(Math.imul(seed,31)+ch.charCodeAt(0))>>>0
    const rand=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296
    const between=(l,h)=>l+(h-l)*rand()
    let x,peak
    function take(seconds,level){ x=new Float32Array(Math.ceil(seconds*rate));peak=level }
    // Pressure against a grain. Passband, pressure crest, release and roughness.
    function rub(t,d,l,h,v,tip=.34,tail=1.64,grit=.2){
      const start=Math.round(t*rate),n=Math.min(x.length-start,Math.ceil(d*rate))
      const a=1-Math.exp(-tau*l/rate),b=1-Math.exp(-tau*h/rate)
      const acc=1.5*Math.sqrt(900/Math.max(200,h-l))
      let slow=0,fast=0,cut=0,last=0,pressure=1,goal=1
      for(let i=0;i<n;i++){
        const z=2*rand()-1,u=i/n
        slow+=a*(z-slow);fast+=b*(z-fast)
        cut+=b*(fast-slow-cut);last+=a*(cut-last)
        if(i%83===0)goal=1+grit*(2*rand()-1)
        pressure+=.026*(goal-pressure)
        const env=u<tip?u/tip:Math.pow((1-u)/(1-tip),tail)
        x[i+start]+=acc*v*pressure*env*(cut-last)
      }
    }
    // A resonating solid or a small pocket of air, never sustained.
    function mode(t,d,hz,end,v,bend=.012){
      const start=Math.round(t*rate),n=Math.min(x.length-start,Math.ceil(6*d*rate))
      const a=Math.exp(-1/(d*rate)),b=Math.exp(-1/(bend*rate))
      let amplitude=v,phase=0,delta=hz-end
      for(let i=0;i<n;i++){
        x[i+start]+=Math.sin(phase)*amplitude*Math.min(1,i/12,(n-i)/72)
        amplitude*=a;phase+=tau*(end+delta)/rate;delta*=b
      }
    }
    function wood(t,v,q=1){
      rub(t,.023,720,5800,v*1.03,.054,2.5)
      rub(t,.065,130,1270,v*.76,.053,2.7)
      mode(t,.023,276*q,207*q,v*.35)
      mode(t+.001,.016,470*q,453*q,v*.246)
      mode(t+.002,.008,1036*q,994*q,v*.14)
      mode(t+.002,.011,1637*q,1594*q,v*.11)
      mode(t+.003,.018,732*q,637*q,v*.13)
    }
    function cloth(t,d,v){
      const edge=between(.12,.52),lo=between(110,250)
      rub(t,d,lo,between(749,1220),v*.79,edge,1.42,.55)
      rub(t+.12*d,.86*d,1320,4950,v*.23,.57,1.8,.61)
      for(let k=0;k<15;k++){
        const u=between(.03,.79)
        rub(t+d*u,between(.007,.029),between(460,890),between(1700,6490),
            v*between(.04,.43),.13,2.21,.3)
      }
      for(let k=0;k<8;k++){
        let u=between(.03,.77)
        rub(t+d*u,between(.085,.21)*d,between(310,880),between(1480,2790),
            v*between(.13,.53),between(.12,.36),1.67,.6)
      }
    }
    function sheet(t,d,v){
      rub(t,d,285,2260,v,.58,1.8,.37)
      rub(t+.05*d,d*.8,1840,6610,v*.66,.69,1.72,.46)
      for(let i=0;i<23;i++){
        const u=(i+rand())/26
        rub(t+u*d,between(.033,.139)*d,between(680,2570),between(3320,7830),
            v*between(.33,1.21)*Math.sin(u*Math.PI),.134,2.1)
      }
      rub(t+.795*d,.148*d,210,2180,.96*v,.072,2.8)
      mode(t+.80*d,.014,382,144,.31*v)
    }
    function air(t,d,v,tip=.32){
      rub(t,d,87,746,.8*v,tip,1.45,.21)
      rub(t,.96*d,427,2100,.5*v,tip,1.42,.3)
      rub(t+.045*d,.95*d,1220,3260,.19*v,Math.min(.92,tip+.085))
    }
    function step(t,v,h){
      rub(t,.109,137,920,v,.132,2.2,.34)
      mode(t,.024,h,95,v*.37,.015)
      for(let i=0;i<7;i++)rub(t+between(.007,.082),between(.019,.059),714,3410,between(.07,.3)*v,.11)
      rub(t+.03,.121,352,1840,v*.32,.15,2.5,.65)
    }
    function string(t,d,hz,end,v){
      // Twisted fibres rub against one another as the string tightens.
      for(const [ratio,w] of [[1,.38],[2.04,.098],[3.19,.082],[5.26,.055]])
        mode(t,.62*d/ratio**.54,hz*ratio,end*ratio,w*v,d*.75)
      rub(t,.061,440,3700,v*.76,.07,2.38)
      rub(t+.01,d*2.28,196,1550,v*.61,.14,1.45,.69)
      for(let i=0;i<14;i++){
        const u=(i+rand())/15
        const f=(hz*(1-u)+end*u)*between(2.9,3.6)
        mode(t+u*d*2,.008,f,f*.9,v*between(.031,.103)*(1-u))
      }
    }
    function tin(t,v,pitch=1){
      rub(t,.021,1420,7010,v,.031,2.17)
      mode(t,.038,805*pitch,786*pitch,.22*v)
      mode(t+.001,.069,1760*pitch,1718*pitch,.175*v)
      mode(t+.001,.043,2947*pitch,2926*pitch,.083*v)
    }
    function hinge(t,d,v,q=1){
      rub(t,d,215,1040,v,.36,1.41,.34)
      for(let i=0;i<14;i++){
        const u=(i+rand())/16,f=q*(460+105*Math.sin(u*5))
        mode(t+d*u,.017,f,f*.91,between(.065,.165)*v*Math.sin(Math.PI*u))
        rub(t+d*u,.079,812,3120,between(.054,.21)*v,.27)
      }
      wood(t+d*.82,v*.66,1.07*q)
      tin(t+d*.89,v*.45,q)
    }
    function roll(up){
      const d=up?1.02:1.13
      rub(.005,d,108,661,.75,.47,1.23,.4)
      rub(.043,d-.084,410,2300,.37,.47,1.32,.5)
      for(let i=0;i<11;i++){
        const u=(i+.12*rand())/11,w=.04+.925*(Math.acos(1-2*u)/Math.PI)
        const pitch=up?.73+.43*w:1.14-.48*w
        wood(d*w,between(.31,.62),pitch)
        rub(d*w+.009,.071,623,2120,.32,.17)
      }
      wood(d,1.15,up?.83:.65);wood(d+.038,.42,.96)
      mode(d,.036,178,97,.37)
      tin(d+.026,.43,.71)
    }
    switch(key){
      // Counter controls and torn tickets.
      case 'tear':
        take(.47,.20)
        sheet(0,.161,.45)
        rub(.039,.283,920,4890,.75,.19,1.11,.45)
        for(let i=0;i<39;i++){
          const u=(i+rand())/40,t=.038+.279*u**.84
          rub(t,between(.006,.024),between(550,1990),between(2870,7460),
              between(.49,1.43),.09,2.31)
          if(i%3===0)mode(t,.004,between(510,835),310,.24)
        }
        rub(.317,.048,393,3571,1.11,.07);sheet(.315,.127,.53)
        break
      case 'flip':take(.313,.15);sheet(.003,.234,1);rub(.179,.101,515,3320,.7,.12);break
      case 'match':take(.316,.19);sheet(.001,.124,.48);wood(.09,.86,1.3);wood(.123,.45,1.58);break
      case 'slide':
        take(.535,.19);wood(.001,.51,.96)
        hinge(.032,.394,.68,.82);wood(.385,.95,.75);wood(.408,.25,1.2);break
      case 'clock':
        take(1.18,.215)
        wood(.002,.43,1.25);tin(.018,.45,1.17)
        for(const [hz,amp,d] of [[761,.37,.189],[1216,.17,.155],[1718,.19,.213],
                                [2253,.091,.072],[3332,.054,.057]])
          mode(.019,d,hz*1.002,hz,amp)
        break
      case 'raise':take(1.35,.185);roll(true);break
      case 'lower':take(1.48,.20);roll(false);break
      // An ice pop, then a second face where the stick used to be.
      case 'peek':take(.42,.087);cloth(0,.352,1);rub(.193,.137,317,2580,.69,.23);break
      case 'stand':take(.52,.117);cloth(0,.381,1);step(.226,.66,212);break
      case 'turn':take(.217,.066);cloth(.002,.191,1);break
      case 'peep':take(.318,.082);cloth(.003,.253,1);cloth(.112,.186,.46);break
      case 'duck':take(.51,.113);cloth(0,.411,1);wood(.274,.33,.67);break
      case 'stick':take(.328,.208);wood(.001,1,1.26);wood(.046,.27,1.47);mode(.003,.037,621,553,.24);break
      case 'drop':
        take(.255,.15)
        rub(.001,.069,215,1375,.61,.16)
        mode(.003,.022,586,1490,.79,.033)
        mode(.004,.015,958,2443,.18,.023)
        mode(.024,.026,288,475,.12)
        rub(.032,.128,750,2030,.18,.26)
        break
      case 'deflate':take(.42,.112);air(.002,.342,.63,.2);cloth(.029,.284,.44);break
      case 'step':take(.247,.128);step(.001,.6,218);wood(.005,.51,.98);break
      case 'tip':take(.214,.13);step(.001,.4,266);wood(.006,.75,1.26);break
      case 'heads':
        take(.343,.178);cloth(0,.137,.53)
        mode(.004,.031,385,152,.46);mode(.001,.018,737,557,.16)
        rub(.003,.063,183,1640,.87,.086,2.2);cloth(.068,.229,.21);break
      // Clothesline. The elastic goes low under weight and pitches up on release.
      case 'red':take(.395,.143);step(.001,.94,236);cloth(.049,.251,.28);break
      case 'jump':take(.463,.149);wood(.001,.74,.82);cloth(.015,.28,.63);air(.058,.384,.35);break
      case 'rope':take(.511,.172);step(.001,.73,242);string(.009,.11,308,158,.86);break
      case 'stretch':take(.53,.101);string(.002,.114,164,197,.59);cloth(.003,.368,.71);break
      case 'hook':take(.421,.109);cloth(.001,.341,.74);rub(.036,.09,1240,4120,.66,.071);break
      case 'pin':
        take(.446,.184);wood(.001,.86,1.77);wood(.021,.35,1.98)
        tin(.006,.26,1.65);cloth(.048,.316,.57);string(.009,.083,213,285,.41);break
      case 'slip':take(.471,.128);cloth(.001,.282,1);string(.013,.124,191,284,.32);air(.118,.319,.35);break
      case 'spring':
        take(.598,.171);wood(.001,.84,1.68);string(.006,.111,362,203,.78)
        cloth(.047,.269,.77);air(.172,.379,.28);break
      case 'spike':take(.447,.194);step(.003,1.15,187);step(.143,.34,201);break
      case 'cap':take(.414,.164);cloth(.002,.319,.62);step(.014,.73,265);rub(.011,.041,703,3690,.45,.16);break
      case 'glance':take(.244,.053);cloth(.001,.232,.76);break
      // Balance. A faintly metallic dish, a dry wooden base, a very light curl.
      case 'lean':take(.32,.092);cloth(0,.293,.82);break
      case 'teeth':take(.169,.093);wood(.001,.72,2.11);rub(.009,.078,1380,5560,.45,.23);break
      case 'level':
        take(.87,.123);tin(.002,.29,1.04);rub(.003,.12,1230,3690,.41,.11)
        hinge(.065,.565,.51,.92);wood(.598,.29,1.11);break
      case 'inhale':take(.313,.096);air(.002,.291,.89,.76);break
      case 'blow':take(.606,.153);air(0,.575,.85,.28);air(.094,.456,.75,.56);break
      case 'tilt':take(.792,.135);hinge(.001,.607,.83,.79);wood(.562,.33,1.14);break
      case 'twig':take(.291,.091);wood(0,.61,1.85);rub(.012,.231,1270,5720,.81,.18);break
      case 'breath':take(.317,.113);air(.001,.309,1,.71);break
      case 'puff':take(.39,.16);air(0,.346,1,.15);rub(.003,.189,499,3160,.65,.21);break
      case 'fly':
        take(.82,.175);sheet(.003,.303,.73);sheet(.257,.244,.6);sheet(.553,.211,.45)
        hinge(.02,.598,.56,1.18);break
      case 'bite':take(.336,.154);wood(.001,.71,1.88);sheet(.003,.179,.63);sheet(.132,.171,.32);break
      case 'twiggle':take(.402,.079);rub(.001,.226,1070,4210,.72,.29);cloth(.126,.25,.53);break
      case 'spiral':
        take(1.14,.084)
        air(0,.449,.69,.37);air(.337,.456,.53,.48);air(.676,.406,.48,.57)
        rub(.098,.923,1702,3860,.19,.43,1.74,.53);break
      case 'touch':take(.336,.071);tin(.001,.24,.86);rub(.005,.213,1150,3770,.45,.26);break
      case 'lift':take(.366,.111);tin(.003,.34,1.02);air(.003,.3,.59);break
      case 'fall':take(.299,.139);air(.002,.285,.96,.79);break
      case 'strike':
        take(.69,.278);wood(.002,1.15,.58);tin(.004,.85,.72)
        mode(.004,.049,182,98,.61);wood(.029,.59,.97)
        tin(.06,.38,1.07);wood(.111,.33,.78);wood(.179,.16,1.21);break
      case 'settle':take(.48,.127);wood(.001,.56,.79);tin(.015,.31,.96);wood(.092,.19,1.11);break
      // Outside after closing: two uneven gaits and a single quiet gust.
      case 'arrive':take(1.04,.103);cloth(.001,.526,.75);cloth(.484,.421,.59);step(.617,.46,225);break
      case 'retreat':take(.952,.103);cloth(.001,.582,.78);cloth(.315,.553,.66);step(.76,.32,161);break
      case 'trail':take(.258,.094);step(.001,.71,177);cloth(.014,.222,.23);break
      case 'out':take(.221,.079);step(.001,.52,267);break
      case 'walker':take(.273,.088);step(.001,.74,185);cloth(.023,.211,.147);break
      case 'foot':take(.282,.068);step(.001,.67,230);rub(.042,.218,785,2670,.23,.19);break
      case 'night':
        take(2.11,.063);air(.001,2.059,.64,.48)
        rub(.062,1.92,112,367,.4,.38,1.72,.037)
        for(let i=0;i<14;i++)rub(between(.164,1.51),between(.128,.374),between(715,1730),
                                   between(2400,4640),between(.044,.14),between(.22,.74))
        break
      default:return null
    }
    let top=0
    for(let i=x.length-1;i>=0;i--){
      if(i>880)x[i]+=.037*x[i-880]
      if(i>481)x[i]+=.061*x[i-481]
      if(i>263)x[i]+=.072*x[i-263]
      x[i]*=Math.min(1,i/10,(x.length-1-i)/336)
      top=Math.max(top,Math.abs(x[i]))
    }
    const buffer=ctx.createBuffer(1,x.length,rate),data=buffer.getChannelData(0)
    const gain=1.39*peak/Math.tanh(1.46)
    for(let i=0;i<x.length;i++)data[i]=gain*Math.tanh(1.46*x[i]/top)
    return buffer
  }

  function make(){
    const cache=new Map(),voices=new Set()
    let ctx=null,bus=null,closed=false,enabled=false,clip='',revision=0
    function discard(v){
      voices.delete(v);v.src.onended=null
      v.src.disconnect();v.env.disconnect()
      if(v.pan)v.pan.disconnect()
    }
    function silence(){
      enabled=false;revision++;clip=''
      if(bus)bus.gain.value=0
      for(const v of voices){
        try{v.src.stop()}catch{}
        discard(v)
      }
    }
    function close(){
      if(closed)return
      closed=true;silence()
      if(bus)bus.disconnect()
      try{if(ctx&&ctx.state!=='closed')ctx.close().catch(()=>{})}catch{}
      cache.clear();ctx=bus=null
    }
    function enable(on){
      if(closed)return false
      if(!on){silence();return false}
      try{
        if(!ctx){
          const Context=globalThis.AudioContext||globalThis.webkitAudioContext
          if(!Context)return false
          ctx=new Context()
          bus=ctx.createGain();bus.connect(ctx.destination)
        }
        if(ctx.state==='closed'){silence();return false}
        const id=++revision
        if(ctx.state==='suspended'||ctx.state==='interrupted'){
          const p=ctx.resume()
          if(p&&p.catch)p.catch(()=>{if(id===revision)silence()})
        }
        bus.gain.value=.88;enabled=true;return true
      }catch{silence();return false}
    }
    function retire(v){
      if(v.ending)return
      const now=ctx.currentTime
      v.ending=true
      v.env.gain.setValueAtTime(1,now)
      v.env.gain.linearRampToValueAtTime(0,now+.007)
      v.src.stop(now+.008)
    }
    function sound(key,position=0,scene=false){
      if(!enabled||!ctx||ctx.state==='closed')return false
      try{
        for(const v of voices){
          if(v.ending||v.key!==key||v.scene!==scene)continue
          if(ctx.currentTime-v.start<.068)return false
          retire(v)
        }
        if(!cache.has(key))cache.set(key,render(ctx,key))
        const buffer=cache.get(key)
        if(!buffer)return false
        // Bound overlapping taps even when a pointer is drummed across the controls.
        let active=0
        for(const v of voices)if(!v.ending)active++
        if(active>=4)return false
        const src=ctx.createBufferSource(),env=ctx.createGain()
        const pan=ctx.createStereoPanner?ctx.createStereoPanner():null
        src.buffer=buffer;src.connect(env)
        if(pan){pan.pan.value=position;env.connect(pan);pan.connect(bus)}
        else env.connect(bus)
        const start=ctx.currentTime
        const v={src,env,pan,key,scene,start,ending:false}
        src.onended=()=>discard(v)
        voices.add(v);src.start(start);return true
      }catch{silence();return false}
    }
    function play(key){return buttons.has(key)&&sound(key)}
    function cue(name,prev,t){
      if(!enabled||!Number.isFinite(prev)||!Number.isFinite(t))return false
      const jump=t<prev||t-prev>.350000000001
      if(clip!==name||jump){
        for(const v of voices)if(v.scene)retire(v)
        clip=name
      }
      const row=sheets.get(name)
      if(!row||jump||t===prev)return false
      let played=false
      for(const [point,key,pos] of row){
        if(point>t)break
        if(prev<point&&sound(key,pos,true))played=true
      }
      return played
    }
    return {enable,play,cue,close,get enabled(){return enabled}}
  }
  return {make}
})()


;
/* Front desk copies. Each odd pairing is an episode, not a failed attempt. */
const LostTales=(()=>{
 const actors=[23,13,5,24],objects=['橘子棒冰','一只蓝袜','一根黑毛','下班时间']
 const films=['ice','sock','scale','close'],lengths=[12,12,12,10.75]
 const cuts=['一处大缺口','两处尖缺口','三处不齐的小缺口','四处相连的锯齿']
 const get=id=>cast.find(c=>c.id===+id)
 const name=i=>get(actors[i]).name
 // full title, back-of-receipt piece, the next person, a hand-off
 const tales={
  '00':['多出来的棒冰','欧泊在寻物画像旁边站了半天，把眼睛藏到了脑袋背后。真的棒冰来了，倒把两只眼睛亮给他看。','23','还有一回，跟他一块来排队的是一张圆纸片。'],
  '11':['一人一只','洛尼嫌晾衣绳太高。柯奇什么也没说，往绳子上一站。谁也没料到，袜子还挑头戴。','13','后来，有一阵风把洛尼送到了屋檐上。'],
  '22':['轻东西大赛','柯奇想让自己的红纸片拿轻东西大赛的第一名，便把对盘的黑毛吹走了。可惜，空盘更轻。更糟的是，那根毛自己会走。','4','跟着那根黑毛，看它替费兹把钱藏到了哪儿。'],
  '33':['有人等他下班','齐格把最后一张凭条留给了自己。欧泊一直等在窗口。他们一起往家走，过了第一个弯，云让开了。','24','明早，柜台又会少掉半张凭条。'],
  '01':['等它矮下来','洛尼把棒冰立在地上，背靠背量了一回。还差一丁点。他挑个太阳最好的地方站着，等了一刻钟。回家时，他第一次比棒冰高。','19','索尔今天刚好迟到。'],
  '02':['第一滴','柯奇要去参加最轻的比赛，棒冰太重，就挑了最小的一滴。等他一路举到山顶，刺尖上只剩甜味。裁判把鼻子凑了上去。','31','芬恩也来凑热闹，差一点笑出来。'],
  '10':['袜子里有天黑','欧泊钻进蓝袜子，在袜跟里睡了一觉。醒来一探头，天已经亮了。他缩回去看了一眼。嘿，里面还有一小截昨晚。','26','值夜的那位，正想借一小截夜。'],
  '12':['七只脚','柯奇把蓝袜套上了最高那根刺。袜尖往左一倒，旁边的刺也要。他试到第七根，忽然明白过来，自己一直是倒立着走路的。','17','珀恩在台下看完，打算等人走光再拍手。'],
  '20':['长了一点','欧泊在嘴边贴上一根胡子。进门时，齐格郑重地叫了声先生。他走出门，又从头来过一次。这一回胡子走在了前面。','1','另一位先生，正在找愿意陪他看戏的人。'],
  '21':['风筝请假','洛尼把黑毛拴在角上，等风来。黑毛自己升空，掉头，又稳稳落在他头顶。他收好线，给风放了一天假。','28','风闲下来，钻进了邮局门口的一条缝。']
 }
 const key=(i,j)=>String(i)+String(j)
 const record=(i,j)=>{const [title,text,guest,hook]=tales[key(i,j)];return {i,j,title,text,person:get(guest),hook}}
 const draw=(canvas,i,j,still,kit)=>{
    const c=canvas.getContext('2d'),W=canvas.width=1080,H=canvas.height=1500
    const {ink,paper,deep,fill,flat,line,C}=LostArt
    const red='#bc3425',cream='#fff3d7',blue='#17355a'
    const txt=(s,x,y,px,clr=blue,bold=false,limit=974-x)=>{
      c.font=(bold?'bold ':'')+px+'px "Microsoft YaHei","PingFang SC",sans-serif'
      c.fillStyle=clr;c.fillText(s,x,y,limit)
    }
    const rule=(x,y,w,col=blue)=>{c.fillStyle=col;c.fillRect(x,y,w,3)}
    const {title,text,person,hook}=record(i,j)
    c.fillStyle=cream;c.fillRect(0,0,W,H)
    c.lineJoin=c.lineCap='round'
    txt('GRUMO',64,94,50,red,true);txt('失物坡晚班　 /　'+(i===j?'招领凭条':'错领存根'),687,89,30,blue,true,334)
    rule(64,122,952)
    if(i===j){
      c.drawImage(still,64,158,952,793)
    }else{
      const wood=new Path2D('M64 158H1016V951H64Z')
      fill(c,wood,'teal',[63,158,955,800],-.38,378,0,.52)
      c.save();c.translate(318,193);c.rotate(-.041)
      kit.upper[i](c,0,0,400,617)
      c.translate(57,95);c.rotate(.111);kit.lower[j](c,0,0,400,617)
      c.restore()
      txt('凭条上的失物',97,246,28,cream);txt(objects[i],97,301,42,cream,true)
      txt('错领人',785,779,28,cream);txt(name(j),785,829,41,cream,true)
    }
    txt(title,60,1065,68,blue,true,786)
    txt('Nº '+('0'+(i===3?10:i*3+j+1)).slice(-2),872,1054,35,red,true,150)
    split(text,26).forEach((line,i)=>txt(line,65,1155+57*i,35,blue,false,950))
    rule(64,1350,952)
    txt('下一位　/　'+person.name,65,1430,34,red,true,413)
    const s='《'+person.title+'》'
    const width=c.measureText(s).width
    txt(s,1011-width,1430,34,blue,true,width+8)
    return canvas
 }
 function split(str,limit){
    const rows=[]
    while(str.length>limit){
      let n=Math.ceil(str.length/Math.ceil(str.length/limit))
      const start=Math.max(1,n-3)
      let best=-1
      for(let l=Math.min(limit,n+3);l>=start;l--){
        const k=str.slice(l)
        if('，。、？！…》”'.includes(k[0])||'《“'.includes(str[l-1]))continue
        if(k.length>(Math.ceil(str.length/limit)-1)*limit)continue
        if(best<0||Math.abs(n-l)<Math.abs(n-best))best=l
        if('。！？、，'.includes(str[l-1])){best=l;break}
      }
      n=best>0?best:n
      while('，。、？！…》”'.includes(str[n])&&n<str.length)n++
      rows.push(str.slice(0,n));str=str.slice(n)
    }
    if(str.length)rows.push(str)
    return rows
 }
 return {split,actors,objects,films,lengths,cuts,get,name,tales,key,record,draw}
})()

;
/* 失物坡 · 次日清晨。六样东西留在一张背光的柜台上，光从左上方的窗子落下来。 */
const LostDawn=(()=>{
 const {eye,fill,flat,line,ink,paper,deep,plate}=LostArt
 const {ring,mark,rng}=LensBlink.brush
 const {sin,cos,hypot,PI}=Math
 const navy=['#1656ac','#103378','#3184c7'],heel=['#77c1db','#468dc2','#aae2df']
 const plum='#49312a',lemon='#fff2ab',rust='#9b472a',pale='#ffe5ad'
 const path=d=>typeof d==='string'?new Path2D(d):d
 // 让干笔在点和点之间偶尔跳开。大色块一次落在米黄纸上。
 function drag(c,x,y,X,Y,col,w,n,seed){
   const r=rng(seed),dx=X-x,dy=Y-y,d=hypot(dx,dy),u=dx/d,v=dy/d
   for(let j=0;j<n;j++){
     const f=r(),o=w*(r()-.5),l=Math.min((1-f)*d+2,2+40*r()**2),a=x+f*dx-v*o,b=y+f*dy+u*o
     mark(c,a,b,a+u*l+1.2*r()-.6,b+v*l+1.2*r()-.6,col,.45+2.1*r())
   }
 }
 function soft(c,d,x=7,y=12,a=.25){
   c.save();c.translate(x,y);c.globalAlpha*=a
   flat(c,d,'#885238')
   c.translate(-x*.45,-y*.45);flat(c,d,'#6e412f')
   c.restore()
 }
 function bed(c,x,y,w,h){
   flat(c,ring(x+8,y+3,w,h,1.07),'#87532d44')
   drag(c,x-w*.82,y+1,x+w,y-3,'#673a2559',h*1.4,55,448)
 }
 function table(c){
   fill(c,'M-4 -4H606V438H-4Z',['#f1c57b','#ce8a46','#ffe29a'],[0,0,600,432],-.051,347,0,.37)
   const r=rng(4701)
   for(let i=0;i<510;i++){
     const x=r()*610-18,y=r()*438,len=18+r()**3*77
     mark(c,x,y,x+len,y-.054*len+r()-.4,i%4?'#fff3c386':'#a8683744',.7+r()*2.4)
   }
   for(const [j,y] of [112,273,417].entries()){
     const d=new Path2D();d.moveTo(-10,y)
     d.bezierCurveTo(155,y-15,412,y-17,611,y-34)
     line(c,d,2.3,'#a65f32')
     c.save();c.translate(0,3);line(c,d,2.1,'#ffe39c');c.restore()
     drag(c,-10,y,616,y-34,'#915d378e',6.5,118,712+j)
   }
   for(const [x,y,w] of [[85,48,29],[513,329,27],[210,399,40],[564,152,21]]){
     c.save();c.translate(x,y);c.rotate(-.073)
     for(const s of [-1,1]){
       for(let i=0;i<3;i++){
         const q=new Path2D(),h=s*(7+4*i)
         q.moveTo(-w*(2+i),0);q.bezierCurveTo(-w,1,-w,h,-.08*w,h)
         q.bezierCurveTo(w,h,w,-4,w*3.2,1)
         line(c,q,1,i===1?'#fff3bead':'#ad692e88')
       }
     }
     flat(c,ring(-3,0,w*.62,4.6,.4),'#b767339f')
     mark(c,-9,1,4,-1,'#e8b36c',1.6);c.restore()
   }
   // 窗棂投影打断两条斜过木纹的晨光。
   for(const d of ['M-44 5L194 -5 575 444 341 444Z','M242 -8H353L708 426 657 454Z']){
     flat(c,d,'#ffefb655')
   }
   const r2=rng(342)
   for(let j=0;j<140;j++){
     const x=r2()*341-37,y=r2()*484-32
     if(x>183&&x<238)continue
     mark(c,x+y*.84,y,x+11+y*.84,y+15,'#fff3c142',r2()*5+1)
   }
   for(const [x,y] of [[32,86],[560,268],[40,394]]){
     flat(c,ring(x,y,5.4,4.4,.46),'#966237')
     mark(c,x-3,y-1,x+2,y-3,'#ffe4a7',1.8)
   }
 }
 function star(c,x,y,size,a=0){
   c.save();c.translate(x,y);c.rotate(a)
   const q=new Path2D()
   for(let i=0;i<10;i++){
     const z=i*PI/5-PI/2,d=size*(i%2?.46:.96+sin(11*i)*.091)
     q.lineTo(cos(z)*d,sin(z)*d)
   }
   q.closePath()
   fill(c,q,'gold',[-size,-size,size*2,size*2],-.86,317,2.35,.87,plum)
   mark(c,-size*.58,-size*.21,-size*.23,-size*.23,lemon,2.7)
   mark(c,0,-size*.69,-size*.1,-size*.24,lemon,2.6)
   c.restore()
 }
 function measure(c){
   // 两条是背靠背量身高留下的铅笔印。棒冰汁浸进了木纤维。
   const drip='M360 271 C367 253 405 249 429 258 C451 267 450 285 430 288 Q405 291 380 282 C365 282 352 281 360 271Z'
   const stain=['#f2891d','#d55416','#ffb62b']
   fill(c,drip,stain,[354,244,102,51],-.38,174,2.4,.78,rust)
   line(c,'M369 270 Q378 262 399 262',3.4,lemon)
   flat(c,ring(449,241,9,6,.69),stain[0],1.9,rust)
   flat(c,ring(461,253,3.8,2.7,.36),'#c05b1c')
   c.save();c.translate(274,216);c.rotate(-.652)
   const bar='M-211 -35 Q-228 -31 -232 -10 C-239 20 -223 36 -203 37 L199 35 C219 35 234 27 235 6 Q238 -32 208 -36Z'
   soft(c,bar,-3,15,.27)
   c.save();c.translate(-1,5);flat(c,bar,'#b86532',3.7);c.restore()
   const q=fill(c,bar,['#ffdf91','#ce7d40','#ffe9a5'],[-237,-41,481,82],.003,119,4.4,.99)
   c.save();c.clip(q)
   drag(c,-211,-22,214,-26,'#a76438b5',8,75,722)
   drag(c,-152,27,204,23,'#ffefb4',7,117,344)
   line(c,'M-204 -1Q-151 -14 -119 -7T-38 -6 M-188 21L-67 19M-30 6Q48 2 78 9',1.6,'#c0773b')
   const wet='M150 -45 Q152 -19 119 -24 Q124 -12 170 -7 L140 2 Q174 -2 158 15 Q154 25 133 41 L254 44V-56Z'
   fill(c,wet,stain,[119,-43,124,90],.08,751,0,1.13)
   drag(c,136,-24,220,-25,'#fff8c687',9,27,588)
   drag(c,124,19,226,12,'#df4f16b7',14,34,916)
   mark(c,137,15,153,11,'#e76c20',2.2)
   c.restore()
   drag(c,-212,-35,205,-36,'#603325',6,61,341)
   drag(c,-204,38,201,35,'#583520',4,64,511)
   // 铅笔在两边停笔的位置各有一团蹭黑的石墨。
   for(const [x,tilt] of [[46,2],[96,-3]]){
     mark(c,x,-29,x+tilt,26,'#403941',3.6)
     drag(c,x,-29,x+tilt,25,'#373043bf',6,22,300+x)
     mark(c,x-3,-29,x+4,-29,ink,2.4)
     mark(c,x+tilt-2,26,x+tilt+3,25,'#443637',2.1)
   }
   c.restore()
 }
 function prize(c){
   const top='M135 197 L184 167 416 168 461 197 Q334 209 135 197Z'
   const front='M135 196 Q310 207 461 197 L453 357 Q279 367 144 357Z'
   const steps='M56 250 L161 244 451 268 544 269 540 352 58 354Z'
   bed(c,313,355,245,20)
   fill(c,steps,['#be301f','#80221f','#e04a2e'],[52,239,494,126],-1.48,49,4)
   fill(c,'M55 251 L100 226 177 222 169 246Z M425 242 L505 244 545 269 432 270Z','coral',[54,220,492,61],-.11,28,3.8)
   fill(c,front,'red',[133,189,341,181],-1.06,432,4.3)
   fill(c,top,['#ff7963','#d04332','#ffa057'],[134,164,333,43],.04,656,3.6,1.2)
   drag(c,150,209,433,208,'#ffb583',5,69,17)
   drag(c,145,354,439,359,'#781f1c',8,49,433)
   star(c,297,279,55,-.09)
   for(const s of [-1,1]){
     c.save();c.translate(297,281);c.scale(s,1)
     line(c,'M32 46 Q102 24 100 -31',3,lemon)
     for(let j=0;j<5;j++){
       const a=j/5,x=41+114*a-55*a*a,y=43-43*a-33*a*a
       c.save();c.translate(x,y);c.rotate(-.5-a*.88)
       flat(c,'M0 0 Q-4 -12 5 -24 Q14 -12 0 0Z M5 1Q17 14 28 8Q21 -1 5 1Z',lemon)
       c.restore()
     }
     c.restore()
   }
   // 只余下收紧的一滴，周围有比它大得多的干边，白气从肩上散掉。
   line(c,ring(296,182,89,11,.89),2.4,'#d4461e')
   flat(c,ring(307,182,51,8,.74),'#ad301d97')
   const drop='M298 83 C293 119 340 121 340 153 C340 181 326 187 297 187 Q252 186 251 158 Q249 140 271 123 Q295 106 298 83Z'
   fill(c,drop,['#ff8611','#df4807','#ffbd15'],[246,78,107,114],-.95,432,3.9,1.05)
   line(c,'M263 155 Q264 143 280 131 M284 126 L287 123',5.6,paper)
   line(c,'M302 176 Q323 176 329 161',3.7,'#db450e')
   for(const [x,y,s] of [[257,116,1],[339,107,.78],[309,70,.6]]){
     c.save();c.translate(x,y);c.scale(s,s)
     line(c,'M0 0 C17 -21 -23 -34 -2 -58 M1 -66 L3 -72',3.1,'#c27a398c')
     c.translate(-3,-1);line(c,'M0 0 C17 -21 -23 -34 -2 -58 M1 -66 L3 -72',5,'#fff4cf')
     c.restore()
   }
 }
 // 两道奶油色的横杠与晚班的那双袜子相同。袜口单独作画，夜留在两层之间。
 function sock(c,x,y,angle,s,night=false){
   c.save();c.translate(x,y);c.rotate(angle);c.scale(s,s)
   const silhouette='M-65 1 Q-63 68 -73 166 Q-81 229 -17 233 L105 231 C173 224 163 135 109 131 Q78 126 50 128 L63 1Z'
   const u=(10*cos(angle)+14*sin(angle))/s,v=(-10*sin(angle)+14*cos(angle))/s
   soft(c,silhouette,u,v,.24)
   const q=fill(c,silhouette,navy,[-78,-1,236,242],-1.43,546,4.4,1.17)
   c.save();c.clip(q)
   fill(c,'M-90 160 Q-4 152 -6 249H-91Z',heel,[-78,155,78,80],.64,339,3,.9,deep)
   fill(c,'M112 114 Q72 171 102 249 H168V118Z',heel,[82,120,92,138],1.47,284,3,.86,deep)
   line(c,'M49 129Q34 126 27 133 M42 144 L17 164 M-5 162 L11 145',3.2,'#133b72')
   drag(c,-64,72,-67,163,'#082a64',10,58,707)
   drag(c,-11,208,76,207,'#68b5e8',15,64,200)
   c.restore()
   drag(c,-69,7,-74,168,'#2d2427',6,32,333)
   drag(c,-19,233,97,231,'#2d2427',6,39,243)
   if(night){
     const mouth='M-73 6 C-71 -50 67 -46 71 5 C57 31 -65 30 -73 6Z'
     fill(c,mouth,['#13244e','#091530','#214276'],[-76,-42,153,67],.39,41,4,.33)
     c.save();c.clip(path(mouth))
     const r=rng(17)
     for(let i=0;i<87;i++){
       const x=r()*144-72,y=r()*40-31
       mark(c,x,y,x+r(),y-.5,i%3?lemon:'#f79f21',i%4?.82:2.42)
     }
     for(const [a,b] of [[-48,-7],[-24,-25],[25,-17],[51,1]]){
       mark(c,a,b-4,a,b+4,paper,1.4)
       mark(c,a-3,b,a+3,b,lemon,1.6)
     }
     c.restore()
     line(c,'M-65 -10 Q-36 -41 12 -33 Q50 -31 64 -8',3.4,'#7bb8d9')
   }
   const cuff='M-73 2Q-6 21 71 2L68 57Q9 77 -73 59Z'
   fill(c,cuff,navy,[-79,1,154,78],.03,222,4.3,1.19)
   line(c,'M-67 23 Q-10 40 65 22 M-66 41 Q9 55 63 39',7.3,paper)
   for(let i=0;i<18;i++){
     const x=-62+i*7.25,y=58-x*x*.0021
     mark(c,x,y-5,x-1,y+3,'#72b7db',1.57)
   }
   c.restore()
 }
 function night(c){
   sock(c,373,244,2.061,1.16,true)
   for(const [x,y,w,a] of [[433,268,32,.4],[493,324,39,-.294]]){
     bed(c,x,y+w*.8,w*.76,5)
     star(c,x,y,w,a)
   }
   for(const [x,y] of [[459,299],[453,305],[411,264],[482,278]]){
     mark(c,x,y,x+2,y+1,paper,4.1)
   }
 }
 function pair(c){
   sock(c,139,61,-.072,1.188)
   sock(c,470,362,PI-.097,1.181)
   // 柯奇把最上面的刺当脚，倒过来，两边袜尖各接住一头。
   c.save();c.translate(303,213);c.rotate(PI+.21);c.scale(.91,.91)
   const spines='M-36 -16 L-37 -42 -76 -23 -56 -71 -103 -63 -66 -96 -110 -119 -58 -116 -87 -179 -21 -138 -23 -207 -4 -149 24 -214 18 -137 78 -169 54 -124 106 -145 66 -88 99 -84 55 -53 79 -35 38 -39 40 -17 9 -19 -1 -26 -12 -16Z'
   c.translate(0,108)
   soft(c,spines,-12,-11,.29)
   fill(c,spines,['#fc7b16','#df5512','#ffa127'],[-110,-215,219,210],1.25,556,4.37,1.2)
   for(const [x,y,X,Y] of [[-103,-63,-61,-83],[-110,-119,-58,-94],[-87,-179,-38,-119],[-23,-207,-12,-164],[24,-214,14,-146],[78,-169,47,-128],[106,-145,55,-103]]){
     drag(c,x,y,X,Y,'#a7421690',8,14,817+x)
   }
   eye(c,-22,-87,17.4,.12,-.98);eye(c,21,-94,17.3,-.09,-.98)
   line(c,'M-6 -52 Q1 -56 8 -51',3.7)
   c.restore()
 }
 function curl(c,q,w=9){
   line(c,q,w,ink)
   c.save();c.translate(0,-2)
   c.strokeStyle='#6747449a';c.lineWidth=1.62;c.setLineDash([1.8,8,4.6,9,20,7,1,5]);c.stroke(path(q))
   c.translate(.5,-w*.35);c.strokeStyle='#2e1c1a';c.setLineDash([14,4,31,18,7,4]);c.stroke(path(q))
   c.restore()
 }
 function frame(c){
   c.save();c.translate(296,213);c.rotate(-.071)
   const rim='M-228 -145 L228 -142 Q235 -36 228 144 L-228 141Z'
   soft(c,rim,11,19,.24)
   c.save();c.translate(3,7);flat(c,rim,'#122d38',3.6);c.restore()
   fill(c,rim,'teal',[-233,-149,470,299],-.05,285,4.7,1.24)
   fill(c,'M-228 -145 L-197 -117 -197 110 -228 141Z M228 -142 L201 -113 201 115 228 144Z','pine',[-230,-145,460,288],1.53,331,2.7,.85)
   fill(c,'M-199 -117 L201 -114 201 116 -199 111Z','gold',[-202,-121,409,241],-.06,411,3,.9,plum)
   fill(c,'M-186 -102 Q9 -104 188 -100 L187 103 -187 99Z','chalk',[-189,-105,387,214],-1.14,83,3.3,.41,plum)
   for(const x of [-211,213])for(const y of [-130,126]){
     flat(c,ring(x,y,6,6,.42),'#eba444',1.87)
     mark(c,x-2,y+1,x+2,y-2,plum,2)
   }
   // 胡子是一根不断的弯毛，梢上还留着几根没抿服帖的短绒。
   const q='M-143 -13 C-170 -40 -143 -65 -119 -51 C-92 -35 -121 -8 -129 -26 M-143 -13 C-105 35 -47 -61 0 -15 C36 -68 115 39 147 -20 C169 -59 108 -77 111 -42 Q112 -22 130 -36'
   const whisker='M0 -15 C-46 -61 -104 37 -143 -13 C-111 48 -54 46 0 -2 C59 41 129 39 147 -20 C115 39 36 -68 0 -15Z'
   c.save();c.translate(2,5)
   flat(c,whisker,'#bb7d4a55')
   c.restore()
   fill(c,whisker,'char',[-150,-47,300,108],-.26,398,5,.65)
   curl(c,q,8.3)
   line(c,'M-127 -25 L-119 -35 M-129 -25 L-136 -34 M-129 -25 L-128 -41 M129 -35 L141 -41 M130 -35 L136 -47',2.4)
   drag(c,-88,18,-21,-15,'#392b27',6,50,318)
   drag(c,21,-19,87,15,'#392b27',6,50,215)
   // 两道斜光停在玻璃边上。
   flat(c,'M-180 -54 L-145 -95 -119 -96 -181 -22Z M-78 -97 L-98 -97 -179 2 -179 24Z M177 15 L120 96 96 96 179 -22Z','#fff9e694')
   c.restore()
 }
 function kite(c){
   // 红线先压在轴底，经过一个松圈，再从黑毛背后绕回正面。
   const thread='M419 287 C349 346 238 383 155 328 C93 287 105 214 174 224 C236 233 213 304 180 281 C143 254 236 217 287 171'
   c.save();c.translate(4,4);line(c,thread,3.1,'#8a4a2a73');c.restore()
   line(c,thread,3.8,'#db3226')
   const strand='M287 171 C221 69 60 241 73 118 C80 41 179 54 163 99 C154 122 129 118 132 103 M287 171 Q325 209 358 123 Q376 71 470 79'
   c.save();c.translate(6,10);line(c,strand,10,'#9056335e');c.restore()
   curl(c,strand,11.7)
   line(c,'M459 80 L494 65 M456 80 L501 79 M452 79 L498 92 M457 80 L482 98',4.2)
   line(c,'M272 164 L284 152 M278 170 L291 158 M284 175 L297 164 M294 173 L309 199',4.4,'#cf2e21')
   flat(c,ring(290,170,7.4,7.5,.82),'#ed3824',1.9,'#8c251d')
   mark(c,287,169,291,166,'#ff9a6c',2.3)
   bed(c,414,350,111,15)
   c.save();c.translate(411,265);c.rotate(-.36)
   const reel='M-67 -49 Q-11 -46 68 -55 L68 58 Q19 66 -69 53 Q-85 5 -67 -49Z'
   fill(c,ring(-65,1,27,78,1.08),'wood',[-97,-80,60,162],1.61,124,3.9)
   fill(c,reel,'red',[-70,-58,142,126],1.51,495,3.3,1.28)
   c.save();c.clip(path(reel))
   const r=rng(287)
   for(let i=0;i<43;i++){
     const x=-63+r()*113
     const q=new Path2D();q.moveTo(x,-45-r()*3);q.quadraticCurveTo(x-20,3,x+1,52+r()*3)
     line(c,q,.65+r()*1.84,i%2?'#ffab7e':'#a72727')
   }
   line(c,'M-48 54 Q2 59 45 -44 M-42 55 Q11 48 50 -44',2.8,'#fe7055')
   c.restore()
   fill(c,ring(63,0,39,77,.78),'bark',[21,-81,90,164],1.39,556,3.3)
   fill(c,ring(75,-1,38,76,.88),'wood',[34,-81,90,163],1.39,548,4.2)
   line(c,'M58 -54 Q75 -73 92 -42 M56 29 Q66 62 84 58',3.7,'#ffdf8d')
   flat(c,ring(78,-1,13,24,.63),plum,3)
   mark(c,72,-7,71,5,'#9a5c35',3.8)
   c.restore()
 }
 let ground
 const pictures={'01':measure,'02':prize,'10':night,'12':pair,'20':frame,'21':kite}
 function draw(c,key){
   const paint=pictures[key]
   if(typeof paint!=='function')return
   c.save()
   c.beginPath();c.rect(0,0,600,432);c.clip()
   c.lineJoin=c.lineCap='round'
   if(!ground)ground=plate(600,432,table,2)
   ground(c);paint(c)
   c.restore()
 }
 return {draw}
})()

;
/* What was left on the desk at daybreak. The guest follows the actual mismatch. */
const LostPost=(()=>{
 const entries={
   '01':['昨天有多高','索尔来领刻着两道线的棒冰棍。一道比另一道高一点。','他对着第二道升起来，地上的影子缩短一截。他往回退了退，又退了退。','洛尼拉开窗帘。今天的太阳，刚好比他矮一点。','天亮前，去伞上找他。'],
   '02':['最重的一滴','天刚亮，芬恩捧来一滴橘子水。柯奇昨天交给裁判的甜味，又结成了露珠。','他把领奖台挪到嘴边。忍一忍，谁也别逗他。','露珠里一张绿脸，两颗牙尖碰到了一起。水珠一抖，他先笑了。','再看一次他怎么把奖牌弄丢的。'],
   '10':['两颗星的夜班','奈特一大早来买袜子。齐格说只剩一只。他说那正好。','他从袜口倒出两颗星，把它们挂到天上。刚闭上眼，咚，咚。','奈特捡起星星。这回他把袜子也挂了上去。','上回掉下来的那一颗呢？'],
   '12':['第八下','柯奇请珀恩帮个忙。倒立着走到了坡顶，他才想起自己不会翻回来。','珀恩把他夹在两只袜子中间，一拍。还是倒的。再一拍。还是倒的。','拍到第七下，柯奇小声问，能不能再来一下？头一回，有人为他拍了这么久。','珀恩曾把另一次掌声留在台底。'],
   '20':['两位先生','布莱送来两张戏票。一张递给欧泊，一张别在他昨晚贴的胡子上。','灯暗下来，胡子从脸上跳到隔壁的空椅子上。演到最安静的地方，胡子突然翘了一下。','欧泊用力抿着嘴。还好，刚刚的笑是隔壁发出来的。','这位先生早就养成了买双份票的习惯。'],
   '21':['风的口信','瑞德收到了风的请假条。纸上一个字也没有，只有一根黑毛和半轴红线。','他照着平常送信的样子，沿街把线一段段放出去。','第一户推开窗，咿。第二户也推开窗，呀。风没上班，整条街都听见了。','邮差自己，也漏过一次声音。']
 }
 const story=k=>{
   const [title,first,second,last,hook]=entries[k]
   const r=LostTales.record(+k[0],+k[1])
   return {title,paragraphs:[first,second,last],origin:r.title,hook,person:r.person,k}
 }
 function paint(canvas,k){
   canvas.width=1200;canvas.height=864
   const g=canvas.getContext('2d')
   g.scale(2,2);g.lineJoin=g.lineCap='round'
   LostDawn.draw(g,k)
 }
 function card(k,art){
   const c=document.createElement('canvas');c.width=1080;c.height=1800
   const g=c.getContext('2d'),r=story(k)
   const pp='#fff4db',blue='#132d50',red='#a63424'
   const txt=(s,x,y,size,color=blue,weight=false,w=946)=>{
     g.fillStyle=color;g.font=(weight?'bold ':'')+size+'px "Microsoft YaHei","PingFang SC",sans-serif'
     g.fillText(s,x,y,w)
   }
   const rule=y=>{g.fillStyle=blue;g.fillRect(66,y,948,3)}
   g.fillStyle=pp;g.fillRect(0,0,1080,1800)
   txt('GRUMO',66,100,48,red,true);txt('失物坡　/　第二天早晨',654,96,31,blue,true,358)
   rule(136);g.drawImage(art,66,168,948,682.56)
   txt(r.title,61,970,68,blue,true)
   txt('接在《'+r.origin+'》之后',66,1033,32,red,true)
   let y=1126
   for(const para of r.paragraphs){
      const rows=LostTales.split(para,26)
      for(const row of rows){txt(row,66,y,35);y+=59}
      y+=19
   }
   if(y>1683)throw Error('page overflow '+k)
   rule(1645);txt('下一位　/　'+r.person.name,66,1721,34,red,true)
   g.textAlign='right';txt('《'+r.person.title+'》',1014,1721,34,blue,true,510)
   return c
 }
 return {entries,story,paint,card}
})()

;
/* A 53-second real-time programme and the same scenes individually playable. */
const LostPlay=(()=>{
 const {films,lengths}=LostTales
 const edits=[
   [0,'open',0,0],[3,'ice'],[15,'pause1',1,1],[16.25,'sock'],
   [28.25,'pause2',2,2],[29.5,'scale'],[41.5,'pause3',3,3],[42.25,'close']
 ]
 function make(canvas,kit,sound){
   const desk=LostDesk.make(kit),shots={},g=canvas.getContext('2d',{alpha:false})
   const getShot=k=>shots[k]??=([LostIce,LostSock,LostScale,LostWalk][k]).make()
   let mode='counter',pos=0,last=0,sec=0,tick=0,hold=false,context={},onend=()=>{},notify=()=>{},track='',prev=-1,active=true,stopped=false
   let at=0,starting=false
   function draw(t,muted=false){
     g.save()
     g.setTransform(1.5,0,0,1.5,0,0)
     g.lineJoin=g.lineCap='round';g.imageSmoothingQuality='high'
     let clip=mode,local=t,stage,pick
     if(clip==='show'){
       const cut=edits.findLast(row=>row[0]<=t)
       clip=cut[1];local=t-cut[0];stage=cut[2];pick=cut[3]
     }
     if(track!==clip||local<prev)prev=-.0001
     if(!muted)sound.cue(clip,prev,local)
     track=clip;prev=local
     if(clip==='counter'){
       const ctx=context()
       desk.draw(g,t,{...ctx,phase:t<2.4&&ctx.start?'open':'desk'})
     }else if(clip==='close'){
       if(local<6)desk.draw(g,local,{items:[false,false,false],stage:3,phase:'close'})
       else getShot(3)(g,local-6)
     }else if(clip==='open'||clip.startsWith('pause')){
       desk.draw(g,local,{phase:clip==='open'?'open':'desk',items:[0,1,2].map(k=>k>=stage),stage,pick})
     }else getShot(films.indexOf(clip))(g,Math.min(12,local))
     g.restore()
   }
   function render(now){
     if(!active)return
     // A slow canvas cache warm-up can leave a pending RAF timestamp from before the click.
     if(starting){
       if(now>=last){last=now;starting=false}
       tick=requestAnimationFrame(render)
       return
     }
     if(!document.hidden&&!hold){
       const dt=Math.max(0,(now-last)/1000)
       sec+=Math.min(dt,.25)
       const frame=Math.floor(sec*24+.00001)
       if(frame!==at){
         at=frame
         pos=Math.min(sec>=duration()?duration():at/24,duration())
         draw(pos)
         if(mode!=='counter')notify(pos,duration())
         if(pos>=duration()){
           hold=true;stopped=true;onend(mode)
         }
       }
     }
     last=now
     tick=requestAnimationFrame(render)
   }
   function duration(){return mode==='show'?53:mode==='counter'?Infinity:lengths[films.indexOf(mode)]}
   function run(k,fn,cb,report){
     if(k==='show')[0,1,2,3].forEach(getShot)
     mode=k;context=fn||{};onend=cb||(()=>{});notify=report||(()=>{})
     hold=false;stopped=false;pos=at=sec=0;track='';prev=-.0001
     draw(0);last=performance.now();starting=true
   }
   const bump=()=>{last=performance.now();if(document.hidden||hold)sound.cue('pause',0,0)}
   document.addEventListener('visibilitychange',bump)
   function pause(){if(stopped)return false;hold=!hold;bump();return hold}
   function seek(n){
     hold=true;bump();pos=sec=Math.min(duration(),Math.max(n,0));at=Math.floor(sec*24);draw(pos,true)
     stopped=pos>=duration();notify(pos,duration());if(stopped)onend(mode)
   }
   function intro(f){run('counter',f);if(!tick)tick=requestAnimationFrame(render)}
   function frame(i,t){
     const img=document.createElement('canvas');img.width=1440;img.height=1200
     const c=img.getContext('2d');c.scale(1.5,1.5);c.lineJoin=c.lineCap='round'
     getShot(i)(c,t);return img
   }
   return {intro,frame,seek,pause,freeze(){hold=true;bump()},play:(idx,done,notify)=>run(idx===4?'show':films[idx],null,done,notify),
     get paused(){return hold},get ended(){return stopped},
     close(){active=false;cancelAnimationFrame(tick);document.removeEventListener('visibilitychange',bump)}}
 }
 return {make}
})()

const LostFound=(()=>{
 const {actors,objects,films,lengths,name,tales,record,cuts,key}=LostTales
 const solo=()=>document.body.classList.contains('lfSolo')
 let done=[],saved=[],concluded=false,leave=null,lastPick=0,pending='',visited=[]
 const rearranged=[[1,2,0],[2,0,1],[1,0,2],[3]]
 const holdFrame=[10.86,10.75,10.63,4.35]
 const html=()=>`<section id="lf" class="lf">
   <div class="lfTitle"><div><strong>GRUMO　/　失物招领处</strong><h1>失物坡晚班</h1></div>
   <p class="lfOpenCopy">三样东西，三张咬开的凭条。<br>等它们都被领走，齐格就能下班了。</p><p class="lfDayCopy">天亮了。门刚开了一半，<br>昨晚的误会就抢先进了门。</p>
   <div class="lfTitleButtons"><button class="lfDark" id="lfShow">▶　连映 53 秒</button><button class="lfSound">开声音</button></div></div>
   <div class="lfGrid">
    <div class="lfLeft">
     <canvas id="lfMorning" hidden></canvas><div class="lfStage"><canvas width="1440" height="1200" id="lfScene" aria-label="齐格守着三件失物，等待有人前来认领"></canvas>
       <div id="lfHits">${objects.slice(0,3).map((s,i)=>`<button data-object="${i}" aria-label="取出${s}的凭条"></button>`).join('')}</div>
     </div>
     <div class="lfTray">${objects.slice(0,3).map((s,i)=>`<button data-object="${i}">${s}</button>`).join('')}</div>
     <div id="lfControls" hidden><button id="lfPause">暂停</button><input type="range" step="1" min="0" max="288" value="0" aria-label="放映进度"><output>0 / 12</output><button class="lfSound">开声音</button></div>
    </div>
    <div id="lfSide">
      <div id="lfHeader"></div>
      <div id="lfTask">
       <div class="lfMat"><canvas id="lfPaper" width="1320" height="940" aria-label="柜台上的半张凭条和三位居民的存根"></canvas><div id="lfPieces"></div></div>
       <div id="lfHow">点一下，或把下半张拖到上面的撕口。</div>
      </div>
      <div id="lfText"></div><div id="lfFollow"></div>
    </div>
   </div>
   <div id="lfIndex"><strong>失物坡晚班　/　选一段放映</strong>
    <div>${['多出来的棒冰','一人一只','轻东西大赛','最后半张'].map((s,i)=>`<button data-jump="${i}"><canvas width="170" height="158"></canvas><span>${s}</span><small>${name(i)}</small></button>`).join('')}</div></div>
   <div id="lfArchive"></div>
   <div class="lfBottom">${solo()?'格鲁莫世界　/　失物坡':`<a href="#watch/found">看竖屏版</a><a href="#play">互动剧场</a><a href="#atlas/23">回到失物坡</a><a href="#camera">去照相馆</a><a href="../../18/格鲁莫世界/lost.pdf" target="_blank" rel="noopener">纸上接班游戏　↗</a>`}<button id="lfReset">重新开张</button></div>
 </section>`
 function mount(first){
   leave?.()
   const root=document.querySelector('#lf'),q=s=>root.querySelector(s),all=s=>Array.from(root.querySelectorAll(s))
   const kit=LostArt.makeKit(),a=LostAudio.make(),main=q('#lfScene'),p=LostPlay.make(main,kit,a)
   const pg=q('#lfPaper'),g=pg.getContext('2d'),hint=q('#lfHow'),side=q('#lfSide')
   let i=actors.indexOf(+first),j=-1,pos=null,drag=null,mode='',slot='',portrait=[],ret=false
   let pulse=0,frame=0,fx=null,opening=!done.length,hold=0,isLive=true,sceneIndex=0,focus=null
   const left=()=>[0,1,2].filter(k=>!done.includes(k))
   const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
   const listen=(el,event,fn)=>el.addEventListener(event,fn)
   const scrollToStage=()=>{
     const el=q('.lfLeft'),r=el.getBoundingClientRect()
     if(r.top<0||r.bottom>innerHeight)el.scrollIntoView({block:'start',behavior:'instant'})
   }
   const hide=(s,b)=>{q(s).hidden=b}
   function recordRead(v){if(!saved.includes(v))saved.push(v)}
   const tell=(sub,title,story='')=>{q('#lfHeader').innerHTML=`<strong>${sub}</strong><h2>${title}</h2>${story?`<p>${story}</p>`:''}`}
   const controls=b=>{
     hide('.lfTray',b||!left().length);hide('#lfHits',b||!left().length);hide('#lfControls',!b)
   }
   const include=(r)=>{
     const n=r.person,title='去读'+n.name+'的《'+n.title+'》'
     return solo()?`<details><summary>${title}</summary>${n.story.split('\n').map(s=>'<p>'+s+'</p>').join('')}</details>`:`<a class="lfRead" href="#read/${n.id}">${title}　↗</a>`
   }
   function copy(r){
     const {i,j}=r,canvas=document.createElement('canvas')
     a.play('flip');LostTales.draw(canvas,i,j,i===j?p.frame(i,holdFrame[i]):null,kit)
     const d=document.createElement('a');d.download='失物坡晚班_'+r.title+'.png';d.href=canvas.toDataURL('image/png');d.click()
   }
   function archive(){
     const el=q('#lfArchive'),unique=saved.filter(s=>s[0]!==s[1]).length
     if(!saved.length){el.innerHTML='';return}
     el.innerHTML=`<details><summary>翻开存根簿　·　${done.length} 件归还　 ${unique} 桩误会${visited.length?'　 '+visited.length+' 份晨报':concluded?'　 1 次下班':''}</summary>
     <div class="lfCopies">${saved.map(k=>{let v=record(+k[0],+k[1]);return `<button data-copy="${k}"><small>${objects[v.i]}　/　${name(v.j)}</small><b>${v.title}</b></button>`}).join('')}</div>
     <p>这一页替你保管历次开张的存根，刷新就会清空。${saved.includes('33')?'再翻开一张错领存根，就能看见它留下的第二天。':'送齐格下班以后，回来翻翻拼错的凭条。'}</p></details>`
     all('[data-copy]').forEach(b=>b.onclick=()=>{
        const [x,y]=Array.from(b.dataset.copy,Number);select(x,false);j=y;ret=true
        if(x===y)show(x)
        else{paper();miss(y);side.scrollIntoView({block:'nearest'})}
     })
   }
   const locate=(n,amount=3)=>({x:amount===1?221:9+n*219,y:112,w:205})
   const home={x:220,y:4,w:220}
   function paper(){
     g.save();g.setTransform(2,0,0,2,0,0);g.clearRect(0,0,660,470)
     const h=home,write=(el,o,angle=0)=>{
       g.save();g.translate(o.x+o.w/2,o.y+o.w*.8);g.rotate(angle)
       el(g,-o.w/2,-o.w*.8,o.w,o.w*379/246);g.restore()
     }
     write(kit.upper[i],h)
     if(mode==='miss'||mode==='join'){
       const gap=mode==='miss'?69:0
       write(kit.lower[j],{...home,y:home.y+gap})
     }else{
       rearranged[i].forEach((idx,n,arr)=>{
         if(drag?.j===idx||fx?.j===idx)return
         write(kit.lower[idx],locate(n,arr.length))
       })
       if(drag)write(kit.lower[drag.j],drag,drag.angle||0)
       else if(fx)write(kit.lower[fx.j],fx)
     }
     g.restore()
   }
   function dawn(stub){
     cancel()
     if(!saved.includes('33')||!LostPost.entries[stub])return
     const day=LostPost.story(stub),art=q('#lfMorning')
     if(!visited.includes(stub))visited.push(stub)
     mode='dawn';root.dataset.view='dawn';p.freeze()
     LostPost.paint(art,stub);art.setAttribute('aria-label',day.title+'，昨天有人在失物坡错领了一件东西。')
     hide('#lfMorning',false);hide('.lfStage',true);hide('#lfTask',true);hide('#lfControls',true);hide('.lfTray',true)
     q('#lfFollow').innerHTML=''
     tell('第二天早晨　 /　接在《'+day.origin+'》之后',day.title)
     q('#lfText').innerHTML=`<div class="lfShort">${day.paragraphs.map(s=>'<p>'+s+'</p>').join('')}</div>
       <div class="lfActions"><button id="lfNext" class="lfRed">回柜台</button><button id="lfTake">下载晨报</button></div>
       <div class="lfGuest"><p>${day.hook}</p>${include(day)}</div>`
     q('#lfNext').onclick=()=>{if(!left().length)reset();else back()}
     q('#lfTake').onclick=()=>{
       const canvas=LostPost.card(stub,art),a=document.createElement('a')
       a.download='失物坡晨报_'+day.title+'.png';a.href=canvas.toDataURL('image/png');a.click()
     }
     a.play('flip');archive();scrollToStage()
   }
   function tomorrow(stub){
     const el=q('#lfFollow')
     if(!stub){
       el.innerHTML='<p>这一晚没有人领错东西。下回试试两张合不拢的凭条，第二天会有新客人。</p>'
     }else if(!saved.includes('33')){
       el.innerHTML='<p>失物仍在柜台。送齐格下班，看看最后一桩误会留下了什么。</p>'
     }else{
       const r=LostPost.story(stub)
       el.innerHTML=`<p>《${r.origin}》留下了一份晨报。</p><button class="lfDark" id="lfNextDay">第二天早晨　 /　${r.person.name}来了　↗</button>`
       q('#lfNextDay').onclick=()=>dawn(stub)
     }
   }
   function miss(k){
     mode='miss';j=k;pending=key(i,j);recordRead(key(i,j));archive();const r=record(i,j)
     tell('错领存根　 /　'+objects[i]+' × '+name(j),r.title)
     q('#lfPieces').innerHTML=''
     hint.hidden=true
     q('#lfText').innerHTML=`<p>${r.text}</p><div class="lfActions"><button class="lfRed" id="lfAgain">${ret?'回柜台':'再比一次牙印'}</button><button id="lfKeep">下载错领故事</button></div><div class="lfGuest"><p>${r.hook}</p>${include(r)}</div>`
     q('#lfAgain').onclick=()=>{select(ret?left()[0]??3:i,false);side.scrollIntoView({block:'nearest'})};q('#lfKeep').onclick=()=>copy(r)
     tomorrow(pending);pg.parentNode.classList.add('lfMatched')
     paper()
   }
   function match(k,from){
     if(mode!=='request')return
     j=k;mode='flying';const ok=i===j,origin=performance.now()
     const src=from||locate(rearranged[i].indexOf(k),rearranged[i].length)
     a.play('slide')
     const move=now=>{
       if(!isLive||mode!=='flying')return
       const b=reduced?1:Math.min(1,(now-origin)/310),m=b*b*(3-2*b)
       fx={j,x:src.x+(home.x-src.x)*m,y:src.y+(home.y+(ok?0:69)-src.y)*m,w:src.w+(home.w-src.w)*m};paper()
       if(b<1){frame=requestAnimationFrame(move);return}
       fx=null
       if(!ok){a.play('flip');miss(k);return}
       a.play('match');mode='join';q('#lfPieces').replaceChildren()
       hint.textContent='撕口合上了。'
       paper()
       hold=setTimeout(()=>{if(isLive&&mode==='join')show(i)},reduced?160:490)
     }
     frame=requestAnimationFrame(move)
   }
   function build(){
     const range=rearranged[i]
     const layer=q('#lfPieces')
     layer.innerHTML=range.map((k,n)=>{
       const o=locate(n,range.length)
       return `<button data-match="${k}" aria-label="${name(k)}，${cuts[k]}" style="left:${o.x/6.6}%;width:${o.w/6.6}%"><span>${name(k)}</span></button>`
     }).join('')
     layer.style.pointerEvents='auto'
     const mouse=e=>{const r=pg.getBoundingClientRect();return [(e.clientX-r.left)/r.width*660,(e.clientY-r.top)/r.height*470]}
     all('[data-match]').forEach((b,n)=>{
       const k=+b.dataset.match
       const from=locate(n,range.length)
       b.onpointerdown=e=>{
         if(mode!=='request'||drag||e.button!==0)return
         let [x,y]=mouse(e);drag={j:k,...from,id:e.pointerId,startX:x,startY:y,moved:false}
         b.setPointerCapture(e.pointerId);b.classList.add('grab');paper()
       }
       b.onpointermove=e=>{
         if(!drag||drag.id!==e.pointerId)return
         const [x,y]=mouse(e),dx=x-drag.startX,dy=y-drag.startY
         if(!drag.moved&&Math.hypot(dx,dy)<9)return
         drag.moved=true;drag.x=Math.max(-25,Math.min(480,from.x+dx))
         drag.y=Math.max(-82,Math.min(125,from.y+dy))
         if(Math.abs(drag.x-220)<90&&drag.y<85){drag.x=220;drag.y=7;drag.w=220}
         paper()
       }
       b.onpointerup=e=>{
         if(!drag||drag.id!==e.pointerId)return
         const end=drag;drag=null;b.classList.remove('grab')
         if(!end.moved||Math.abs(end.x-220)<118&&end.y<95)match(k,end)
         else{paper();hint.textContent='拖到上半张下面，或轻点一张存根。'}
       }
       b.onpointercancel=()=>{drag=null;b.classList.remove('grab');paper()}
       b.onclick=e=>{if(!e.detail&&!e.pointerType)match(k)}
     })
   }
   function cancel(){clearTimeout(hold);cancelAnimationFrame(frame);drag=fx=null;focus=null}
   function clean(){q('#lfText').after(q('#lfFollow'));q('#lfFollow').innerHTML='';hide('#lfMorning',true);hide('.lfStage',false)}
   function select(n,greet=false){
     clean()
     cancel();mode='request';i=n;j=-1;ret=false;lastPick=n
     root.dataset.view='desk';q('#lfText').innerHTML=''
     controls(false);hide('#lfTask',false);hint.hidden=false;pg.parentNode.classList.remove('lfMatched')
     all('[data-object]').forEach(b=>{
        const x=+b.dataset.object;b.disabled=done.includes(x);b.setAttribute('aria-pressed',String(x===i))
        if(b.parentNode.id==='lfHits')b.hidden=done.includes(x)
        else b.textContent=objects[x]+(done.includes(x)?' ✓':'')
     })
     if(n===3)tell('柜台已空　 /　还剩一张','这半张，是谁的？','送走最后一位客人，齐格才发现自己的下班时间也丢了。')
     else tell('柜台上还剩 '+left().length+' 件　 /　'+objects[n],'谁拿着另半张？','齐格咬开的每张凭条，都有不同的缺口。')
     hint.textContent=n===3?'把最后半张交给他。':'点一张人像，或把它拖到上半张。拼错也有故事。'
     pg.setAttribute('aria-label',objects[n]+'的上半张，'+cuts[n])
     main.setAttribute('aria-label','齐格在木柜后等人。柜上还有'+left().map(x=>objects[x]).join('、'))
     pulse=performance.now();paper();build()
     p.intro(()=>({start:greet&&!reduced,stage:done.length,items:[0,1,2].map(k=>!done.includes(k)),pick:n,focus,squeeze:reduced?0:Math.sin(Math.PI*Math.min(1,(performance.now()-pulse)/400))}))
   }
   function back(){
     if(concluded&&!left().length)select(3)
     else select(left().includes(lastPick)?lastPick:left()[0]??3)
     scrollToStage()
   }
   function finish(n){
     const auto=n===4
     if(!auto&&!ret){
       if(n===3)concluded=true
       else if(!done.includes(n))done.push(n)
       recordRead(key(n,n))
     }
     archive();root.dataset.view='result'
     hide('#lfTask',true);q('#lfPause').textContent='重播'
     const r=record(n===4?3:n,n===4?3:n)
     const more=auto?'亲手拼凭条':ret?'回柜台':n===3?'再开一晚':left().length?'领下一件':'最后半张'
     if(auto)tell('格鲁莫世界　 /　夜场散场','还有六桩误会','这次领得太准了。试着把存根给错人，看看那一晚还发生了什么。')
     else tell(n===3?'下班　 /　失物坡':'已归还　 /　'+objects[n],r.title,r.text)
     q('#lfText').innerHTML=`<div class="lfActions"><button id="lfBack" class="lfRed">${more}</button>${auto?'':'<button id="lfKeep">带走凭条</button>'}</div>
     ${auto?(solo()?'':'<a href="#cast" class="lfRead">去居民册找他们　↗</a>'):`<div class="lfGuest"><p>${r.hook}</p>${include(r)}</div>`}`
     q('#lfBack').onclick=()=>{
        if(!ret&&n===3||auto&&done.length===3){reset();return}
        back()
     }
     if(!auto)q('#lfKeep').onclick=()=>copy(r)
     if(n===3){q('#lfText').before(q('#lfFollow'));tomorrow(pending)}
   }
   function show(n){
     clean();cancel();sceneIndex=n;const auto=n===4,secs=auto?53:lengths[n]
     mode='watch';controls(true);hide('#lfTask',true)
     root.dataset.view=auto?'wide':'film'
     tell(n===3?'打烊以后':'领走以前',''+(auto?'失物坡晚班':record(n,n).title))
     const slider=q('#lfControls input'),pause=q('#lfPause'),clock=q('#lfControls output')
     const stamp=(s,t)=>{slider.value=Math.round(s*24);clock.textContent=(s>=t?Math.ceil(t):Math.floor(s))+' / '+Math.ceil(t)+' s'}
     slider.max=Math.round(secs*24);stamp(0,secs);pause.textContent='暂停'
     main.setAttribute('aria-label',auto?'失物坡晚班全场连映':record(n,n).title+'，无对白小片')
     q('#lfText').innerHTML=`<div class="lfActions"><button id="lfLeave">回柜台</button></div>`
     q('#lfLeave').onclick=back
     p.play(n,()=>{mode='rest';finish(n)},stamp)
     scrollToStage()
   }
   function reset(){done=[];concluded=false;pending='';select(0,true);scrollToStage()}
   function sound(on){a.enable(on);all('.lfSound').forEach(b=>{b.textContent=a.enabled?'关声音':'开声音';b.setAttribute('aria-pressed',String(a.enabled))})}
   function pause(){if(p.ended){show(sceneIndex);return}q('#lfPause').textContent=p.pause()?'继续':'暂停'}
   function keydown(e){
     if(!['watch','rest'].includes(mode)||e.altKey||e.repeat||e.ctrlKey||e.metaKey)return
     if(e.key==='Escape'){e.preventDefault();back()}
     if(e.code==='Space'&&!e.target.closest('button,a,summary,input')){e.preventDefault();pause()}
   }
   all('.lfSound').forEach(b=>b.onclick=()=>{sound(!a.enabled);if(a.enabled)a.play('flip')})
   all('[data-object]').forEach(b=>{
      const n=+b.dataset.object
      b.onclick=()=>{if(!done.includes(n)){a.play('tear');select(n)}}
      b.onpointerenter=()=>{if(!done.includes(n))focus=[[165,636],[478,621],[775,632]][n]}
      b.onpointerleave=()=>{focus=null}
   })
   q('#lfPause').onclick=pause
   q('#lfControls input').oninput=e=>{
     if(mode==='rest'&&+e.target.value<+e.target.max){const t=+e.target.value;show(sceneIndex);p.seek(t/24)}
     else p.seek(+e.target.value/24)
     q('#lfPause').textContent=p.ended?'重播':'继续'
   }
   all('[data-jump]').forEach((b,k)=>{
     const g=b.firstChild.getContext('2d');kit.faces[k](g,0,0,170,158)
     b.onclick=()=>{const n=[3,16.25,29.5,42.25][k];a.play('flip');p.seek(n);if(p.paused)pause();scrollToStage()}
   })
   q('#lfShow').onclick=()=>{if(mode!=='watch')ret=false;show(4)}
   q('#lfReset').onclick=reset
   listen(document,'keydown',keydown)
   leave=()=>{isLive=false;cancel();p.close();a.close();document.removeEventListener('keydown',keydown);leave=null}
   const firstObject=i>=0&&i<3&&left().includes(i)?i:left()[0]??3
   select(firstObject,opening);archive()
   if(first==='show')show(4)
 }
 return {html,mount,unmount(){leave?.()}}
})()

;
/* 鹤岚与斯尼。喙尖、信封折线和圆纸花使用同一个接触坐标。 */
const BowBird=(()=>{
 const {plate,fill,flat,line}=LostArt,{ring,rng,mark}=LensBlink.brush
 const {sin,cos,PI}=Math,ink='#211e25',whitePig=['#fff4d6','#ccc6aa','#fff9e7'],gold=['#efa723','#d7810e','#ffe955'],bluePig=['#15488b','#11284f','#2d6caa']
 const cream='#fff0cc',cyan='#245e81'
 const clamp=t=>Math.max(0,Math.min(1,t)),sm=t=>{let s=clamp(t);return s*s*(3-2*s)},ease=(a,b,t)=>sm((t-a)/(b-a))
 const stages=(t,arr)=>{
   let i=0;while(i<arr.length-1&&t>arr[i][0])i++
   if(!i)return arr[0].slice(1)
   const f=ease(arr[i-1][0],arr[i][0],t)
   return arr[i].slice(1).map((x,j)=>arr[i-1][j+1]+f*(x-arr[i-1][j+1]))
 }
 function eye(c,x,y,r,dx,dy,closed=0,round=1){
   c.save();c.translate(x,y);c.scale(1,round)
   let v=ring(0,0,r,r,r*.027)
   flat(c,v,cream,Math.min(3.5,r*.135),ink)
   c.save();c.clip(v)
   if(closed<.69){
      const a=Math.max(1,Math.hypot(dx,dy))
      c.translate(dx/a*r*.63,dy/a*r*.62)
      flat(c,ring(0,0,r*.337,r*.38*(1-.9*closed),r*.024),ink)
   }else{
      c.scale(r/10,r/10);line(c,'M-6 0Q-1 7 6 -1',1.8,ink)
   }
   c.restore();c.restore()
 }
 const dot=(c,x,y,r,back=false)=>{
   c.save();c.translate(x,y);c.scale(r/25,r/25)
   fill(c,ring(0,0,25,25,.73),back?whitePig:['#ed4428','#be2c16','#ff7338'],[-27,-27,54,54],-1.34,313,1.85,1.16,'#4b2d28')
   c.restore()
 }
 function crown(c,x,y,r,color='#a22f39'){
    c.save();c.translate(x,y);c.scale(r/22,r/22)
    flat(c,'M-20 -11L-8 -3L-6 -18L3 -5L11 -20L11 -4L22 -12L14 11L-15 13Z',color)
    line(c,'M-14 18L15 15',3.2,color);c.restore()
 }
 function make(){
   const sheet=['#fff2c8','#fdcc81','#ffefdc']
   const envelope=plate(268,174,c=>{
     c.translate(135,86)
     fill(c,'M-125 -77 L124 -78 L126 77 Q5 80 -123 77Z',['#dba061','#9c603b','#f2c281'],[-128,-79,259,162],-.83,312,4,1.28,'#65342f')
     line(c,'M-122 -71L122 -73',4,'#ad6141')
   },2.4)
   const face=plate(268,174,c=>{
     c.translate(135,86)
     fill(c,'M-125 -77 Q-53 -23 0 10L124 -78 L126 77 Q5 80 -123 77Z',sheet,[-129,-83,258,166],-.4,98,4,1.14,'#6e3630')
     line(c,'M-121 72L-30 -8 M124 74L29 -9',2.6,'#ac6c43')
     // A chalk-blue stamp with her own crown in it, not a second paper flower.
     c.save();c.translate(86,45);c.rotate(-.052)
     flat(c,'M-24 -20L22 -20L22 18L-22 20Z','#306982')
     crown(c,0,-1,13,cream);c.restore()
   },2.4)
   const flap=plate(262,112,c=>{
     c.translate(130,7)
     fill(c,'M-124 0L123 0 Q57 53 0 94 Q-66 51 -124 0Z',sheet,[-126,-2,254,101],-.34,765,3.5,1.09,'#7a4635')
   },2.4)
   function letter(c,x,y,w,{open=0,layer='all',tilt=0}={}){
     c.save();c.translate(x,y);c.rotate(tilt);c.scale(w/250,w/250)
     const a=1-1.72*open
     const fold=()=>{c.save();c.translate(0,-77);c.scale(1,a||.003);flap(c,-130,-7);c.restore()}
     if(layer!=='front'){
       envelope(c,-135,-86);if(a<0)fold()
     }
     if(layer!=='back'){
       face(c,-135,-86)
       if(a>=0)fold()
     }
     c.restore()
   }
   const crownFeather=plate(58,100,c=>{
      c.translate(28,87)
      fill(c,'M-15 0 Q-8 -36 1 -82 Q11 -39 15 0Z',whitePig,[-19,-85,39,94],1.44,585,0)
      line(c,'M-15 0Q-8 -36 1 -82 Q11 -39 15 0',4,ink)
   },2)
   const body=plate(290,455,c=>{
     c.translate(20,195)
     const shape='M66 -78Q72 -113 93 -121L139 -109Q144 -44 179 8 Q209 91 241 228 L229 230L234 239L215 235L211 244L188 240L179 246L174 242L151 246L137 241L119 246L108 240L80 245L65 242L58 249L33 242C59 144 77 37 81 -51Z'
     fill(c,shape,whitePig,[21,-127,235,382],1.38,696,0,1.35)
     line(c,'M66 -78Q70 -107 91 -122 M138 -111Q144 -44 179 8Q209 91 241 228 M33 242C59 144 77 37 81 -51',4.6,ink)
     c.save();c.clip(new Path2D(shape))
     const r=rng(44)
     for(let j=0;j<110;j++){
       let y=r()*293-59,k=Math.max(.05,(y+51)/300),x=84-38*k+r()*(41+139*k)
       mark(c,x,y,x+(x-120)*.09,y+8+r()*16,'#35567759',.75+r()*.92)
     }
     c.restore()
     line(c,'M33 241L48 242 M62 245L83 244 M115 245L135 242M163 246L188 243 M202 241L231 233',2.2,ink)
     fill(c,'M0 0Q31 -52 63 -81L85 -59Q38 -23 0 0Z',gold,[-1,-86,89,92],-.84,772,4.2,1.12,ink)
     line(c,'M1 -1Q47 -47 74 -70',2.36,'#5f361d')
   },1.84)
   function white(c,x,y,h,pose={}){
     const {dx=-.75,dy=-.13,blink=0,lift=0,flip=false,tilt=0,t=0}=pose
     const k=flip?-1:1
     c.save();c.translate(x,y);c.rotate(tilt);c.scale(h*k/440,h/440)
     const rests=[-.47,-.027,.52,1.18],flare=[-.34,.13,.44,.74],px=[100,110,122,131],py=[-115,-112,-108,-98]
     for(let j=3;j>=0;j--){
       const f=Array.isArray(lift)?lift[j]:lift
       c.save();c.translate(px[j],py[j]);c.rotate(rests[j]+(flare[j]-rests[j])*f)
       c.scale([1,.92,1.05,.93][j],([.78,.98,.88,.78][j]+.21*f))
       crownFeather(c,-28,-87);c.restore()
     }
     body(c,-20,-195)
     const rough=rng(604+Math.floor(t*7)%5)
     for(let j=0;j<62;j++){
       let yy=rough()*246-19,xx=88-yy*.16+rough()*(45+yy*.48)
       mark(c,xx,yy,xx+rough()*2-.4,yy+rough()*9,'#49607953',.9+rough())
     }
     eye(c,103,-94,14.8,dx*k,dy,blink,1.06)
     c.restore()
   }
   const blueBody=plate(277,506,c=>{
      c.translate(-48,227)
      const p='M98 -5Q99 -65 131 -75 Q82 -153 97 -174 C110 -187 137 -124 146 -85 Q143 -210 163 -209 Q185 -211 169 -80 Q205 -210 227 -187 Q234 -169 190 -69 Q228 -90 247 -37Q251 16 272 75L312 241 L304 232 L302 254 L281 235 L275 258 L254 238 L242 261 L234 237 L215 256 L197 239 L185 265 L161 234L153 250L148 229L130 253L119 236L104 250L103 226L89 245L85 229L68 243C102 172 143 72 144 23 L128 11Z'
      fill(c,p,bluePig,[56,-219,271,488],1.52,903,4.1,1.5)
      c.save();c.clip(new Path2D(p))
      const r=rng(2002)
      for(let i=0;i<95;i++){
        const x=r()*164-84,y=r()*189+23
        let u=173+x*(.53+y/405)
        mark(c,u,y,u+x*.07,y+8+r()*22,r()<.34?'#1a2947ad':'#fff2c493',.7+1.5*r())
      }
     c.restore()
   },1.7)
   const upper=plate(178,94,c=>{
     c.translate(10,74)
     fill(c,'M0 0Q82 -55 129 -53L151 -16Q65 -3 0 0Z',bluePig,[-3,-56,161,63],-.36,18,0,1.36)
     line(c,'M0 0Q82 -55 129 -53 M149 -16Q65 -3 0 0',4,ink)
   },2)
   const lower=plate(183,81,c=>{
     c.translate(11,31)
     fill(c,'M0 0Q64 -1 139 -16L146 13Q55 9 0 0Z',bluePig,[-3,-21,155,42],.06,928,0,1.28)
     line(c,'M0 0Q64 -1 139 -16 M146 13Q55 9 0 0',4,ink)
   },2)
   function shears(c,x,y,h,{dx=-.65,dy=-.04,blink=0,open=.41,tilt=0,t=0,flip=false}={}){
      c.save();c.translate(x,y);c.rotate(tilt)
      const k=flip?-1:1;c.scale(k*h/480,h/480)
      blueBody(c,48,-227)
      c.save();c.translate(136,-2);c.rotate(-.52*open);lower(c,-147,-29);c.restore()
      upper(c,-10,-74)
      const q=rng(880+Math.floor(t*8)%6)
      for(let j=0;j<123;j++){
         const x=143+q()*85,y=q()*224-6
         mark(c,x,y,x+q()*4-2,y+q()*11,'#ffe6be8f',.9+q()*.95)
      }
      eye(c,132,-39,20,dx*k,dy,blink,.98)
      eye(c,178,-42,20.8,dx*k,dy,blink,1.06)
      c.restore()
   }
   return {white,shears,letter,dot}
 }
 return {make,dot,crown,ease,stages,eye}
})()

;
const BowCuts=(()=>{
 const {plate,fill,flat,line,C}=LostArt,{mark,rng,ring}=LensBlink.brush
 const {sin,PI,cos,hypot}=Math,{ease:E}=BowBird
 const colors=['#cc4127','#755383','#136484']
 const stairs=[134,280,426,572,718]
 function yAt(i,x){
    return i===0?113+43*stairs.filter(d=>x>=d).length:i===1?527-150*sin(PI*x/960):686+55*sin(x/64)
 }
 const near=(x,y)=>[0,1,2].map(i=>[i,Math.abs(y-yAt(i,x))]).sort((u,v)=>u[1]-v[1])[0]
 const moves=[0,1,2].map(i=>{
    const path=[]
    let len=0
    function add(x,y){
       let p=path.at(-1)
       if(p)len+=hypot(x-p.x,y-p.y)
       path.push({x,y,l:len})
    }
    if(i===0){
       add(964,328)
       for(let x of [...stairs].reverse()){add(x,yAt(0,x));add(x,yAt(0,x-1))}
       add(-4,113)
    }else for(let x=964;x>=-4;x-=4)add(x,yAt(i,x))
    const coords=u=>{
       let l=len*Math.min(1,Math.max(0,u))
       const index=Math.max(1,path.findIndex(p=>p.l>=l)),a=path[index-1],b=path[index]
       const w=(l-a.l)/(b.l-a.l)
       return [a.x+w*(b.x-a.x),a.y+w*(b.y-a.y)]
    }
    const d=path.map((p,j)=>(j?'L':'M')+p.x+' '+p.y).join('')
    return {coords,d,len,upper:new Path2D(d+' V-5H964Z'),lower:new Path2D(d+' V906H964Z')}
 })
 function make(){
   const {shears}=BowBird.make()
   const paper=plate(960,900,c=>{
     fill(c,'M-10 -12H975V909H-14Z',['#ffe8b5','#ebbe75','#fff6d2'],[-13,-10,989,925],-.44,173,0,.52)
     const r=rng(662)
     for(let j=0;j<2;j++){
       c.save();if(j===1){c.translate(960,900);c.rotate(PI)}
       for(let x=-10,k=0;x<995;x+=58,k++){
          const col=k%2?'#dd4831':'#164c70'
          for(let i=0;i<6;i++)mark(c,x+i*4,-5,x+i*4+25,20+r()*3,col,6)
       }
       c.restore()
     }
     for(const a of ['M-7 56 Q320 291 489 468 L976 49','M-6 856 L362 357','M975 849L605 363']){
       line(c,a,13,'#f1c689');line(c,a,4,'#ad714480')
     }
     // Registration marks for the three cuts. Each crooked chalk dash keeps its own angle.
     for(let j=0;j<3;j++){
       const {coords,d,len}=moves[j]
       line(c,d,12,'#fff2cd')
       for(let i=7;i<len;i+=32){
         const a=coords(i/len),b=coords((i+17)/len)
         mark(c,a[0],a[1]+r(),b[0],b[1],colors[j],5+r()*1.7)
       }
       const [x,y]=coords(65/len)
       flat(c,ring(x,y,30,30,1.2),colors[j],4,'#fff6dd')
       line(c,`M${x+9} ${y-14}l-19 14 19 14`,6,'#fff6dd')
     }
     c.save();c.translate(156,793);c.rotate(-.104)
     fill(c,'M-76 -59H78V58H-76Z',C.chalk,[-79,-62,163,123],-.45,94,2,1,'#b57939')
     fill(c,'M-63 -45L66 -47V47L-60 46Z',C.navy,[-66,-47,135,99],-1.27,91,0,1.22)
     BowBird.crown(c,0,3,40,'#ffeec4')
     c.restore()
     for(let k=0;k<3;k++)line(c,`M209 ${790+k*17}q51 -23 93 -8t86 -8`,3.7,'#7d4739')
   },1.25)
   function render(c,i,u=0,rip=0,frame=null,t=0){
     const path=moves[i],s=path?.coords(u)
     c.save();c.lineJoin=c.lineCap='round'
     if(!s){
        paper(c)
        shears(c,573,201,193,{open:.34+.13*sin(t*3.7),dx:-.7,dy:.75,t})
        c.restore();return
     }
     if(frame)c.drawImage(frame,0,0,960,900)
     else{c.fillStyle='#163849';c.fillRect(0,0,960,900)}
     let delta=E(.73,1,u)
     for(const side of [-1,1]){
       c.save()
       c.translate(0,side*(rip*960+3*delta))
       c.beginPath()
       c.clip(side===-1?path.upper:path.lower)
       paper(c)
       line(c,path.d,13,'#fff3d1')
       c.strokeStyle=colors[i];c.lineWidth=6;c.setLineDash([20,15]);c.stroke(new Path2D(path.d));c.setLineDash([])
       if(u>0){
          const p=new Path2D()
          p.moveTo(960,path.coords(0)[1])
          for(let j=1;j<260*u;j++)p.lineTo(...path.coords(j/260))
          p.lineTo(...s)
          line(c,p,15,'#956144');line(c,p,8,'#382c32')
       }
       c.restore()
     }
     if(u<1||rip<.5){
       const cut=Math.sin(PI*13*u)**2
       const h=Math.min(261+52*sin(PI*u),2.15*s[1])
       const dx=u<1?0:-(rip*505),ang=(i===2?-.1*cos(s[0]/64):0)
       shears(c,s[0]+dx,s[1],h,{open:.72*cut+.032,tilt:ang,dx:-.83,dy:.43,t})
     }
     c.restore()
   }
   return render
 }
 return {make,yAt,near,moves}
})()

;
/* 赛拉 · 从信封的五道剪口，走到针尖的一个小豁口。
   The head, paper notch and the catching point all share one moving beak pivot. */
const BowNeedle=(()=>{
 const {fill,line,plate,flat,ink,paper}=LostArt,{rng,mark,ring}=LensBlink.brush
 const {cos,sin,PI,min,max}=Math,{ease:E,stages:S}=BowBird
 const within=(a,b,t)=>min(1,max(0,(t-a)/(b-a)))
 const band=(a,b,c,d,t)=>E(a,b,t)*(1-E(c,d,t))
 const honey=['#e8a563','#a86343','#ffdc8d'],oak=['#965042','#6b3340','#cb7851'],shade=['#673549','#422537','#a5574c']
 const pane=['#2d6268','#234451','#568689'],night=['#1d4052','#182e45','#335968'],dark='#46273a',ivory='#ffedc4'
 const box=(x,y,w,h)=>'M'+x+' '+y+'h'+w+'v'+h+'h'+(-w)+'Z'
 function wood(c,x,y,w,h,col,s){
   fill(c,'M'+x+' '+y+'l'+w+' -2l3 '+h+'l'+(-w-3)+' 2Z',col,[x-6,y-6,w+12,h+12],w>h?.017:1.55,s,4,1.06,dark)
 }
 function tack(c,x,y,r=7){
   flat(c,ring(x,y,r,r,.45),'#e8ac62',3,'#692e39')
   mark(c,x-3,y+4,x+4,y-4,dark,2.5)
 }
 function backdrop(c){
   const g=rng(117)
   fill(c,box(-5,-5,980,915),honey,[0,0,965,907],1.45,702,0,.76)
   // Looking out from under the eaves through rainy blue-green glass.
   fill(c,box(-7,-8,906,700),pane,[-10,-10,917,730],-1.29,112,0,.78)
   fill(c,'M-6 339Q139 309 313 367T691 306L911 208V659H-6Z',night,[-8,210,920,506],-.74,715,0,.83)
   for(let j=0;j<14;j++){
     let x=j*72-52,y=540+g()*30,h=(x<275?206:88)+g()*138
     for(let k=0;k<24;k++){
       const v=k/24,b=y+(v-1)*h
       mark(c,x,b,x+(k%2?1:-1)*(v+.12)*(48+55*g()),b+18+32*g(),'#193648',8+g()*22)
     }
   }
   fill(c,'M-10 469Q293 560 514 502Q795 444 910 472L929 782H-3Z',['#20465a','#173042','#336067'],[0,448,940,351],-.50,132,0,.6)
   for(let i=0;i<83;i++){
     const x=g()*883,y=g()*747
     mark(c,x,y,x+5,y-12-g()*19,'#a0cbbe4e',g()*1.7+1)
   }
   wood(c,870,-8,64,804,oak,54)
   wood(c,880,-8,17,799,honey,22)
   wood(c,-11,750,988,18,oak,444)
   wood(c,-6,768,995,28,shade,107)
   for(const x of [66,714,848])tack(c,x,758)
   for(const y of [44,523,621])tack(c,915,y)
   // A worn workbench and a pair of planks.
   fill(c,'M-12 784L972 777V925H-11Z',honey,[-12,758,1004,185],-.038,113,5,.88,dark)
   line(c,'M-9 799Q422 805 968 789M-12 844Q349 846 978 814M-15 886Q688 887 988 853',4,'#a8583d')
   for(let i=0;i<128;i++){
     let x=960*g(),y=786+114*g()
     mark(c,x,y,x+g()*57+7,y-g()*3,'#fff2bb81',1+g()*2)
   }
   for(let i=0;i<13;i++){
     let x=42+g()*650,y=808+g()*74
     line(c,ring(x,y,26*g()+4,2.1+g()*3),2,'#ab634863')
   }
   // A half-used pot of paste. The chipped lip, handle and bristles are separate.
   c.save();c.translate(135,832)
   flat(c,ring(0,0,107,14,1.33),'#6c35487c')
   fill(c,'M-53 -117Q-53 -92 -69 -72L-67 -10Q-48 12 59 -2Q69 -5 68 -31L69 -77L54 -99L54 -124Z',['#2c6a68','#17424e','#4c9381'],[-76,-134,160,150],1.53,135,4.7,1.05,dark)
   fill(c,ring(0,-121,65,14,.88),['#543c43','#2c2439','#87594e'],[-67,-144,139,42],-.4,624,4)
   c.save();c.translate(15,-111);c.rotate(.39)
   fill(c,'M-11 2L-8 -142Q-2 -167 7 -154L12 3Z',honey,[-12,-158,28,164],1.57,158,4,1.1,dark)
   mark(c,1,-10,-1,-119,'#ffe4aa',2.1)
   c.restore()
   fill(c,'M-65 -121Q-13 -110 63 -124L60 -101Q39 -94 -14 -98C-14 -65 -28 -66 -32 -97L-60 -104Z','chalk',[-69,-139,139,88],.1,159,3.7,.8,dark)
   fill(c,'M-66 -73Q-3 -58 70 -71L67 -30Q5 -19 -68 -31Z',['#d4a967','#b68155','#f3dc96'],[-70,-79,151,58],-.03,543,3,.94,dark)
   for(let j=-1;j<2;j++)line(c,'M'+(j*14-5)+' -54l11 10M'+(j*14-5)+' -44l11 -10',2.5,dark)
   c.restore()
   // Triangular folded trimmings give the scale of the little chip that will fall.
   for(const [x,y,w,h,a] of [[227,817,81,29,.24],[333,829,55,20,-.29],[557,811,81,13,-.32],[102,862,45,27,.42]]){
     c.save();c.translate(x,y);c.rotate(a)
     flat(c,'M-1 3L'+w+' 8L22 '+(h+6)+'Z','#73344675')
     flat(c,'M0 0L'+w+' 3L20 '+h+'Z',ivory,2.5,'#89493b')
     c.restore()
   }
 }
 function garland(c,t){
   line(c,'M386 -14Q683 217 990 70',4,dark)
   for(const [v,z] of [[.31,.44],[.57,-.12],[.81,-.27]]){
      const x=386+594*v+10*v*v,y=-14+462*v-378*v*v
      c.save();c.translate(x,y);c.rotate(z+.044*sin(2*t+7*v))
      flat(c,'M-9 7L91 3L93 64L-8 68Z','#102f4388')
      flat(c,'M-11 2L86 -1L86 59L-11 62Z',v>.75?'#e5b279':'#fae5b5',3.8,dark)
      line(c,'M-11 3L36 37L85 -2M-8 60L21 30M84 58L58 28',3,'#aa644d')
      mark(c,0,-7,2,10,dark,6.3);c.restore()
   }
 }
 const beats=[1.36,1.97,2.57,3.1,3.55,3.95]
 const start=[-18,134,280,426,572,718,863],end=[-18,105,174,243,312,381,450]
 const radi=34
 function fold(c,j,front){
   // Paper is a ribbon, the vertical faces are its reverse.
   const color=front?['#ffefc5','#e0b471','#fff4db']:['#e5a65d','#ba6845','#ffda82']
   fill(c,box(0,0,156,84),color,[0,0,160,86],front?.17:1.38,31+j+(front?0:201),0,1.07)
   const r=rng(346+j)
   for(let k=0;k<15;k++){
     const x=r()*142,y=r()*81
     mark(c,x,y,x+9,y+3,'#c0804e99',.95)
   }
   if(j===4&&front){
      flat(c,box(86,17,53,49),'#31677b')
      BowBird.crown(c,112,41,21,'#ffedb5')
   }else if(j%2&&front)line(c,'M0 79L144 0',2,'#bd744daa')
   if(!front)line(c,'M0 64Q70 58 155 64',3,'#ae6045')
 }
 const strip=(j,t)=>{
    const f=E(.34+.047*j,1.09+.034*j,t)
    return start[j]+(end[j]-start[j])*f
 }
 function steps(c,t,top,riser){
   const folded=E(.48,1.23,t),a=-20-11*folded,b=48+4*folded
   function panel(x,y,dx,dy,face,back){
      const d='M'+x+' '+y+'l'+dx+' '+dy+'l'+a+' '+b+'l'+(-dx)+' '+(-dy)+'Z'
      c.save()
      c.transform(dx/156,dy/156,a/84,b/84,x,y);face(c)
      c.restore()
      line(c,d,3.65,back?'#623642':'#4c3337')
      mark(c,x+5*a/84,y+5*b/84,x+dx+5*a/84,y+dy+5*b/84,back?'#ae613e':'#fffae0',2)
      if(back){
        for(let k=9;k<80;k+=15)mark(c,x+a*k/84,y+b*k/84,x+a*(k+8)/84,y+b*(k+8)/84,ivory,1.8)
      }
   }
   const floors=beats.map((hit,i)=>{
     const u=t-hit
     return 113+i*(43+25*E(.36+.047*i,1.08+.027*i,t))+(i&&u>0&&u<.27?6*sin(PI*2*u/.27)*Math.exp(-u*9.5):0)
   })
   for(let j=0;j<6;j++){
     const x=strip(j,t),y=floors[j]
     if(j) panel(x,floors[j-1],0,y-floors[j-1],riser[j],1)
     panel(x,y,strip(j+1,t)-x,0,top[j],0)
   }
   return floors
 }
 const headShape='M-300 150C-231 100 -141 47 -68 6Q-41 -76 42 -69Q120 -64 189 28Q318 197 496 573L244 640C159 438 90 260 63 189Q27 94 -21 90Q-108 87 -300 150Z'
 function portrait(c){
   fill(c,headShape,'coral',[-306,-75,830,743],1.04,473,5.6,1.6,'#372530')
   c.save();c.clip(new Path2D(headShape))
   const r=rng(918)
   for(let i=0;i<275;i++){
      const y=r()*497-40,x=12+y*.42+r()*290-95
      mark(c,x,y,x+5+r()*12,y+11+r()*31,r()>.41?'#feecba8c':'#a430365f',r()*2.7+.8)
   }
   for(let i=0;i<102;i++){
      const x=-298+r()*234,y=116+r()*61+x*.38
      mark(c,x,y,x-26-r()*93,y+r()*35,'#ffc1a08d',1.5+r())
   }
   c.restore()
   line(c,'M-296 148Q-192 92 -47 55',3.2,'#5a2c2b')
   mark(c,-59,31,-61,36,dark,4.4)
   line(c,'M-281 138Q-150 57 -75 19',2.8,'#ffedb7')
 }
 function birdPose(t){
   // Wake without lifting the head. The second catch is quite deliberate.
   const [x,y,a]=S(t,[
    [0,832,664,.407],[1.83,832,658,.417],[3.23,832,664,.408],[4.72,832,664,.408],
    [4.84,832,664,.408],[4.95,831,671,.334],[5.17,832,661,.448],[5.42,832,666,.398],
    [5.6,832,664,.413],[5.89,841,660,.407],[6.18,841,660,.407],
    [6.43,831,679,.321],[6.66,829,629,.668],[6.77,831,614,.714],
    [7.1,836,622,.622],[7.38,841,631,.525],[7.44,841,633,.508],
    [7.56,843,641,.453],[7.69,840,631,.544],[7.86,840,633,.511],[8.14,840,630,.51],
    [8.65,838,631,.499],[9,837,632,.5]
   ])
   return {x,y,a,X:x-300*cos(a)-150*sin(a),Y:y-300*sin(a)+150*cos(a)}
 }
 function watch(c,t,p,body){
   c.save();c.translate(p.x,p.y);c.rotate(p.a)
   body(c,-311,-84)
   const r=rng(874+Math.floor(8*t)%6)
   c.save();c.clip(new Path2D(headShape))
   for(let i=0;i<156;i++){
      const y=r()*515-62,x=6+y*.43+r()*198-74
      mark(c,x,y,x+r()*6,y+3+r()*15,i%3?'#ffebc483':'#9e233626',1.7*r()+.6)
   }
   for(let i=0;i<38;i++){
      const x=-250+r()*183,y=80-x*.24+32*r()-32
      mark(c,x,y,x+9+r()*18,y-5-r()*5,'#ffebc487',.65+1.1*r())
   }
   c.restore()
   c.rotate(-p.a)
   const [dx,dy]=S(t,[[5.38,-.88,.06],[5.98,-.98,-.1],[6.11,-.98,-.1],[6.36,-.89,.3],[6.62,-.95,-.35],[6.95,-.79,-.63],[7.16,-.79,-.63],[7.45,-.99,-.17],[7.8,-.99,-.17],[7.93,-.74,-.57],[8.1,-.74,-.57],[8.22,-1,-.21]])
   const open=E(5.55,5.74,t)*(1-band(6.38,6.47,6.52,6.63,t))*(1-E(8.24,8.46,t))
   const shell=ring(0,0,33,32,.76)
   flat(c,shell,paper,5.3,'#35232a')
   if(open>.24){
      c.save();c.clip(shell);c.translate(dx*20,dy*20);c.scale(1,open)
      flat(c,ring(0,0,11,12,.54),ink);c.restore()
   }else line(c,'M-21 -4Q-3 22 19 0',5.2,'#332331')
   c.restore()
 }
 function round(c,back=false,cut=false){
   // The beak notches an existing circle. The tiny triangle really leaves it.
   if(cut){
     c.save();c.clip(new Path2D('M-51 -51H51V-1L15 14L51 46V51H-51Z'))
   }
   BowBird.dot(c,0,0,radi,back)
   if(cut){
     c.restore()
     line(c,'M33 6.5L15 14L24 22',2.8,'#63323a')
   }
 }
 function make(){
   const room=plate(960,900,backdrop,1.35)
   const portraitInk=plate(817,743,c=>{c.translate(311,84);portrait(c)},1.74)
   const top=beats.map((_,i)=>plate(156,84,c=>fold(c,i,true)))
   const riser=beats.map((_,i)=>plate(156,84,c=>fold(c,i,false)))
   const disc=[0,1,2].map(k=>plate(88,88,c=>{c.translate(44,44);round(c,k===2,k>0)},2.1))
   const toss=birdPose(6.66),catchIt=birdPose(7.44),first=birdPose(4.84),chip=birdPose(4.95)
   function paperFlower(c,t,x,y,a=0,flip=0,cut=false){
      c.save();c.translate(x,y);c.rotate(a)
      const u=cos(flip*PI*2)
      c.scale(1,(u<0?-1:1)*max(.048,Math.abs(u)))
      disc[cut?u<0?2:1:0](c,-44,-44)
      const rand=rng(231+Math.floor(t*8)%4)
      for(let j=0;j<20;j++){
         const x=-20+rand()*34,y=-18+rand()*30
         mark(c,x,y,x+1,y-4.4,'#fff6bf87',.76+rand()*.74)
      }
      c.restore()
   }
   function spring(c,t,floors){
      const landX=[71,149,218,287,356,425]
      let j=0
      while(j<5&&t>=beats[j+1])j++
      let x=landX[j],y=floors[j]-radi,spin=0
      if(t<=beats[0]){
         x+=9*E(.54,1.09,t)-9*E(1.09,1.36,t)
         spin=(x-71)/radi
      }else if(j<5){
         // Keep at least one 24 fps exposure pressed to the yielding crease.
         const a=within(beats[j]+.023,beats[j+1]-.023,t),z=sin(PI*a)
         x+=(a+.13*z)*(landX[j+1]-x)
         y+=(floors[j+1]-floors[j])*a-4*a*(1-a)*[64,79,68,63,56][j]
         spin=(j+a)*1.13
      }else{
         const a=within(3.95+.023,4.84,t)
         x+=(first.X-15-x)*a+36*sin(a*PI)
         y+=(first.Y-14-y)*a*a-74*sin(PI*a)
         spin=5.65+(2*PI-5.65)*a
      }
      // A drawn, shrinking sliver pins the bounce to the paper, not to the glass.
      for(let i=0;i<6;i++){
         const q=floors[i],distance=q-y-radi
         if(distance>=-3&&distance<95&&x>strip(i,t)&&x<=strip(i+1,t)){
            const r=max(0,min(24*(1-distance/95),x-strip(i,t),strip(i+1,t)-x))
            if(r>.3)flat(c,ring(x-1,q+1,r,3,.33),'#78364991')
         }
      }
      paperFlower(c,t,x,y,spin)
   }
   function caught(c,t,p){
      // The loose corner rides the dipping beak for a moment, then falls to the bench.
      const v=within(4.95,5.64,t),f=E(4.84,4.95,t)
      const x=chip.X+8-41*v-18*sin(v*PI)
      const y=chip.Y+9+(835-chip.Y-9)*v*v+18*sin(v*PI)
      c.save();c.translate((1-f)*(p.X+7)+f*x,(1-f)*p.Y+f*y)
      c.rotate(PI*2.52*v+.35)
      flat(c,'M-8 0L8 -10L4 6Z','#ed4428',1.7,'#77312a')
      c.restore()
      if(t>6.66&&t<7.44){
        const u=within(6.66,7.44,t)
        const x=toss.X+(catchIt.X-toss.X)*u+49*sin(u*PI)
        const y=toss.Y+(catchIt.Y-toss.Y)*u-u*(1-u)*719
        paperFlower(c,t,x-15,y-14,.32*sin(u*2*PI),E(.04,.96,u),true)
      }else{
        const a=.35*band(4.84,4.95,4.96,5.17,t)-.13*band(5.06,5.17,5.21,5.42,t)+.125*band(7.44,7.56,7.57,7.69,t)
        paperFlower(c,t,p.X-15*cos(a)+14*sin(a),p.Y-15*sin(a)-14*cos(a),a,0,true)
      }
   }
   return function draw(c,t){
      c.save();c.lineCap=c.lineJoin='round'
      const push=E(3.92,5.81,t),k=1+.485*push
      c.translate(480,450);c.scale(k,k);c.translate(-480-151*push,-450-111*push)
      room(c);garland(c,t)
      const f=steps(c,t,top,riser),p=birdPose(t)
      watch(c,t,p,portraitInk)
      if(t<4.84)spring(c,t,f)
      else caught(c,t,p)
      c.restore()
   }
 }
 // Portrait staging. The cut must still fit the player's long, flat first crease.
 // Draw outside the workroom on the same coordinates as the original animation.
 function clerestory(c){
   const seed=rng(645)
   // A high window above the workbench. Sunlight is left only in upper storeys.
   fill(c,box(-7,-6,977,461),['#41777a','#29516a','#77a599'],[-4,-5,978,464],-1.23,571,0,.72)
   fill(c,'M-9 71Q172 132 259 103T402 103Q564 153 730 95L970 72V422H-8Z',pane,[-10,61,1010,384],-.48,841,0,.53)
   for(let k=0;k<7;k++){
     const x=k*138-40,y=[280,229,267,294,228,206,263][k]
     c.save();c.translate(x,y);c.rotate(seed()*.113-.076)
     fill(c,'M-21 16L117 -2L135 220H-10Z',['#365565','#193447','#48636d'],[-25,-12,170,252],1.39,k+414,2,.64,'#203444')
     fill(c,'M-39 19L44 -68L94 -33L89 -76L106 -75L111 -23L147 -1Z',['#23364e','#1c2634','#365267'],[-50,-81,211,111],-.67,k+774,3,.81,'#1a2d3f')
     for(let i=0;i<3;i++)for(let j=0;j<2;j++){
       let x=i*39-1,y=40-i*4+j*64
       if(seed()>.33)continue
       flat(c,box(x,y,16,28),'#dbb981')
       mark(c,x,y+11,x+18,y+10,'#385165',2.5)
     }
     c.restore()
   }
   fill(c,'M-8 336Q136 262 270 324Q488 406 753 308Q826 280 969 320V460H-11Z',night,[-11,269,988,200],-.72,142,0,.82)
   for(let j=0;j<71;j++){
     let x=seed()*955,y=seed()*346+46
     mark(c,x,y,x-6+seed()*3,y+8+seed()*33,'#cfebc036',1+seed())
   }
   // The two quarters are divided by an old timber transom.
   wood(c,870,-9,64,456,oak,24);wood(c,880,-5,17,448,honey,43)
   wood(c,933,-10,49,468,honey,45)
   wood(c,-12,390,993,63,shade,96)
   wood(c,-11,398,983,34,oak,199)
   line(c,'M-7 402Q131 410 244 403T543 403M591 406L968 400M-13 436Q450 430 969 435',3.4,'#cb8357')
   for(const x of [52,107,703,810,838])tack(c,x,415)
   // The folded raspberry awning hangs over the top of the glass.
   fill(c,'M-11 -4H971V233Q926 239 861 176Q715 179 708 118Q643 140 600 103Q474 167 364 107Q259 179 172 153Q64 263 -18 224Z',shade,[-5,-9,982,267],.91,955,4,.91,'#382638')
   fill(c,'M-13 -10H982V203Q915 201 846 134Q755 160 708 67Q666 118 592 68Q465 138 349 73Q250 144 168 121Q78 228 -14 184Z',['#903f4c','#642d45','#b66150'],[-8,-7,980,256],1.26,605,4,.95,dark)
   const d='M-18 169Q62 213 165 100Q244 132 345 51Q471 117 591 48Q659 96 704 48Q756 140 848 115Q916 181 977 189'
   line(c,d,5,'#e0a76b')
   for(const [x,y] of [[39,177],[164,105],[346,55],[595,54],[708,51],[848,120],[938,172]]){
     line(c,'M'+x+' '+y+'q-31 -35 -20 -111',4,'#67273a')
   }
 }
 function cabinet(c){
   // Sloped edge and drawers continue below the existing table. Leave space
   // for the chest of the bird, which the original square cropped at the neck.
   const seed=rng(270)
   fill(c,box(-5,-6,972,468),shade,[-7,-9,984,458],1.58,642,0,.97)
   wood(c,-12,-3,996,45,oak,603)
   line(c,'M-11 5L259 3L307 8L426 4L968 3M-11 33Q302 35 565 31T987 32',4,'#d9915f')
   wood(c,-11,38,996,23,shade,348)
   for(const x of [29,65,481,589,912])tack(c,x,19,8)
   for(let j=2;j>=0;j--)for(let k=0;k<3;k++){
     let x=21+325*k,y=78+151*j
     c.save();c.translate(x,y);c.rotate(seed()*.02-.012)
     wood(c,-13,-8,304,140,oak,601+3*j+k)
     flat(c,box(0,0,280,123),'#2e2636',3,dark)
     const open=j===0&&k===1
     if(open){
       // A stack of old letters under the drawer's lip.
       for(const [dx,dy,w,h,r,t] of [[19,19,127,92,-.09,'#d49662'],[90,17,174,98,.08,'#fcda9c'],[54,42,119,95,-.11,'#ecb974']]){
         c.save();c.translate(dx,dy);c.rotate(r)
         flat(c,box(0,0,w,h),t,3,'#794136')
         line(c,'M1 2L'+w*.54+' '+h*.62+'L'+w+' 2',3,'#9d5944')
         c.restore()
       }
     }
     c.translate(0,open?41:5)
     wood(c,2,1,275,110,['#aa5542','#6f2e38','#c6714e'],176+3*j+k)
     wood(c,7,4,261,13,oak,806+3*j+k)
     for(const x of [17,255])tack(c,x,94,4.3)
     flat(c,ring(138,64,48,17,1.18),'#632639')
     for(const x of [109,169])flat(c,ring(x,51,8,11,.7),'#652938')
     line(c,'M109 52C96 81 172 86 169 51',12,dark)
     line(c,'M109 52C96 81 172 86 169 51',6.2,'#ce8d59')
     c.restore()
   }
 }
 function tall(){
   const scene=make(),outside=plate(960,450,clerestory,1.4),drawers=plate(960,455,cabinet,1.4)
   return function(c,t){
     c.save();c.lineCap=c.lineJoin='round'
     // Painted underlay keeps the seams opaque even in a tiny phone preview.
     c.fillStyle='#613747';c.fillRect(0,0,960,1707)
     const u=E(3.92,5.81,t),k=1+.485*u
     const slide=E(.78,2.1,t)-E(3.52,4.64,t)
     const zoom=1+.56*u,mid=450-37*slide+95*u
     c.translate(480,960*8/9);c.scale(zoom,zoom);c.translate(-480-159*u,-mid)
     outside(c,0,-448,960,456);drawers(c,0,892,960,461)
     // The wire continues into a single nail directly above the actor.
     tack(c,386,-14,9)
     c.translate(480+151*u,450+111*u);c.scale(1/k,1/k);c.translate(-480,-450)
     scene(c,t)
     c.restore()
   }
 }
 return {make,portrait,tall}
})()

;
/* 天刚亮了一下 · 没睡的山
   The cut line is her forehead. The three first leaks, the longer peek,
   and the release open five different eyes on the far hillside. */
const BowLash=(()=>{
  const {plate,fill,line,flat}=LostArt,{ring,rng,mark}=LensBlink.brush
  const {ease:E,stages:S}=BowBird
  const {PI,sin,cos,atan2,hypot,min,max}=Math
  const ink='#241e24',cream='#fff0ce',berry=['#a68bb6','#684f7f','#d6b8c7']
  const pulse=(t,a,b,c,d)=>E(a,b,t)*(1-E(c,d,t))
  const leaks=[[1.65,.35],[2.58,.49],[3.52,.65],[4.75,.83]]
  const ridge=x=>527-150*sin(PI*x/960)
  function sky(c,day,tall=false){
    const r=rng(658)
    const blue=day?['#fadb92','#ed9845','#fff2bb']:['#18385d','#192741','#285081']
    if(tall){
      fill(c,'M-9 -420H970V809H-9Z',blue,[-7,-420,977,1230],-.54,114,0,.47)
      const h=rng(1067),cap=day?['#efad4a','#cd7339','#ffec8c']:['#142747','#0e1e39','#304572']
      fill(c,'M-14 -423H981V-206 Q820 -299 681 -240 Q367 -137 197 -139 Q121 -146 -19 -87Z',cap,[-19,-423,1008,358],-.43,806,0,.68)
      for(let i=0;i<155;i++){
        const x=h()*1041-90,y=-106-160*sin((x+28)/432)+h()*66
        mark(c,x,y,x+h()*88+21,y-12-h()*21,h()>.5?cap[0]+'98':blue[0]+'7e',h()*15+4)
      }
      if(!day){
        for(let i=0;i<101;i++){
          const x=h()*973,y=-410+h()*414,z=.71+h()**2*2.6
          mark(c,x,y,x+1,y+h()*2,cream+'d2',z)
          if(i%12===0){
            mark(c,x-4,y,x+5,y-1,cream,2.1)
            mark(c,x-1,y-5,x+.5,y+7,cream,1.72)
          }
        }
      }
    }else fill(c,'M-9 -12H970V809H-9Z',blue,[-7,-9,977,815],-.54,114,0,.47)
    const mid=day?['#f5b344','#da772b','#ffe3a0']:['#275588','#173b5f','#4c799a']
    const band='M-12 381 Q131 355 294 277 Q388 244 474 267 Q579 323 746 267 Q875 216 976 234 L967 816H-10Z'
    fill(c,band,mid,[-10,193,983,620],-.46,688,0,.49)
    for(let j=0;j<122;j++){
      const x=r()*1057-47,y=303+74*cos((x+130)/85)+(r()-.5)*101
      mark(c,x,y,x+18+r()*48,y-25-r()*36,r()<.45?mid[0]+'80':blue[0]+'90',3+r()*11)
    }
    const tone=day?['#809c83','#416965','#bfd594']:['#456f87','#234c62','#61989f']
    fill(c,'M-28 554L211 393 Q251 383 279 401 L399 457 Q470 434 618 324 Q663 293 695 319 L826 412 L982 286 L984 818H-24Z',
      tone,[-29,286,1020,527],-1.08,709,0,.62)
    const water=day?['#79a49a','#357f7a','#e7d98b']:['#224964','#183254','#3a718b']
    fill(c,'M-4 583 Q408 613 967 528 L976 810 H-19Z',water,[-6,531,987,287],-.08,702,0,.51)
    for(let j=0;j<124;j++){
      const x=300+r()*628,y=594+r()*184
      mark(c,x,y,x+r()*67+9,y-1-r()*4,r()<.33?water[1]:water[2],r()*2.1+.67)
    }
    const tree=day?'#316762':'#214258'
    for(let j=0;j<45;j++){
      const x=160+r()*860,y=574+cos(x/62)*23+r()*10,h=36+r()**2*85
      mark(c,x,y-h,x-1,y+13,tree,3)
      for(let k=0;k<21;k++){
        const s=.11+.87*r()
        mark(c,x,y-h+s*h,x+(r()-.5)*s*52, y-h+s*h+15+r()*8,tree,2.1+3.3*r())
      }
    }
    if(!day){
      for(let j=0;j<89;j++){
        const x=r()*975,y=r()**1.21*318
        const size=.71+r()**4*2.4
        mark(c,x,y,x+r()*2,y+r()*3,cream+'c2',size)
        if(j%9===0){
          mark(c,x-4,y+.7,x+5,y,cream,1.62)
          mark(c,x+.5,y-5,x+1,y+7,cream,2.1)
        }
      }
    }
  }
  function purple(c){
    const body=new Path2D()
    body.moveTo(-107,1346)
    body.bezierCurveTo(-53,979,-128,694,0,527)
    for(let x=0;x<=960;x+=2)body.lineTo(x,ridge(x))
    body.bezierCurveTo(1046,570,1062,743,1072,869)
    body.quadraticCurveTo(1105,1190,1173,1346)
    body.closePath()
    fill(c,body,berry,[-127,362,1301,992],1.74,990,9.1,1.04,ink)
    c.save();c.clip(body)
    const r=rng(41)
    for(let j=0;j<2005;j++){
      const x=r()*1216-96,y=395+r()*894,l=20+r()**2*116
      const dx=(x-465)*(.146+r()*.126)*l/101
      mark(c,x,y,x+dx,y+l,r()<.5?'#553a71a1':'#fff2c5a6',.91+r()**3*4.1)
      if(j%7===1)mark(c,x+3,y+8,x+6+dx,y+l,'#44295259',.9+r()*2)
    }
    for(let j=0;j<52;j++){
      const x=-25+r()*1091,y=422+r()*822
      mark(c,x,y,x+(x-456)*.046,y+27+r()*55,ink+'b6',2+r()*2.53)
    }
    c.restore()
  }
  function sunWatcher(c){
    const body='M6 624 Q28 433 57 257 Q74 131 147 67 L185 37 L170 52 Q222 18 267 35 L294 24 L283 44 Q369 97 382 252 L433 631Z'
    fill(c,body,['#f9a914','#d77214','#ffcf44'],[2,25,431,603],1.73,569,5.6,1.14)
    const r=rng(292)
    c.save();c.clip(new Path2D(body))
    for(let j=0;j<297;j++){
      let x=21+r()*385,y=r()*544
      mark(c,x,y,x-3+(x-211)*.13,y+16+r()*44,r()<.51?'#af4b1e98':'#fff8cbcc',1+r()*2.5)
    }
    c.restore()
    for(let j=0;j<27;j++){
      const x=110+170*r(),y=50+Math.pow((x-216)/102,2)*53
      mark(c,x,y,x-20,y+25+r()*14,r()>.94?ink:'#e09318',2+r()*2.9)
    }
    for(let j=0;j<41;j++){
      const x=140+r()*128,y=62+(x-232)**2*.0031,l=18+r()*27
      mark(c,x,y,x+l*.54,y-l,r()<.54?'#ffd264':'#ee9915',1.49+r()*4.25)
      if(j%4===1)mark(c,x+4,y+3,x+l*.43,y-l+5,'#fff0c3',1.28)
    }
  }
  function shore(c,tall=false){
    const r=rng(444)
    for(let k=0;k<2;k++){
      const dark=k?'#132f46':'#255659'
      const floor=new Path2D()
      floor.moveTo(-11,tall?517:316)
      for(let x=-12;x<=986;x+=7){
        const y=116+61*k+51*sin(PI*(x+23)/956)+36*cos((x+58)/94)-.000154*(x-444)**2
        floor.lineTo(x,y+r()*10)
        if(r()<.66){
          let h=13+r()**2*49
          mark(c,x,y+8,x+8,y-h,dark,3.5)
          for(let j=0;j<6;j++){
            const side=j%2?-1:1,b=y-j/7*h
            mark(c,x+j,b,x+j+side*(4+r()*17),b-11-r()*9,dark,3+r()*2.9)
          }
        }
      }
      floor.lineTo(985,tall?520:332);floor.closePath()
      fill(c,floor,[dark,k?'#12243d':'#22414b',k?'#31546a':'#397660'],[0,-18,960,tall?531:327],-1.21,54+k,0,.67)
    }
    for(let j=0;j<48;j++){
      const x=r()*960,y=182+r()*114,height=56+r()*92
      const dx=r()*43-24
      mark(c,x,y,x+dx,y-height,ink,2.1)
      if(j%2){
        mark(c,x+dx,y-height,x+dx+dx*.12,y-height-8-r()*13,'#283345',4.5)
      }else{
        const a=2.4+r()*3.2
        flat(c,ring(x+dx,y-height,a,a,.24),'#b1cdc8',1.3,'#244356')
        mark(c,x+dx-a*.38,y-height-2,x+dx,y-height-3,cream,1.92)
      }
    }
  }
  // The portrait frame includes the pool downhill. Its far edge runs behind
  // the grasses. Only slivers of light ripple on it, never a second paper sun.
  function pool(c){
    const rngWater=rng(817)
    const rim='M-14 47 Q78 75 193 56 Q412 27 537 64 T988 34 V544 H-14Z'
    fill(c,rim,['#1d536b','#163451','#3e8290'],[-20,22,1004,534],-.069,810,0,.69)
    c.save();c.clip(new Path2D(rim))
    for(let i=0;i<830;i++){
      const h=rngWater,x=h()*1014-54,y=48+h()*461,b=.9+3.2*h(),u=15+h()**2*115
      mark(c,x,y,x+u,y+1-h()*6,h()<.62?'#112f52bb':'#488795c5',b)
      if(h()>.7)mark(c,x+4,y+2,x+u*.67,y+h()*3,'#e1dda092',.4+h()*1.6)
    }
    for(let i=0;i<98;i++){
      const x=rngWater()*940,y=51+236*rngWater(),u=rngWater()*17+4
      mark(c,x,y,x+u,y+.6,cream+'aa',.83+1.47*rngWater())
    }
    for(let i=0;i<18;i++){
      const x=rngWater()*910,y=76+229*rngWater()
      mark(c,x-7,y,x+6,y-1,cream+'dc',2)
      mark(c,x-1,y-4,x+1,y+4,cream+'de',1.65)
    }
    c.restore()
  }
  function reeds(c){
    const r=rng(804)
    for(const side of [1,-1]){
      c.save()
      if(side<0){c.translate(960,0);c.scale(-1,1)}
      fill(c,'M-18 27 Q76 38 113 113 Q167 178 304 222 Q108 255 64 288 Q37 360 201 407 L214 548 H-18Z',
        ['#12374a','#162845','#286357'],[-20,10,346,538],-1.17,880+side,0,.84)
      for(let i=0;i<69;i++){
        const x=12+r()*224,y=144+r()*70+x*.19,b=32+r()**2*150,dx=(r()-.42)*85
        if(x>131&&y<190)continue
        const dye=r()<.65?'#163246':'#1d4d50'
        mark(c,x,y,x+dx,y-b,dye,1+r()*5.5)
        for(let j=0;j<6;j++){
          const u=.13+r()*.73,tip=x+u*dx
          mark(c,tip,y-u*b,tip+dx*.19+(j%2?-1:1)*(r()*31+13),y-u*b-r()*32-13,dye,3.5+r()*7.5)
        }
        if(i%6===0){
          mark(c,x+dx,y-b,x+dx*1.06,y-b-18,dye,9)
          mark(c,x+dx,y-b-7,x+dx*1.07,y-b-21,'#9ea779',2)
        }
      }
      c.restore()
    }
    fill(c,'M-12 195 Q69 251 81 290 Q116 370 301 403 Q492 435 647 358 Q811 263 980 330 V567H-14Z',
      ['#112843','#15203b','#26526b'],[-16,173,1024,384],-1.14,153,0,.89)
    for(let i=0;i<89;i++){
      const x=r()*1020-44,y=410+(x<760?19*sin(x/115):0)+r()*117,b=45+r()**2*(x>320&&x<625?64:158),dx=(r()-.5)*109
      const col=r()<.76?'#12364d':'#32615f'
      mark(c,x,y,x+dx,y-b,col,2.21+r()*4.2)
      if(i%3===2){
        const a=4+r()*3
        flat(c,ring(x+dx,y-b,a,a*1.14,.5),'#a5bfb7',1.8,'#102846')
        mark(c,x+dx-2,y-b-1,x+dx,y-b-4,cream,2.24)
      }
    }
  }
  function make(portrait=false){
    const extra=portrait?410:0
    const skyLayer=daytime=>plate(960,798+extra,c=>{if(portrait)c.translate(0,extra);sky(c,daytime,portrait)},1.25)
    const night=skyLayer(false)
    const day=skyLayer(true)
    const violet=plate(1320,1020,c=>{c.translate(130,-346);purple(c)},1.25)
    const honey=plate(442,635,sunWatcher,1.5)
    const bank=plate(960,portrait?480:310,c=>shore(c,portrait),1.25)
    const lake=portrait&&plate(960,538,pool,1.125)
    const rim=portrait&&plate(960,538,reeds,1.125)
    const paper=plate(163,163,c=>{
      c.translate(81,81)
      fill(c,ring(0,0,73,72,1.2),['#ee4225','#bb2619','#ff7335'],[-77,-77,153,151],-1.39,313,4.4,1.22,'#572822')
      line(c,'M-48 -37 Q-31 -59 -8 -59',3.4,'#ffc16b')
    },1.6)
    const rays=plate(934,601,c=>{
      const r=rng(166)
      for(let j=0;j<32;j++){
        const a=2*PI*(r()*.47+j)/32,dist=55+17*r(),x=cos(a),y=sin(a),end=dist+22+r()**1.32*116
        for(let u=0;u<6;u++){
          let b=(u-2.5)*1.4,v=1.1+r()*3.18,a0=dist+r()*17,a1=end-r()*17
          mark(c,456+a0*x+b*y,226+a0*y-b*x,456+a1*x+.51*b*y,226+a1*y-.51*b*x,r()<.52?'#ffcd55ad':'#fff1b5c9',v)
        }
        for(let l=0;l<61;l++){
          let b=(r()-.5)*17,h=dist+r()*(end-dist),z=h+r()*11
          mark(c,456+h*x+b*y,226+h*y-b*x,456+z*x+(b+.56)*y,226+z*y-b*x,r()<.27?'#f29b38cb':'#fff3bcdc',.5+r()*1.74)
        }
      }
    },1.25)
    const spark=plate(357,92,c=>{
      const r=rng(506)
      for(const dir of [-1,1])for(let lane=-1;lane<2;lane++){
        const dx=dir*(lane===0?119:83)+dir*r()*8
        for(let j=0;j<42;j++){
          const h=r(),u=(1-h)*50*dir+dx*h,v=lane*(4+19*h)
          const x=178+u,y=43+v+r()*6
          mark(c,x,y,x+r()*dir*16,y+lane*3*r(),r()>.38?'#fff4abce':'#ffb444dc',.45+r()*1.89)
        }
      }
    },1.25)
    // All five irises acquire the same target one at a time.
    const eyes=[[146,187],[220,166],[296,150],[190,250],[267,230]]
    function watcher(c,t,X,Y){
      c.save();c.translate(561,365)
      honey(c)
      const blink=pulse(t,8.015,8.105,8.194,8.36)
      eyes.forEach(([x,y],i)=>{
        const stamp=[1.76,2.69,3.63,4.86,7.51][i]
        const opened=E(stamp,stamp+.141,t)*(1-blink)
        const theta=atan2(Y-y-365,X-x-561)
        const d=ring(x,y,26.3,27.4,.75)
        flat(c,d,cream,3.7)
        c.save();c.clip(d)
        const p=sin((i+1)*2.4)
        if(opened<.18){
          const path=new Path2D()
          path.moveTo(x-16,y);path.quadraticCurveTo(x-2,y+13,x+16,y-3)
          line(c,path,3.7)
        }else{
          const q=.53+.43*opened
          flat(c,ring(x+q*16*cos(theta),y+opened*(16*sin(theta)+p),8.1,10*opened,.32),ink)
        }
        c.restore()
      })
      const r=rng(300+Math.floor(t*7)%6)
      for(let j=0;j<58;j++){
        const x=67+r()*273,y=289+157*r()
        mark(c,x,y,x-2,y+3+r()*19,'#fff5bd91',.86+r()*1.05)
      }
      c.restore()
    }
    // A pulse does not make a second sun. It only rotates the one paper disc
    // from edge-on to face-on while the eyelashes holding it fan outward.
    function pose(t){
      const leak=leaks.reduce((v,[a,k],i)=>v+k*pulse(t,a-.091,a+.057,a+(i===3?.38:.092),a+(i===3?.503:.207)),0)
      const cast=E(5.965,6.436,t),caught=E(.817,1.051,t)
      const open=1-caught+leak*.57+cast
      const fan=1-caught+leak+cast
      const down=23*pulse(t,5.74,6.02,6.041,6.353)-14*pulse(t,6.105,6.414,6.478,6.873)
      const k=1-.425*E(.794,1.594,t),x=-57*E(.794,1.594,t),y=137*E(.794,1.594,t)+down
      const eX=x+480*k,eY=y+623*k
      let X,Y,roll=0,dot=k,face=1
      if(t<1.197){
        const [px,a,b]=S(t,[[0,188,.36,.84],[.26,351,-.57,.52],[.534,424,.41,.81],[.71,536,.98,.51],[.914,474,-.18,.92],[1.105,481,.04,.54],[1.197,480,0,.18]])
        const py=t<1.105?-86+286*t+382*t*t:696-18*E(1.105,1.197,t)
        X=x+k*px;Y=y+k*py-(portrait?419*(1-E(.02,.923,t)):0);roll=a;face=b
      }else{
        X=eX;Y=eY+k*(55+42*leak+51*cast)
        face=.18+.84*leak+.765*cast
      }
      if(t>6.27){
        const u=E(6.27,7.638,t),rise=E(6.27,7.53,t)
        X=eX+265*u+138*sin(PI*u)*(1-u)**1.44
        Y+= (189-Y)*rise
        roll=-.42*sin(2*PI*rise)
        face=face*(1-.49*pulse(t,6.62,6.86,6.88,7.275))+.055*u
      }
      return {open,fan,cast,caught,leak,k,x,y,eX,eY,X,Y,roll,dot,face}
    }
    function ownEye(c,t,o){
      const open=o.open,top=13-104*open,bottom=13+85*open
      const p=new Path2D()
      p.moveTo(-120,7)
      p.bezierCurveTo(-115,top*1.32,88,top*1.34,120,3)
      p.bezierCurveTo(121,bottom*1.32,-107,bottom*1.33,-120,7)
      p.closePath()
      for(const d of [-1,0,1]){
        const a=1-Math.abs(d)*.19
        const y=a*top
        line(c,'M'+(d*67)+' '+y+'L'+(d*104+2)+' '+(y-76+12*Math.abs(d)),6.8,ink)
      }
      if(open>.045){
        flat(c,p,cream,9.8)
        c.save();c.clip(p)
        const q=E(6.44,6.99,t),glance=pulse(t,4.90,5.033,5.25,5.53)+pulse(t,5.95,6.112,6.477,6.695)
        const angle=atan2(o.Y-o.eY,o.X-o.eX)
        const ahead=pulse(t,6.355,6.497,6.549,6.70)
        const gx=(62*cos(angle)+12*q)*(1-glance)+68*glance-13*ahead
        const gy=((48*sin(angle)-6*q)*(1-glance)+13*glance-51*ahead)*open
        flat(c,ring(gx,gy,25,33,1.03),ink)
        c.restore()
      }else line(c,'M-120 7Q-8 34 120 3',12.2,ink)
      return bottom
    }
    function lashes(c,o,d,t){
      const u=o.fan
      for(let j=-2;j<=2;j++){
        const a=Math.abs(j)
        const x=j*(30+17*u), y=d*(1-.084*a*a)+4
        const snap=t-6.03-(j+2)*.073
        const spring=pulse(snap,-.054,.035,.046,.177)-.19*pulse(snap,.113,.181,.194,.286)
        const dx=j*(7+28*u)+(j<0?-25:24)*spring,dy=(147-9*a)*(1-.19*o.cast)-37*spring
        const p=new Path2D()
        p.moveTo(x-8,y-4)
        p.quadraticCurveTo(x-10+dx*.35,y+dy*.41,x+dx-2,y+dy)
        p.lineTo(x+dx+3,y+dy+2)
        p.quadraticCurveTo(x+dx*.58+9,y+dy*.65,x+9,y-2)
        p.closePath()
        flat(c,p,ink,2.9)
        mark(c,x-4,y+8,x-4+dx*.75,y+dy*.76,'#63495094',2.2)
      }
    }
    function fog(c,t){
      const q=pulse(t,1.054,2.545,5.56,7.21)
      if(q<.001)return
      const r=rng(283)
      c.save()
      for(let k=0;k<3;k++){
        const px=370+(t-1.2)*12+15*k
        for(let j=0;j<79;j++){
          const x=px+r()*185,y=451+113*k+13*sin(x/41)+r()*36
          c.globalAlpha=q*(.068+.18*r())*(1-E(548,593,x))
          mark(c,x,y,x+r()*83+12,y-7*r(),cream,1.2+r()*4.6)
        }
      }
      c.restore()
    }
    return function(c,t){
      c.save();c.lineJoin=c.lineCap='round'
      c.beginPath();c.rect(0,0,960,portrait?960*16/9:900);c.clip()
      if(portrait)c.translate(0,(960*16/9-900)/2)
      const o=pose(t),daylight=E(8.061,8.631,t)
      night(c,0,-extra)
      if(daylight>.001){
        // Pigment spreads out from a single disc. A few short streaks
        // run ahead of the edge. The mountains and treetops stay registered.
        if(daylight>=.989)day(c,0,-extra)
        else for(let j=0;j<3;j++){
          const front=new Path2D()
          const radius=(portrait?851:681)*daylight**.71+38-j*32
          c.save()
          for(let k=0;k<=206;k++){
            const a=2*PI*k/206
            const rough=sin(a*11)*13+cos(a*19)*6+sin(a*89)*8+cos(a*31+3*j)*13
            const r=max(0,radius+rough)
            front.lineTo(o.X+r*cos(a),o.Y+r*sin(a))
          }
          front.closePath();c.clip(front)
          c.globalAlpha=[.24,.53,1][j];day(c,0,-extra);c.restore()
        }
      }
      const light=E(7.36,7.84,t)
      if(light){
        c.save();c.translate(o.X,o.Y);c.scale(.55+.45*light,.55+.45*light);c.globalAlpha=light
        rays(c,-456,-226);c.restore()
      }
      const zoom=E(.794,1.594,t)
      c.save();c.translate(414*(1-zoom),0)
      watcher(c,t,o.X,o.Y)
      c.restore()
      fog(c,t)
      c.save();c.translate(o.x,o.y);c.scale(o.k,o.k)
      violet(c,-130,346)
      const r=rng(170+Math.floor(t*7)%6)
      for(let j=0;j<202;j++){
        const x=86+r()*841,y=ridge(x)+37+r()*668
        mark(c,x,y,x+(x-469)*.017,y+7+r()*23,r()<.38?'#51366880':'#ffefca8a',.72+r()*1.43)
      }
      c.translate(480,623)
      const d=ownEye(c,t,o)
      c.restore()
      if(o.leak>.01){
        c.save();c.translate(o.X,o.Y)
        c.scale(.54+o.leak*.64,.58+o.leak*.55)
        c.globalAlpha=min(1,1.64*o.leak)
        spark(c,-178,-46);c.restore()
      }
      c.save();c.translate(o.X,o.Y);c.rotate(o.roll);c.scale(o.dot,o.dot*o.face);paper(c,-81,-81);c.restore()
      c.save();c.translate(o.eX,o.eY);c.scale(o.k,o.k);lashes(c,o,d,t);c.restore()
      bank(c,0,590+141*(1-zoom))
      if(portrait){
        c.save()
        c.translate(0,811+89*(1-zoom))
        lake(c)
        const gleam=E(7.14,7.76,t)
        if(gleam>0){
          const u=rng(66)
          c.save()
          for(let j=0;j<134;j++){
            const yy=95+306*u(),x=o.X+16*sin(yy/36+t*2.5)+(u()-.5)*(64+(yy-69)*.54)
            c.globalAlpha=gleam*(.42+u()*.55)
            mark(c,x-u()*32,yy,x+36*u(),yy-u()*3,u()<.67?'#ffc16b':'#f9e5a3',.91+u()**2*6.8)
          }
          c.restore()
        }
        rim(c)
        c.restore()
      }
      c.restore()
    }
  }
  return {make:()=>make(),tall:()=>make(true),sunWatcher}
})()

;
/* 瑞德试着不出声，维洛把那条藏不住的调子接了下去。 */
const BowSong=(()=>{
 const {fill,flat,line,plate,C}=LostArt,{mark,ring,rng}=LensBlink.brush
 const {dot,eye,stages:S,ease:E}=BowBird,{PI,sin,cos,abs}=Math
 const wave=(x,y=686)=>y+55*sin(x/64)
 const ink='#261f25'
 const pulse=(t,s,l)=>sin(PI*E(s,s+l,t)),blink=(t,...e)=>e.reduce((b,v)=>b+pulse(t,v-.079,.182),0)
 function make(tall=false){
   const rev=tall?403+1/3:0
   const night=plate(960,900+rev,c=>{
     if(tall)c.translate(0,rev)
     const f=rng(511)
     fill(c,tall?'M-21 -416H988V927H-20Z':'M-20 -19H990V927H-20Z',['#204275','#10254c','#255889'],[-10,-15-rev,1000,941+rev],-1.04,177,0,1.56)
     for(let j=0;j<132;j++){
       let x=f()*966,y=f()*(645+rev)-rev
       mark(c,x,y,x+2,y-4,'#ffdb95',1+f()*2.33)
       if(f()<.09)mark(c,x-4,y-5,x+6,y+2,'#ffdb95',2.6)
     }
     if(tall){
       fill(c,'M105 -263Q103 -191 212 -194Q105 -130 85 -217L80 -242Z',C.chalk,[62,-270,179,129],-.72,173,0)
       for(let j=0;j<3;j++)line(c,'M965 '+(-112+j*26)+'Q899 '+(-183+j*22)+' 816 '+(-104+j*26)+'t-156 42',4,'#7299ac')
       for(let i=0;i<115;i++){
         let x=f()*935,y=f()*535-411
         mark(c,x,y,x+2,y-4,milkColor(),1+f()*1.2)
       }
       function milkColor(){return f()>.4?'#ffefcc':'#97c6b4'}
     }
     const far='M-19 552 Q130 295 330 418 Q409 502 579 277 Q712 172 810 288 L983 161V930H-15Z'
     fill(c,far,['#127583','#144d6e','#369b95'],[-19,158,1031,707],1.09,135,0,1.41)
     fill(c,'M-16 541 Q127 501 300 605 Q436 680 710 478 Q846 405 982 452V917H-13Z',['#162c47','#0d1a39','#345471'],[-18,409,1023,552],1.93,501,0,1.72)
     for(let j=0;j<4;j++){
       let d='M-21 '+wave(-21,675+j*39)
       for(let x=0;x<=981;x+=4)d+='L'+x+' '+wave(x,675+j*39)
       line(c,d,3,'#ffffb7')
     }
   },1.25)
   const ridge=plate(960,300,c=>{
     let d='M-20 321 L-20 85'
     for(let x=-20;x<=980;x+=4)d+='L'+x+' '+(wave(x)-600)
     fill(c,d+' V327Z',['#fed388','#d79448','#fff1bc'],[-22,18,1010,311],-.22,788,5,1.12,'#2b1c28')
     const f=rng(432)
     for(let j=0;j<178;j++){
       let x=f()*962,y=41+f()*239
       if(y<wave(x)-590)continue
       mark(c,x,y,x+19+f()*48,y-2+f()*6,'#e99841',1+f()*3)
     }
   },1.25)
   const red=plate(322,770,c=>{
      let rough='M18 758Q17 445 54 201 L75 37 L82 88 Q108 43 149 10 L126 78 Q156 41 212 12 L181 72 Q230 32 274 13 L233 76 L273 61 L272 117 Q306 409 313 758'
      for(let i=309;i>=30;i-=14)rough+='l-5 '+(-14-i%19)+' l-9 '+(14+i%19)
      fill(c,rough+'Z',['#dc2d24','#af1a2d','#ff5d32'],[2,9,319,769],1.67,744,0,1.44)
      const r=rng(737)
      for(let j=0;j<86;j++){
       let x=71+r()*203,y=82+r()*618
       mark(c,x,y,x-r()*11,y+29+r()*62,j%4?'#a42a28b8':'#ffcc7c',1+r()*2.9)
      }
   },1.32)
   const water=tall?plate(960,503,c=>{
     fill(c,'M-4 -23H968V510H-4Z',C.teal,[-11,-23,985,561],-.064,463,0,1.58)
     const r=rng(4730)
     for(let j=0;j<182;j++){
       const x=932*r(),y=r()*492
       mark(c,x,y,x+68*r()+42,y+2*r(),j%3===0?'#3a8b87':'#183b53',3+r()*8)
     }
     for(let j=0;j<48;j++){
       const x=155+130*(r()-.5),y=r()*520
       mark(c,x,y,x+12+51*r(),y+3,'#ffe399',r()*5+.8)
     }
     fill(c,'M-5 419Q293 379 494 429T983 393V536H-5Z',C.navy,[-10,363,996,156],-.14,839,0)
     fill(c,'M-6 -7H980V159Q831 208 689 167T344 139Q128 203 -6 146Z',C.bark,[-10,-18,1005,213],1.38,725,5)
     for(let x=34;x<960;x+=77){line(c,'M'+x+' 8l-7 117',6,'#49372d');mark(c,x+6,37,x+3,132,'#e8aa67',3.1)}
     fill(c,'M-12 -11H980V88Q817 148 695 95T341 79Q159 133 -12 80Z',['#fed388','#d79448','#fff1bc'],[-13,-13,1012,171],-.22,911,7)
     for(let i=0;i<3;i++){const y=257+23*i;line(c,'M511 '+y+' q72 -39 129 -3t138 -3t202 -12',5,'#a0c690')}
   },1.25):null
   const disc=plate(124,124,c=>dot(c,62,62,57))
   const cream=plate(124,124,c=>dot(c,62,62,57,true))
   return (c,t)=>{
     c.save();c.lineJoin=c.lineCap='round';night(c)
     if(tall)c.translate(0,rev)
     const first=pulse(t,1.42,.52),two=pulse(t,2.89,.42),three=pulse(t,3.36,.57)
     const blow=first+two+three,laugh=pulse(t,6.72,.41)+pulse(t,7.05,.44)+pulse(t,7.51,.37)
     let [ax,ay,slit]=S(t,[[0,190,315,2],[.97,190,315,2],[1.31,183,328,1],[1.56,211,302,7],[2,185,314,2],[2.7,179,313,1],[3.14,212,321,9],[3.34,191,314,2],[3.67,222,300,8],[4.12,181,319,1],[5.09,199,303,0],[5.79,156,351,0],[6.06,235,279,19],[6.22,184,315,8],[6.55,194,308,2],[7.96,205,317,2]])
     const quiver=E(4.79,5.4,t)*(1-E(5.81,5.93,t))
     ax+=quiver*sin(t*47)*3.2+4*laugh;ay+=quiver*cos(t*47)*4-laugh*14
     const a=E(5.94,7.38,t),land=E(7.38,7.63,t)-E(7.63,8.08,t)
     let [x,y,tw]=S(t,[[0,424,-35,0],[.23,412,126,.18],[.48,383,220,1],[.68,337,332,1.65],[.94,190,404,2],[1.42,183,419,2],[1.74,368,349,3],[2.1,194,405,2],[2.92,186,399,2],[3.21,402,311,2.81],[3.43,235,369,3],[3.72,421,255,3.57],[4.51,189,396,4]])
     if(t>4.51&&t<5.94){x=ax;y=ay+85}
     if(t>=5.94){x=210+501*a;y=391-213*a-185*sin(PI*a)+land*35;tw=4+2*a}
     const [dx,dy]=S(t,[[0,.66,-.74],[.48,.88,-.39],[.69,.94,.14],[.98,.19,.97],[1.42,.19,.96],[1.76,.95,.3],[2,.83,.11],[2.88,.83,.11],[3.2,.98,.19],[3.43,.64,.77],[3.73,.96,0],[4.52,.04,.95],[5.73,.04,.96],[6.24,.84,-.48],[7.72,.96,.04]])
     // Both white rings are separate. The black stripe itself acts as the reed.
     c.save();c.translate(190,780)
     c.transform(1,0,(190-ax)/(780-ay),(780-ay)/465,0,0)
     red(c,-158,-616)
     const w=4+slit+13*laugh
     flat(c,`M-3 -477 Q${-7-w} -389 -16 -235 Q${1+w} -365 5 -474Z`,ink,2.6)
     const f=rng(762+Math.floor(t*7)%5)
     for(let j=0;j<87;j++){
       const sx=f()*203-98,sy=-426+366*f()
       if(abs(sx)<30)continue
       mark(c,sx,sy,sx-f()*4,sy+4+f()*12,j%3?'#ffbc8c97':'#7a112780',1+f()*1.8)
     }
     const lid=blink(t,1.51,3.67,6,7.17)
     eye(c,-45,-473,37,dx,dy,lid,1.12);eye(c,43,-470,35,dx,dy,lid,1.14)
     c.restore()
     for(let j=0;j<3;j++){
       let z=(t-[1.47,2.95,3.46][j])/[.6,.47,.65][j]
       if(z<=0||z>1)continue
       c.save();c.globalAlpha=sin(PI*z)*.87;c.translate(315+171*z,393-70*z)
       for(let k=0;k<3;k++)line(c,`M0 ${k*17-12} Q39 ${-30+k*21} 60 ${k*24-22} T${78+76*z} ${k*30-31}`,3+k,'#ffedaa')
       c.restore()
     }
     const stems=[]
     for(let i=0;i<4;i++){
       const T=t-i*.053,turn=E(1.69,1.87,T)
       const step=E(2.9,3.2,T)*(1-E(4.62,5.04,T))*cos((T-3.2)*PI*3.8)
       const nod=E(6,6.73,T)*(1-E(7.23,7.42,T))
       const bx=[548,653,751,855][i],xx=[537,639,743,850][i]-turn*20+step*38-nod*34+E(6.13,7.27,t)*[7,15,-12,-33][i]
       const yy=[458,367,276,401][i]+step*37-nod*34+(i===2?land*35:land*13)
       const ctrl=bx-step*68+21*nod,d=`M${bx} 837 Q${ctrl} ${yy+145} ${xx} ${yy}`
       line(c,d,32,'#0a2e32');line(c,d,23,'#41935a');line(c,`M${bx+3} 837 Q${ctrl+5} ${yy+143} ${xx+5} ${yy}`,4.3,'#94b95d')
       stems.push([xx,yy,T,turn])
     }
     for(const [i,[xx,yy,T,u]] of stems.entries()){
       const watch=E(5.86,6.18,T),len=Math.max(35,Math.hypot(x-xx,y-yy))
       eye(c,xx,yy,[46,41,47,40][i],([-.1,.94,.67,-.4][i]*(1-u)-.94*u)*(1-watch)+(x-xx)/len*watch,([.99,-.13,.67,.77][i]*(1-u)-.16*u)*(1-watch)+(y-yy)/len*watch,blink(T,1.73,3.97,5.97,8.37),1.06)
     }
     ridge(c,0,600)
     if(tall)water(c,0,807)
     c.save();c.translate(x,y)
     const flip=cos(PI*tw)
     c.rotate(.75*sin(PI*tw));c.scale(Math.max(.063,abs(flip)),1)
     if(t>4.4&&t<5.94){flat(c,ring(0,0,60,60,2.3),'#ffe5b0',3)}
     ;(flip>=0?disc:cream)(c,-55,-55,110,110)
     c.restore();c.restore()
   }
 }
 return {make,tall:()=>make(true)}
})()

;
/* 手剪短响，薄纸，无人说话。所有声音都从白噪与短正弦起。 */
const BowEar=(()=>{
 const scores=[
 [[.36,'paper',.55,-.8],[.91,'crease',.34,-.45],...[1.97,2.57,3.10,3.55,3.95].map((t,i)=>[t,'tock',.46+i*.075,-.8+.21*i,574-36*i]),
 [4.84,'prick',.84,.29],[4.95,'tock',.6,.27,811],[5.17,'tock',.4,.21,655],[5.42,'tock',.21,.23,640],[5.64,'tap',.21,.04],
 [6.51,'prick',.65,.32],[6.66,'breeze',.28,.2],[7.04,'crease',.25,.02],[7.44,'tock',.46,.14,630],[7.69,'tap',.39,.12],[8.46,'tap',.17,.42]],
 [[.27,'paper',.41,-.2],...[1.65,2.58,3.52,4.75].map((t,i)=>[t,'tock',.24+.046*i,-.43,331+i*71]),
 ...Array.from({length:6},(_,i)=>[6.03+i*.073,'tock',.3+.037*i,-.41+i*.07,315+i*76]),
 [6.52,'breeze',.91,.22],[7.65,'tap',.5,.51],[8.1,'crease',.56,.5]],
 [[.24,'paper',.34,-.64],[.94,'tap',.57,-.58],[1.48,'note',.43,-.58,613,801,.28],
 [1.85,'crease',.34,.62],[2.1,'tap',.38,-.6],[2.94,'note',.41,-.58,620,842,.21],[3.41,'note',.49,-.58,813,523,.36],
 ...[3.12,3.35,3.63,3.9].map((t,i)=>[t,'tock',.32,.02+.23*i,428+i*41]),
 [4.52,'tap',.74,-.59],[5.02,'paper',.33,-.6],[5.95,'tock',.95,-.58,286],[6.02,'breeze',.65,-.13],
 [6.73,'note',.31,-.57,409,497,.17],[7.07,'note',.25,-.57,457,416,.17],[7.38,'tock',.65,.56,582],[7.54,'note',.19,-.57,323,422,.15],[8.38,'crease',.44,.36]]
 ]
 function make(context){
   let ac=context,live=!!context,enable=true,vol=null,tail=[],seed=781,count=0
   const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
   function ready(){
     if(!ac)return
     if(vol===null){vol=ac.createGain();vol.gain.value=enable?.86:0;vol.connect(ac.destination)}
   }
   function on(){
      if(!enable)return
      try{
        if(!ac)ac=new (window.AudioContext||window.webkitAudioContext)()
        ready()
        if(!live&&ac.state==='suspended')ac.resume()?.catch(()=>{})
      }catch{}
   }
   const hush=()=>{
      for(const node of tail)try{node.stop()}catch{}
      tail=[]
   }
   function play(kind,w=1,pan=0,f=351,g=425,d=.22,start){
      if(!ac||!enable)return
      ready();count++
      const at=start??ac.currentTime+.005
      const line=(t,len,level,hz,endhz,noise=0,att=.006,drop=.84)=>{
        const n=noise?ac.createBufferSource():ac.createOscillator()
        const amp=ac.createGain()
        let output=amp
        if(ac.createStereoPanner){output=ac.createStereoPanner();output.pan.value=pan; amp.connect(output)}
        output.connect(vol)
        if(noise){
          const nFrames=Math.ceil(ac.sampleRate*(len+.02)),buf=ac.createBuffer(1,nFrames,ac.sampleRate)
          const data=buf.getChannelData(0)
          for(let i=0;i<data.length;i++)data[i]=(2*random()-1)*(.76+.17*Math.cos(i*0.00102)+.07*Math.cos(i*.0062))
          n.buffer=buf;const filter=ac.createBiquadFilter();filter.type='bandpass';filter.Q.value=noise
          filter.frequency.setValueAtTime(hz,t);filter.frequency.exponentialRampToValueAtTime(endhz,t+len)
          n.connect(filter);filter.connect(amp)
        }else{
          n.type='sine';n.frequency.setValueAtTime(hz,t);n.frequency.exponentialRampToValueAtTime(endhz,t+len*.76)
          n.connect(amp)
        }
        const a=amp.gain
        a.setValueAtTime(.00001,t);a.linearRampToValueAtTime(level*w,t+att)
        a.exponentialRampToValueAtTime(.00001,t+len*drop)
        n.start(t);n.stop(t+len+.01);tail.push(n)
        n.onended=()=>{tail=tail.filter(v=>v!==n)}
      }
      const tick=(t,x)=>{line(t,.11,.32*x,5040,1850,1.3);line(t+.005,.111,.18*x,212,153);line(t+.012,.114,.17*x,2300,3360,1.1)}
      switch(kind){
       case 'cut':line(at,.12,.22,1865,5130,1.58,.025);tick(at+.045,.85);break
       case 'prick':tick(at,.7);line(at,.265,.122,1135,1346);line(at+.028,.319,.087,650,584);break
       case 'paper':for(let j=0;j<6;j++){line(at+j*.109,.25,.16+random()*.18,1150+random()*1140,4390,1.81,.043)}break
       case 'breeze':line(at,1.57,.38,362,1111,1.76,.327);line(at+.15,1.26,.16,3192,553,1.5,.224);break
       case 'crease':line(at,.24,.23,1571,3244,1,.019);line(at+.056,.2,.19,2843,643,1.2);break
       case 'note':line(at,d+.17,.245,f,g,0,.043);line(at+.018,d+.05,.035,f*2,g*2,0,.057);line(at,d+.18,.13,880,1561,1.09,.046);break
       case 'tock':line(at,.23,.23,f,f*.64);line(at,.305,.13,f*.49,f*.51);line(at,.095,.18,1520,1104,.87);break
       default:line(at,.144,.25,690,475,1.2);line(at,.219,.15,442,213)
      }
   }
   return {on,hush,play,close(){hush();if(ac&&!live)ac.close()?.catch(()=>{});ac=null},
     enabled(v){if(v==null)return enable;enable=v;if(v)on();else hush();if(vol)vol.gain.value=v?.86:0},
     cue(i,l,r,scheduled=false){
       for(let [t,k,w,pan,f,g,d] of scores[i])if(l<t&&t<=r)play(k,w,pan,f,g,d,scheduled?t:undefined)
     },get count(){return count}}
 }
 return {scores,make}
})()

;
/* 从这儿拆 · 航空邮笺
   Each stamp contains the complete animated still, 16:15. The drawn edges
   outside are strips of folded paper with a different route for the orange dot. */
const BowSouvenir=(()=>{
 const {fill,flat,line}=LostArt,{rng,mark,ring}=LensBlink.brush
 const {sin,cos,PI}=Math
 const body='"STKaiti","KaiTi","Kaiti SC","Songti SC","SimSun","Microsoft YaHei",serif'
 const sans='"Microsoft YaHei","PingFang SC","Noto Sans CJK SC",sans-serif'
 const blue='#12385b',night='#122e50',deep='#0c233c',red='#c83526',cream='#fff0c5',ochre='#ffbf4f',ink='#242135'
 const gold=['#eba646','#b9642d','#ffda73'],paper=['#ffebbc','#deb178','#fff4da']
 // The main title is drawn stroke by stroke, with dry pigment all the way
 // through the stroke, so it does not depend on the viewer's display font.
 const title=[
   ['M24 10 Q22 65 4 84','M21 43 Q32 55 39 69','M69 4 Q66 62 36 94','M67 42 Q76 72 95 85'],
   ['M54 4L61 14','M33 26Q59 23 91 21','M79 30Q66 55 36 68','M43 35Q67 52 82 68',
    'M9 11L19 23','M4 43L19 40L12 57Q26 62 9 80','M5 84Q18 72 31 78Q65 91 96 82'],
   ['M32 13Q35 68 5 90','M64 7Q59 45 59 77Q59 89 77 85Q94 85 94 65'],
   ['M7 28L36 23','M24 4Q25 31 21 83Q20 94 9 84','M3 60L34 42',
    'M84 5Q71 14 50 19','M49 18Q51 69 33 88','M49 41L94 35','M73 38L72 93','M59 58L94 75']
 ]
 function brush(c,d,w,col,seed){
   let p=new Path2D(d),r=rng(seed)
   c.save();c.strokeStyle=col;c.lineJoin='round';c.lineCap='round';c.lineWidth=w*.77;c.stroke(p)
   for(let i=0;i<52;i++){
     let a=i*2.39996,b=w*(.17+.39*r())
     c.save();c.translate(b*cos(a),b*sin(a));c.globalAlpha=.24+.65*r()
     c.lineWidth=w*(.022+.105*r());c.setLineDash([2+r()*17,1+r()*4,4+r()*10,.4+r()*6])
     c.stroke(p);c.restore()
   }
   c.restore()
 }
 function type(c,s,x,y,size,col,align='left',family=body,weight=700,space=0){
   c.save();c.fillStyle=col;c.font=weight+' '+size+'px '+family
   if('letterSpacing' in c)c.letterSpacing=space+'px'
   c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y);c.restore()
 }
 function mail(c){
   const r=rng(159)
   c.fillStyle='#fff0cc';c.fillRect(0,0,1080,1920)
   for(let j=0;j<17000;j++){
      const x=r()*1080,y=r()*1920
      if(x>51&&x<1027&&y>324&&y<1687)continue
      const d=r()**5
      mark(c,x,y,x+2+d*18,y-1-4*d,r()<.52?'#a3571f18':'#fffdf49a',.3+r()*1.8)
   }
   // The red and blue airmail bars are hand-cut, including the corner marks.
   for(let j=0;j<4;j++){
      const w=[1080,1920,1080,1920][j],n=j%2?31:17
      c.save();c.translate([0,1080,1080,0][j],[0,0,1920,1920][j]);c.rotate(j*PI/2)
      for(let i=0;i<n;i++){
         let x=(w-59)*i/n+26
         const d='M'+x+' 19l35 -1l19 15l-35 2Z'
         fill(c,d,i%2?['#c93323','#952928','#ed6440']:['#1e4b71','#122a54','#347da2'],[x-2,16,59,24],.73,j*48+i,0,.78)
      }
      c.restore()
   }
 }
 function star(c,x,y,r,a=0,col=ochre){
   c.save();c.translate(x,y);c.rotate(a);c.scale(r/20,r/20)
   flat(c,'M-1 -20Q3 -3 16 0Q3 2 1 20Q-3 2 -16 1Q-3 -4 -1 -20Z',col)
   c.restore()
 }
 function cloth(c){
   const r=rng(470),d=new Path2D()
   d.moveTo(56,319)
   for(let i=0;i<44;i++)d.lineTo(56+i*22.45,318+sin(i*.2)*5+r()*10)
   for(let i=0;i<61;i++)d.lineTo(1019+6*r(),325+22.72*i)
   for(let i=0;i<44;i++)d.lineTo(1024-22.45*i,1689+5*cos(i*.31)+9*r())
   for(let i=0;i<61;i++)d.lineTo(54+6*r(),1689-22.62*i)
   d.closePath()
   fill(c,d,[night,'#0b213e','#20547b'],[48,305,989,1400],-1.12,151,2.3,.12,blue)
   c.save();c.clip(d)
   // Sparse ink hatching, with a few flecks of warm colour peeking through.
   for(let i=0;i<460;i++){
     let x=r()*1040,y=300+1410*r(),a=.3+r()
     mark(c,x,y,x+18*a,y-37*a,r()<.56?'#19426768':'#456a853e',.6+3*r())
   }
   for(let i=0;i<352;i++){
      let x=57+r()*966,y=324+1360*r(),s=.5+r()*1.67
      flat(c,ring(x,y,s,s*.8,.18),r()>.5?'#f6bd6abb':'#fff1ba9d')
   }
   for(const [x,y,s] of [[612,394,13],[958,469,20],[671,531,8],[100,916,18],[442,978,9],[400,865,11],[638,1268,17],[923,1288,12],[945,1411,7],[575,1600,11]])star(c,x,y,s,r()-.5)
   c.restore()
 }
 function heading(c,bird){
   type(c,'格鲁莫世界',90,90,32,blue,'left',sans,700,3.5)
   type(c,'GRUMO',289,91,31,red,'left','Georgia,"Times New Roman",serif',700,4)
   for(let i=0;i<3;i++){
     line(c,'M468 '+(82+9*i)+' q16 -8 32 0t32 0t32 0t32 0t32 0t32 0',2.1,'#b35a43')
   }
   for(let j=0;j<4;j++){
     c.save();c.translate(86+j*154,[142,131,151,130][j]);c.rotate([-.075,.021,-.084,.068][j]);c.scale(1.36,1.49)
     title[j].forEach((d,i)=>brush(c,d,(j===1||j===3?10.9:14)+sin(i*4+j),j===3?red:blue,i+14*j))
     c.restore()
   }
   bird.letter(c,760,226,121,{tilt:-.27})
   bird.shears(c,787,199,300,{dx:-.88,dy:.38,open:.47,tilt:-.05})
   star(c,737,119,19,.24,red);star(c,771,86,10,-.1,ochre)
   star(c,982,150,13,.21,red)
 }
 // Four rows of actual semi-circular notches rather than decorative polka dots.
 function perforation(w,h){
   const d=new Path2D(),r=rng(457)
   d.moveTo(0,0)
   for(let j=0;j<4;j++){
     const n=j%2?18:19,L=j%2?h:w,dx=[1,0,-1,0][j],dy=[0,1,0,-1][j]
     for(let i=0;i<n;i++){
        const t=(i+.5)*L/n,x=[0,w,w,0][j]+dx*t,y=[0,0,h,h][j]+dy*t
        const a=5.22+r()*.8
        d.lineTo(x-dx*a,y-dy*a)
        d.bezierCurveTo(x-dx*a-dy*a*1.38,y-dy*a+dx*a*1.38,x+dx*a-dy*a*1.38,y+dy*a+dx*a*1.38,x+dx*a,y+dy*a)
     }
     d.lineTo([w,w,0,0][j],[0,h,h,0][j])
   }
   d.closePath();return d
 }
 function stamp(c,frame,x,y,theta){
    const W=416,H=390,B=18,w=W+2*B,h=H+2*B
    c.save();c.translate(x,y);c.rotate(theta);c.translate(-.5*w,-.5*h)
    const p=perforation(w,h)
    c.save();c.translate(8,9);flat(c,p,'#08162f');c.restore()
    fill(c,p,paper,[-4,-6,w+12,h+12],-.76,149,1.4,.78,'#ffe7ad')
    c.save();c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high'
    c.drawImage(frame,B,B,W,H)
    line(c,'M18 18L434 18L434 408L18 408Z',2.2,ink)
    c.restore();c.restore()
 }
 function name(c,i){
   const x=[778,287,778][i],y=[433,889,1341][i]
   c.save();c.translate(x,y);c.rotate([-.033,.021,-.031][i])
   type(c,['台阶','山脊','波浪'][i],0,0,90,cream,'center',body,700,10)
   type(c,['#15','#14','#28'][i],-30,77,34,ochre,'right','Georgia,serif',700,1.3)
   type(c,['赛拉','弥拉','瑞德'][i],-17,77,35,cream,'left',sans,500,3)
   c.restore()
 }
 function steps(c){
   c.save();c.translate(546,570)
   const r=rng(244)
   for(let j=0;j<5;j++){
     c.save();c.translate(j*82,j*33)
     fill(c,'M51 0L85 -16L86 22L51 42Z',gold,[48,-20,43,64],1.17,j,3.2,.64,ink)
     fill(c,'M-32 1L-1 -18L84 -16L51 3Z',paper,[-36,-21,126,29],-.2,j,2,.54,ink)
     mark(c,-18,0,50,1,'#fffbe0',3.2)
     c.restore()
   }
   c.save();c.setLineDash([4,11]);c.strokeStyle='#fed289';c.lineWidth=3.8
   c.stroke(new Path2D('M65 23Q115 -72 183 52 Q223 -26 264 72 Q310 33 344 103'));c.restore()
   BowBird.dot(c,186,42,23)
   for(let j=0;j<3;j++)mark(c,211+j*7,31-9*j,225+11*j,30-14*j,ochre,3.5)
   c.restore()
 }
 function ridge(c){
   c.save();c.translate(80,1045)
   const face=['#f9e2ad','#e9a754','#fff5d5'],shade=['#e78e39','#a54530','#ffa141']
   // Shared fold endpoints make one continuous strip. The return faces are ochre.
   const knots=[[19,113],[76,37],[137,105],[201,-7],[263,105],[347,26],[490,110]]
   const a=knots.map(([x,y])=>[x-17,y+3]),b=knots.map(([x,y])=>[x+17,y-4])
   for(let i=0;i<knots.length-1;i++){
      const d='M'+a[i]+'L'+b[i]+'L'+b[i+1]+'L'+a[i+1]+'Z'
      let x=knots[i][0]-23,y=Math.min(knots[i][1],knots[i+1][1])-12
      fill(c,d,i%2?shade:face,[x,y,199,146],i%2?1.1:-.94,101+i,2,.62,deep)
      if(i%2===0)mark(c,...a[i],...a[i+1],'#fff5c9',3.1)
   }
   line(c,'M60 22q-17 -8 -26 -2M72 9Q63 -4 37 -4',3,'#ecad4d')
   BowBird.dot(c,301,22,26)
   c.restore()
 }
 function sea(c){
   c.save();c.translate(526,1544)
   const tide=['#41acac','#1a677d','#94e1ce']
   for(let j=0;j<2;j++){
      c.save();c.translate(j*30,40*j)
      const d='M-56 18Q11 -59 84 5T211 7T339 0Q373 33 407 13L408 45Q366 65 338 31T208 42T80 38T-53 49Z'
      fill(c,d,j?paper:tide,[-63,-59,479,150],-.14,276+j,3,.86,deep)
      c.restore()
   }
   BowBird.dot(c,264,-47,26)
   for(let j=0;j<3;j++)mark(c,301+j*6,-52-7*j,317+j*9,-56-14*j,ochre,4)
   c.restore()
 }
 function seal(c){
   c.save();c.translate(171,1787);c.rotate(-.15)
   line(c,ring(0,0,72,71,1.32),5.6,red)
   line(c,ring(0,0,62,60,.95),1.9,red)
   BowBird.crown(c,1,-12,33,red)
   type(c,'GRUMO',0,34,17,red,'center','Georgia,serif',700,1.4)
   for(let j=-1;j<=1;j++)line(c,'M50 '+(15*j+9)+' q22 -11 44 0t44 0t44 0',3.6,red)
   c.restore()
   type(c,'拆开信，路就长出来了。',687,1791,52,blue,'center',body,700,4)
 }
 function make(){
   const bird=BowBird.make()
   return function souvenir(c,frames){
     c.save();c.setTransform(1,0,0,1,0,0);c.lineCap=c.lineJoin='round'
     mail(c);cloth(c);heading(c,bird)
     steps(c);ridge(c);sea(c)
     for(let i=0;i<3;i++)name(c,i)
     stamp(c,frames[0],313,563,-.064)
     stamp(c,frames[1],768,1006,.055)
     stamp(c,frames[2],313,1448,-.052)
     seal(c)
     c.restore()
   }
 }
 return {make}
})()

;
const BowRoom=(()=>{
 let mounted=null
 const names=['台阶','山脊','波浪'],ids=[15,14,28],next=[34,3,2]
 const stories=[
   ['一封漏了光的信','赛拉在纸花上戳出一个小洞。第二天，海边来借这个洞。有人要替一本倒着看的图册，补一轮落日。','拿着纸花去找修伊'],
   ['今天有五次日出','第五声还没数完，山上的眼睛全睁开了。只有奎因的最后一只眼里，一朵小乌云不肯下班。','去晒场接最后一滴雨'],
   ['一声笑，长出四根茎','瑞德终于笑出了声。他等着维洛回头，四只眼睛却全在争论同一张纸究竟是什么颜色。','去看圆纸片的第四面']
 ]
 const seen=new Set(),solo=()=>document.body.classList.contains('bwSolo')
 const points=(i,seen)=>`<button type="button" data-cut="${i}" style="--route:${['#b83824','#6f4582','#115187'][i]}" aria-label="用${names[i]}拆信${seen.has(i)?'，已看过':''}"><svg viewBox="0 0 78 28" aria-hidden="true"><path d="${['M2 3H25V14H47V25H76','M2 24Q39 -17 76 24','M2 15Q11 -7 24 13T48 15T76 12'][i]}"/></svg><span>${names[i]}</span><b>${seen.has(i)?'✓':''}</b></button>`
 function html(){
    return `<section class="bwPage">
     <div class="bwIntro"><small>格鲁莫世界　 /　剪信邮局</small><h1>从这儿拆</h1>
       <p>鹤岚收到了一封给自己的信。斯尼把信举到窗边，三条路透了出来。</p>
     </div>
     <div class="bwScreen">
      <div class="bwFilm"><canvas id="bwCanvas" width="1200" height="1125" role="img" aria-label="一封信上有三道虚线，斯尼等你选一条"></canvas>
       <div class="bwBar" aria-hidden="true"><i></i></div>
      </div>
      <div class="bwControls"><span id="bwTime">纸上剧场　 /　每幕 9 秒</span><button id="bwPause" type="button" hidden>暂停</button><button id="bwAudio" type="button" aria-pressed="true">声音开</button></div>
     </div>
     <div class="bwPanel">
        <p id="bwHow" role="status">把一条虚线往左拖，或点下方的形状。</p>
        <div id="bwPaths">${names.map((_,i)=>points(i,seen)).join('')}</div>
        <div id="bwReply"></div>
        <div class="bwFoot">
          <span id="bwScore">已拆 ${seen.size} / 3</span>
          <span id="bwEarn">集齐三幅，收到一张邮票海报。</span>
          <button type="button" id="bwPrize" hidden>保存邮票海报</button>
        </div>
        <div id="bwSave" aria-live="polite"></div>
     </div>
     <div class="bwBack">${solo()?'<details><summary>这封信从哪儿来</summary>'+[17,18,25,8].map(id=>reader(id)).join('')+'</details>':'<a href="#watch/bloom">看前篇《晚到的一束花》</a><a href="#watch/snips">看三幕连映</a><a href="../../18/格鲁莫世界/pocket.html#table" target="_blank" rel="noopener">给纸花折一座舞台 ↗</a><a href="../../18/格鲁莫世界/bloom.pdf" target="_blank" rel="noopener">取走 A4 纸样</a><a href="#play">回互动剧场</a>'}</div>
    </section>`
 }
 function reader(id){
   const q=cast.find(x=>x.id===id)
   return `<article><small>${q.name}</small><h3>${q.title}</h3>${q.story.split('\n').map(p=>'<p>'+p+'</p>').join('')}</article>`
 }
 const sheet=()=>{const s=document.createElement('canvas');s.width=1200;s.height=1125;return s}
 function mount(){
   unmount()
   const root=document.querySelector('.bwPage'),$=s=>root.querySelector(s),cn=$('#bwCanvas'),c=cn.getContext('2d',{alpha:false})
   const stage=sheet(),g=stage.getContext('2d'),cover=BowCuts.make(),ear=BowEar.make()
   for(const ctx of [c,g]){ctx.scale(1.25,1.25);ctx.lineJoin=ctx.lineCap='round'}
   const getDraw=i=>[BowNeedle,BowLash,BowSong][i].make()
   let draw,i=-1,mode='pick',u=0,paused=false,prev=-1,live=true,stamp=0,raf,drag=null,base=0,mark=-1,init,u0=0,folio=null
   const pathKeys=Array.from(root.querySelectorAll('[data-cut]'))
   const updatePrize=()=>{
     $('#bwScore').textContent='已拆 '+seen.size+' / 3'
     $('#bwEarn').hidden=seen.size===3
     $('#bwPrize').hidden=seen.size!==3||!['pick','done'].includes(mode)
     pathKeys.forEach((b,j)=>{
       b.querySelector('b').textContent=seen.has(j)?'✓':''
       b.setAttribute('aria-label','用'+names[j]+'拆信'+(seen.has(j)?'，已看过':''))
       b.disabled=!['pick','done'].includes(mode)
       b.classList.toggle('on',i===j)
     })
   }
   function paint(t){
      g.save();draw(g,t);g.restore()
   }
   function end(){
     mode='done';seen.add(i)
     $('#bwPause').hidden=true
     $('#bwTime').textContent=names[i]+'　 /　9 秒'
     $('#bwHow').textContent=seen.size===3?'三条路都走过了。再挑一条，或带走海报。':'再试一条，信会拆到别处去。'
     updatePrize()
     const [title,after,button]=stories[i]
     const q=cast.find(c=>c.id===ids[i])
     $('#bwReply').innerHTML=`<article class="bwPost"><small>信封背面　 /　${q.name}</small><h2>${title}</h2><p>${after}</p>
      <div class="bwLinks"><button type="button" id="bwReplay">重看这一幕</button>${solo()?'<details><summary>接着读</summary>'+reader(ids[i])+reader(next[i])+'</details>':`<a href="#read/${next[i]}">${button} ↗</a><a href="#person/${ids[i]}">认识${q.name}</a>`}</div></article>`
     $('#bwReplay').onclick=()=>begin(i,false,true)
   }
   function split(p){
     u=p
     const j=Math.floor(p*13)
     if(j>mark&&p>.01){ear.play('cut',.33+j%3*.07,.7-1.4*p);mark=j}
     cover(c,i,p,0,null,p*4)
   }
   function current(){return base+(paused?0:Math.max(0,performance.now()-stamp)*.001)}
   function loop(){
      if(!live||paused)return
      const t=current()
      if(mode==='pick'){
        if(t-prev>.15||prev<0){cover(c,-1,0,0,null,t);prev=t}
      }else if(mode==='auto'){
        const d=Math.max(.1,(1-u0)*2.24)
        if(t<d)split(u0+(1-u0)*t/d)
        else{mode='open';ear.play('paper',.83);stamp=performance.now();base=0;cover(c,i,1,0,stage,2)}
      }else if(mode==='open'){
        cover(c,i,1,BowBird.ease(0,.53,t),stage,2+t)
        if(t>=.53){mode='play';prev=-1;stamp=performance.now();base=0;$('#bwHow').textContent='《'+cast.find(d=>d.id===ids[i]).title+'》';$('#bwPause').hidden=false;$('#bwPause').textContent='暂停'}
      }else if(mode==='play'){
        const time=Math.min(9,Math.floor(t*24)/24)
        if(time!==prev){
          paint(time);c.drawImage(stage,0,0,960,900)
          ear.cue(i,prev,time)
          prev=time
          $('.bwBar i').style.transform='scaleX('+time/9+')'
          $('#bwTime').textContent=names[i]+'　 /　'+Math.floor(time)+' ″ / 9 ″'
        }
        if(time>=9)end()
      }
      if(!['done','drag'].includes(mode))raf=requestAnimationFrame(loop)
   }
   function begin(j,hand=false,replay=false){
      cancelAnimationFrame(raf);ear.hush();ear.on()
      if(i!==j||!draw)draw=getDraw(j)
      i=j;paint(0)
      u=0;u0=0;mark=0;mode=hand?'drag':replay?'play':'auto'
      $('#bwReply').replaceChildren();$('#bwSave').replaceChildren()
      $('#bwHow').textContent=replay?'《'+cast.find(d=>d.id===ids[i]).title+'》':'斯尼沿着'+names[i]+'剪过去……'
      $('#bwTime').textContent=names[i]+'　 /　'+(replay?'0 ″ / 9 ″':'拆信中')
      $('.bwBar i').style.transform='scaleX(0)'
      $('#bwPause').hidden=!replay;$('#bwPause').textContent='暂停'
      cn.setAttribute('aria-label',names[j]+' · '+cast.find(d=>d.id===ids[j]).title)
      cn.style.touchAction='pan-y';prev=-1
      updatePrize()
      if(cn.getBoundingClientRect().top<0)cn.scrollIntoView({block:'start'})
      stamp=performance.now();base=0;paused=false
      if(hand)split(0);else loop()
   }
   pathKeys.forEach((b,j)=>b.onclick=()=>begin(j))
   const point=e=>{const r=cn.getBoundingClientRect();return [(e.clientX-r.left)/r.width*960,(e.clientY-r.top)/r.height*900]}
   cn.onpointerdown=e=>{
     if(mode!=='pick'||e.button!==0||!e.isPrimary)return
     const [x,y]=point(e),[j,d]=BowCuts.near(x,y)
     if(d>88)return
     e.preventDefault();cn.setPointerCapture(e.pointerId);drag=e.pointerId;init=x
     begin(j,true)
   }
   cn.onpointermove=e=>{
     if(mode==='drag'&&drag===e.pointerId)split(Math.min(1,Math.max(u,(init-point(e)[0])/Math.max(150,init-16))))
   }
   cn.onlostpointercapture=cn.onpointerup=cn.onpointercancel=e=>{
     if(mode!=='drag'||drag!==e.pointerId)return
     drag=null;u0=u;mode='auto';stamp=performance.now();base=0;loop()
   }
   $('#bwAudio').onclick=e=>{
     ear.enabled(!ear.enabled());e.currentTarget.setAttribute('aria-pressed',String(ear.enabled()))
     e.currentTarget.textContent=ear.enabled()?'声音开':'声音关'
     if(ear.enabled())ear.play('tap',.65)
   }
   const pause=()=>{
      if(mode!=='play')return
      if(!paused){base=current();paused=true;ear.hush();cancelAnimationFrame(raf)}
      else{stamp=performance.now();paused=false;ear.on();loop()}
      $('#bwPause').textContent=paused?'继续':'暂停'
   }
   $('#bwPause').onclick=pause
   function visibility(){if(document.hidden&&mode==='play'&&!paused)pause()}
   document.addEventListener('visibilitychange',visibility)
   $('#bwPrize').onclick=()=>{
     if(!folio){
        folio=document.createElement('canvas');folio.width=1080;folio.height=1920
        const frames=[5.9,7.9,7.75].map((t,j)=>{
           const frame=sheet(),a=frame.getContext('2d');a.scale(1.25,1.25);a.lineCap=a.lineJoin='round'
           ;(i===j?draw:getDraw(j))(a,t);return frame
        })
        BowSouvenir.make()(folio.getContext('2d'),frames)
     }
     const a=document.createElement('a')
     a.href=folio.toDataURL('image/png');a.download='格鲁莫世界-从这儿拆.png'
     a.append(folio);folio.setAttribute('aria-label','格鲁莫三联邮票，点图可再存一次')
     $('#bwSave').textContent='点图可再存一次。';$('#bwSave').append(a);a.click()
   }
   updatePrize()
   mounted={stop(){live=false;cancelAnimationFrame(raf);ear.close();document.removeEventListener('visibilitychange',visibility)},info(){return {i,mode,paused,u,seen:[...seen],time:prev,cues:ear.count}}}
   stamp=performance.now();loop()
 }
 function unmount(){mounted?.stop();mounted=null}
 return {mount,unmount,html,state:()=>mounted?.info()}
})()

;
/* 半拍码头　河堤背后有一条去得比船还慢的火车。 */
const TideWorld=(()=>{
 const {plate,fill,flat,line,C}=LostArt,{rng,mark,ring:oval}=LensBlink.brush
 const {sin,cos,PI}=Math,apricot='#ffd18c',ink='#172438'
 function high(c){
    fill(c,'M-12 -12H741V1300H-12Z',['#ffda99','#ec9c63','#ffefb3'],[-12,-12,761,718],-.23,624,0,.86)
    const r=rng(1609)
    for(let j=0;j<62;j++){
      const a=r()*740,y=r()*293
      mark(c,a,y,a+23+r()*137,y-4-r()*7,j%3===0?'#f3955b85':'#e886533e',r()*7.2+1.4)
    }
    fill(c,oval(218,319,117,120,2.3),['#ff9d49','#ea6038','#ffc369'],[93,191,260,260],-.71,828,0,1.35)
    const bank='M-14 295Q85 290 157 389Q221 408 322 346 Q388 272 539 406Q665 271 731 290V768H-7Z'
    fill(c,bank,['#827888','#694765','#ac8b7c'],[-5,261,754,455],-1.5,439,0)
    fill(c,'M-28 321Q88 396 170 365 Q280 297 402 438Q534 394 549 385L625 379Q676 346 749 412L742 777H-21Z',['#416172','#254463','#718990'],[-7,320,745,342],-.84,742,0)
    for(let j=0;j<4;j++){
       const x=[33,471,551,634][j],y=[449,468,422,450][j],w=[78,73,106,72][j]
       fill(c,`M${x} ${y}v77l${w} 4v-86Z`,[j%2?'#bd6b4b':'#deb58c','#a3624f','#ffc070'],[x,y-8,w,100],1.37,53+j,3,1,ink)
       flat(c,`M${x-8} ${y}l${w*.62} -33 l${w*.7} 29Z`,ink,2)
       for(let k=0;k<3;k++)flat(c,`M${x+14+w*.26*k} ${y+17}l9 -2v22l-10 -1Z`,k===j%3?apricot:'#25425c',1.9,ink)
    }
    for(let j=0;j<58;j++){
       const x=r()*756-14,h=r()**2*118+28
       if(x>481&&x<662&&h>58)continue
       flat(c,`M${x-17} 524l21 ${-h}l14 ${h}Z`,j%3?'#174454':'#0e3647')
    }
    fill(c,'M-14 487Q216 455 321 501 Q454 525 723 488 V716H-25Z',['#263644','#132436','#4e5553'],[-15,470,758,249],-.11,80,0,.86)
    for(let k=0;k<85;k++){
       let x=r()*734,y=r()*24+510;mark(c,x,y,x+15+r()*58,y-2,'#e09d5a86',r()*2+1)
    }
    fill(c,'M-17 546 L732 538V1297H-15Z',['#40787e','#1f6378','#66988b'],[-12,531,748,761],-.062,879,0,.88)
    for(let j=0;j<4;j++){
       let x=449+j*39,y=165-(j%3)*21
       line(c,`M${x} ${y}q8 -2 12 6q7 -10 15 -10`,2.8,ink)
    }
 }
 function river(c){
   const r=rng(4554)
   fill(c,'M-10 -4H734V1303H-9Z',['#307f89','#15546e','#52a49c'],[-12,-5,753,1314],-.056,745,0,1.15)
   for(let j=0;j<386;j++){
     const x=r()*796-78,y=r()*1298,w=20+r()**2*141
     mark(c,x,y,x+w,y+r()*7-3,r()<.6?'#15395789':'#bed9bd84',.64+r()**1.4*6.3)
   }
   for(let j=0;j<53;j++){
     let a=50+r()*381,y=r()*282
     if(y>32)a=206+r()*130-91
     mark(c,a,y,a+21+r()*71,y+r()*3-2,'#ffbf7392',1.2+r()*4)
   }
 }
 function timber(c){
   const r=rng(927)
   fill(c,'M9 48L227 46L229 1299H11Z',['#754435','#502835','#bd7351'],[4,25,237,1285],1.591,626,7,1.45,ink)
   for(let j=0;j<34;j++){let x=18+r()*192,y=48+r()*1119;mark(c,x,y,x-1+r()*4,y+15+r()*159,r()>.33?'#352329aa':'#efa85998',3+r()*5)}
   fill(c,oval(117,47,110,39,1.4),['#e2a26f','#af7453','#ffce8b'],[2,5,238,78],.12,468,6,1.1,ink)
   for(let j of [29,64,93])line(c,oval(110,49,j,j*.29,1.38),2.7,'#763d34')
   for(let n of [112,132,152]){
     const p=`M9 ${n}q100 31 217 -2`;line(c,p,23,ink);line(c,p,15,'#bc823e');line(c,p,6,apricot)
   }
 }
 let kit
 function make(){
   if(kit)return kit
   const bg=plate(720,1280,high),wet=plate(720,1280,river),wood=plate(240,1280,timber)
   function sky(c){bg(c)}
   function post(c,x,y,w=100){wood(c,x-w*.045,y-w*.033,w*1.11,Math.max(w*4.2,1300-y))}
   function ring(c,x,y,w,a=1){
      if(w<.1||a<=.001)return
      c.save();c.translate(x,y);c.globalAlpha*=Math.min(1,a)
      line(c,oval(0,1,w*.5,w*.078,Math.min(.91,w*.009)),2.6,'#173b56')
      line(c,`M${-w*.31} ${w*.078}q${w*.34} ${w*.035} ${w*.71} ${-w*.039}`,3.2,'#ffe3a4')
      c.restore()
   }
   function water(c,y=538,t=0,deep=1){
      c.save();c.translate(0,y);wet(c,0,0,720,Math.max(1280-y+3,1280))
      const r=rng(579)
      if(y>=0){
       line(c,'M-3 1Q301 -1 722 2',4,'#233b4d')
       line(c,'M0 5L156 5 M265 5L502 4 M619 5L721 7',2.4,'#ffe1a5')
      }
      for(let j=0;j<63;j++){
        const x=r()*711+6*cos(1.4*t+j),v=r()**1.11*(1280-y),w=12+r()*68
        const col=j%5>0?'#16456193':'#e6deae94'
        mark(c,x,v,x+w+6*sin(t*2.1+j),v+2*cos(j+t),col,1.2+r()*2.1)
      }
      if(deep>0)for(let j=0;j<29;j++){
        const x=169+61*r()+18*cos(1.64*t+j),yy=r()**1.4*217
        mark(c,x,yy,x+r()*77,yy-2,'#ffda88a8',1.2+2.7*r())
      }
      c.restore()
   }
   return kit={sky,water,post,ring}
 }
 return {make}
})()

;
/* 水下那位。水面从眼睛上升过去，再看时，每一颗牙都成了窗框。 */
const TideDive=(()=>{
 const {plate,fill,flat,line}=LostArt,{mark,ring,rng}=LensBlink.brush
 const {eye,ease:E,stages:S,dot}=BowBird
 const {sin,cos,PI,min,max}=Math,ink='#21212b',cream='#ffefd0',lineColor='#27222a'
 const ivory=['#fff0ce','#edc488','#fff6ed']
 const pulse=(t,a,w=.17)=>sin(PI*E(a,a+w,t))
 const wake=(t,...at)=>at.reduce((q,a)=>max(q,pulse(t,a-.109,.218)),0)
 const fishInk=[['#ffa575','#d15f42','#ffd798'],['#f8cf58','#e18f28','#ffeda8'],['#95d0b5','#38908d','#dbedaa']]
 const fishes=[]
 function makeFry(i,noTicket=false){
   const pigment=fishInk[i]
   const body=plate(184,120,c=>{
     c.translate(133,63)
     const d='M-89 3C-88 -17 -59 -36 -22 -30Q15 -23 42 -3Q26 19 -13 26Q-62 39 -89 3Z'
     fill(c,d,pigment,[-93,-34,144,72],-.49+i*.21,841+i,3.95,1.24,ink)
     line(c,'M-18 -5Q-7 -10 13 -4Q5 8 -12 10',3,ink)
     mark(c,-12,0,2,-2,pigment[1],3.7)
     if(noTicket)return
     const t=ring(-103,5,19,21,.47)
     fill(c,t,['#fa5634','#bf321d','#ff9062'],[-125,-18,45,48],-.6,931,3.4,1.2,ink)
     line(c,ring(-103,5,10,11,.52),3.1,'#ffeec7')
   },1.4)
   const fin=plate(80,98,c=>{
     c.translate(10,48)
     fill(c,'M-4 -3Q19 -24 56 -35L48 -4L60 29Q25 23 -4 -3Z',pigment,[-9,-40,76,76],.19,801+i,4,1.2,ink)
     line(c,'M5 -2L43 -15 M8 -1L42 10',2.6,pigment[1])
   },1.5)
   return {body,fin}
 }
 // Total width includes the red ticket. The eye stays left of centre for all three passengers.
 function fry(c,x,y,w,id=0,t=0,flip=false,noTicket=false){
    const i=(id%3+3)%3,{body,fin}=fishes[i+(noTicket?3:0)]??=makeFry(i,noTicket),s=w/218
    c.save();c.translate(x,y);c.scale(flip?-s:s,s)
    c.save();c.translate(40,0);c.rotate(.17*sin(7.2*t+i));fin(c,-10,-48);c.restore()
    body(c,-131,-63)
    const bl=wake(t,13.14+i*.74,15.75+i*.07)
    const gaze=-.76+.46*E(14.53+i*.15,15.54+i*.12,t)
    eye(c,-52,-5,15.9,gaze,.37+.55*E(14.48,15.05,t),bl,1.08)
    c.restore()
 }
 const shroud='M-280 506 Q-237 423 -206 297 C-150 99 -142 -6 -85 -82Q-52 -124 4 -122 Q77 -120 107 -35 Q142 65 171 197L228 387L258 502L242 492Q231 511 215 504L198 488Q184 509 172 502L151 486Q127 508 112 496L89 482Q68 509 48 490L38 480Q9 512 -16 489L-30 484Q-48 511 -69 492L-83 480Q-103 511 -128 496L-145 483Q-160 507 -183 495L-195 480Q-222 518 -242 497Z'
 function robe(c){
   c.translate(295,142)
   const p=fill(c,shroud,['#ffefcb','#ddba86','#fffadf'],[-286,-123,556,641],1.776,883,6,.48,ink)
   c.save();c.clip(p)
   const q=rng(478)
   for(let j=0;j<76;j++){
      const side=2*q()-1,x=110*side
      let y=q()*214-114
      for(let n=0;n<15;n++){
         const a=x+(y+107)*side*.25
         const d=8+q()*34
         if(q()<.6)mark(c,a,y,a+side*d*.28,y+d,q()<.46?'#352b3097':'#cb90597e',.62+1.91*q())
         y+=d+13*q()
      }
   }
   c.restore()
 }
 function wearer(art,c,t,x,y,k,roll,targets,tint=0){
   c.save();c.translate(x,y);c.rotate(roll);c.scale(k,k)
   art(c,-295,-142)
   const r=rng(245+Math.floor(t*8)%6)
   for(let j=0;j<125;j++){
      const Y=-90+r()*565,fx=(2*r()-1)*(71+(Y+52)*.25)
      mark(c,fx,Y,fx+fx*.022,Y+3+r()*13,j%3===0?'#59362f68':'#f5b76780',.75+r())
   }
   for(let j=0;j<3;j++){
     const [dx,dy,lid=0]=targets[j]
     const u=dx*cos(roll)+dy*sin(roll),v=dy*cos(roll)-dx*sin(roll)
     eye(c,[0,-4,-1][j],116*j,[44,46,43.5][j],u,v,lid,1.025)
     line(c,ring([0,-4,-1][j],116*j,[44,46,43.5][j],45,1.33),6.7,ink)
   }
   if(tint)flat(c,shroud,'rgba(17,111,124,'+tint+')')
   c.restore()
 }
 function bubbles(c,x,y,r,a=.97){
   if(a<=0||r<=0)return
   c.save();c.globalAlpha*=a
   line(c,ring(x,y,r,r*1.03,.65),max(1.3,r*.093),'#b9e4d7')
   mark(c,x-r*.61,y-r*.22,x-r*.33,y-r*.66,cream,r*.21+1.28)
   c.restore()
 }
 function floatUp(c,t,x,y,start,len,r,d=150,u=0){
   if(t<start||t>=start+len)return
   const f=(t-start)/len
   bubbles(c,x+u*f+r*.81*sin(7*f),y-d*f*f,r*(.49+f*.69),min(1,(1-f)*8,17*f))
 }
 function brine(c){
   fill(c,'M-6 -12H738V1292H-6Z',['#175366','#0c314b','#2a6976'],[-7,-12,743,1316],-.16,221,0,1.01)
   const a='M-10 -14H730V212Q622 246 534 183Q432 131 348 221Q265 300 158 262T-10 291Z'
   fill(c,a,['#36858a','#2b697a','#689f96'],[-22,-16,768,325],-.07,746,0,1.44)
   fill(c,'M-21 -14H730V50Q695 112 582 71T289 101Q147 146 -13 96Z',['#8db6a1','#469695','#bed0aa'],[-8,-13,745,196],.08,211,0,1.14)
   const R=rng(18)
   for(let j=0;j<88;j++){
     const x=R()*761-65,y=14+R()*112
     mark(c,x,y,x+16+54*R(),y-3+R()*5,R()<.47?'#ffd48eba':'#ffe6b19c',1+R()*3.7)
   }
   fill(c,'M-20 864Q77 790 150 899T378 942Q484 906 750 973L748 1308H-18Z',['#173c54','#0d2334','#30536b'],[-2,749,739,572],-.25,674,0,1.28)
   for(let i=0;i<6;i++){
      const x=94+i*104,Y=1081+R()*133
      flat(c,'M'+(x-142)+' '+Y+'Q'+x+' '+(Y-70)+' '+(x+74)+' '+Y+'Z','#1c2c48')
   }
   fill(c,'M-9 1094Q143 1019 292 1099Q520 1180 732 1078V1310H-8Z',['#15394c','#102037','#1c4e59'],[-14,997,760,312],-.11,835,0,.97)
   for(let j=0;j<16;j++){
     let x=(j%2?641:0)+96*R(),y=1312,h=191+192*R(),w=-39+98*R()
     const a=new Path2D();a.moveTo(x,y);a.bezierCurveTo(x-w,y-h*.21,x+w*2,y-h*.65,x+w,y-h)
     a.bezierCurveTo(x+w*3,y-h*.71,x+22-w,y-h*.19,x+22,y)
     fill(c,a,'pine',[x-78,y-h-18,217,h+28],-1.45,850+j,3,.93,'#102a35')
   }
 }
 function drift(c,t){
    const r=rng(994)
    for(let i=0;i<101;i++){
      const x=r()*733+cos(t*r()*1.43+i)*9,y=r()*1200+42+sin(t*.83+i)*8
      mark(c,x,y,x+4+46*r(),y-1+r()*2,r()>.7?'#c1ded86b':'#0d2a477d',.8+1.98*r())
    }
 }

 function armArt(c){
    c.translate(16,155)
    const sleeve='M48 5C174 -100 348 -151 478 -148Q655 -158 910 -105L908 -17Q640 -62 484 -59Q297 -61 92 35L60 49Z'
    fill(c,sleeve,['#343133','#25262a','#62594e'],[24,-155,912,218],-.49,554,3.2,1.72,ink)
    c.save();c.clip(new Path2D(sleeve))
    const r=rng(832)
    for(let i=0;i<103;i++){
       const X=61+r()*830,Y=(X>475?(X-475)**2*.00016:(X*.002-.86)**2*198)-152+69*r()
       mark(c,X,Y,X+12+r()*88,Y-6-r()*22,i%4===0?'#f3d59299':'#3c3633',.8+r())
    }
    c.restore()
    fill(c,'M51 -2L82 -23L109 33L76 52Z',ivory,[40,-25,78,80],1.1,124,2.8,1.06,ink)
    fill(c,'M-4 34Q-1 20 18 14L55 1L74 39L39 54Q1 69 -4 34Z','char',[-8,-3,90,69],-.47,219,3,1.76,ink)
 }
 function sleeve(art,c,x,y,h,t,a=0){
   c.save();c.translate(x,y);c.rotate(a);c.scale(h,h);art(c,-16,-189)
   const r=rng(82+Math.floor(t*7)%4)
   for(let i=0;i<13;i++){
     let X=r()*43+10,Y=-6+r()*16
     mark(c,X,Y,X+9,Y-4,'#ffdfbc60',.86+r())
   }
   c.restore()
 }
 function disc(c,x,y,R,tilt,t){
   c.save();c.translate(x,y);c.scale(1,tilt);dot(c,0,0,R)
   const r=rng(157+Math.floor(t*8)%4)
   for(let j=0;j<6;j++){
     let X=R*(r()-.51),Y=R*(r()-.48)
     mark(c,X,Y,X+3,Y-7,'#ffd79ba6',.7+r())
   }
   c.restore()
 }
 function _make(){
   const world=TideWorld.make(),ferry=TideFerry.make()
   const tri=plate(578,668,robe,1.69),hand=plate(947,262,armArt,1.6)
   const deepWater=plate(720,1280,brine,1.56)
   function wave(c,x,y,start,t,reach){
     let a=E(start,start+1.19,t)
     if(a>0&&a<1)world.ring(c,x,y,reach*a,1-a)
   }
   function catchTicket(c,t){
     if(t<.22&&typeof TideBird!=='undefined'){TideBird.match(c,t+18);return}
     world.water(c,0,t+18)
     const [x,y]=S(t,[[0,355,660],[.78,355,660],[.94,351,641],[1.17,409,642],[1.81,474,812]])
     const u=E(.22,.70,t),pull=E(.925,1.43,t),hang=1-E(.85,1.01,t)
     const sy=596.28-(660-y)*hang-754*pull
     const sx=355+(x-355)*hang+sin(pull*8)*36+5*pulse(t,.72,.19)
     line(c,'M355 -9Q'+(334+21*hang)+' '+(.68*sy)+' '+sx+' '+sy,3.8,lineColor)
     disc(c,x,y,54,1-.36*E(1.36,1.85,t),t)
     if(t<1.48)line(c,'M'+sx+' '+(sy-5.28)+'q-6 21 0 27q8 5 8 -8',3.15,lineColor)
     const dx=445*(1-u)
     sleeve(hand,c,x+27+dx,y+7-80*(1-u),1.03,t,-.03-.26*E(1.01,1.79,t))
   }
   function board(c,t){
      const sinking=t>=6.78
      const depth=E(7.02,8.75,t)
      const edge=704
      const X=206-44*E(6.82,8.84,t)
      const Y=S(t,[[0,457],[3.9,457],[4.38,483],[5,483],[6.78,483],[7.05,462],[7.24,510],[7.78,605],[8.33,704],[8.88,1128]])[0]
      const r=S(t,[[0,0],[3.71,.015],[4.27,.062],[6.8,.062],[7.1,-.006],[7.72,.118],[8.32,.055],[8.88,.037]])[0]
      const size=.838-.12*E(8.31,8.88,t)
      const offset=t<=7.24?0:Y-510+148*E(7.24,8.39,t)-7*E(8.39,8.88,t)
      const target=[[.9,-.46],[.73,.29],[.46,.81]]
      target[0]=S(t,[[1.65,.61,-.82],[2.23,.94,-.3],[2.69,.89,.1],[4.43,.87,.14],[4.67,.78,.66],[7.15,.62,.82],[8.62,.83,.33]])
      target[1]=S(t,[[1.65,.33,.6],[2.19,.32,.64],[2.37,.93,-.28],[3.39,.89,.51],[4.02,.91,.52],[4.24,.68,.77],[7.41,.61,.75],[8.81,.91,.12]])
      target[2]=S(t,[[1.65,-.62,.72],[3.37,-.62,.72],[3.65,.96,.27],[4.08,.93,.23],[4.23,.62,.89],[6.95,.48,.85],[8.74,.91,-.09]])
      for(let j=0;j<3;j++)target[j][2]=wake(t,2.57+.18*j,8.33-.548*j)
      c.save();c.translate(0,-offset)
      world.sky(c);world.water(c,edge,t)
      world.post(c,633,479,161)
      if(sinking){
         c.save();c.beginPath();c.rect(0,edge+1,720,1390);c.clip()
         c.translate(0,edge+55)
         c.globalAlpha=.36+.64*depth
         deepWater(c,0,-110,720,1390)
         drift(c,t)
         const near=E(6.83,8.87,t)
         c.globalAlpha=1
         ferry.draw(c,524-167*near+24*pulse(t,7.29,1.58),210+219*near,1063,t,{dx:-.93,dy:.19,shut:0,seat:()=>{}})
         // Haze belongs in front of the fully painted figure. A translucent body shows the pier through the jaw.
         c.globalAlpha=.69*(1-depth)
         deepWater(c,0,-110,720,1390)
         c.restore()
      }
      const x2=452+8*sin((t-3.58)*1.56)
      const [tx,ty,h]=S(t,[[1.68,446,388,.74],[2.08,419,421,.91],[2.66,402,503,.72],[3.34,451,712,.27],[3.43,452,715,.23],[3.58,452,712,.27]])
      const fly=E(3.44,4.31,t),dx=sin(fly*PI)*11+338*fly
      const px=t>3.58?x2:tx,py=t>3.58?712+1.37*sin((t-3.58)*3):ty
      if(t>=3.34){
        wave(c,px,712,3.32,t,301)
        wave(c,px,712,3.51,t,157)
        const refl=ring(px,py+9,37,8,1.05);flat(c,refl,'#173a6380')
      }
      disc(c,px,py,35,h,t)
      if(t<4.35)sleeve(hand,c,tx+18+dx,ty+3-200*fly,.73,t,-.17-.56*E(2.07,3.38,t))
      if(t>=3.81&&!sinking){
         const a=E(3.75,4.53,t)
         const xx=541-102*a,yy=1080-191*a
         c.save();c.globalAlpha=.43*a
         c.translate(xx,yy);c.rotate(-.1)
         flat(c,'M-110 18 Q-68 -39 11 -42 Q15 -87 54 -54 Q96 -119 136 -54 Q203 -56 318 -26L389 233Q175 316 -116 258Q71 107 -110 18Z','#091f39')
         c.restore()
      }
      wearer(tri,c,t,X,Y,size,r,target)
      c.save()
      c.beginPath();c.rect(0,edge,556,1260);c.clip()
      c.translate(X,Y);c.rotate(r);c.scale(size,size)
      flat(c,shroud,'rgba(17,111,124,'+(.41-.305*depth)+')')
      c.globalAlpha=1-depth
      const snap=new Path2D(shroud)
      c.clip(snap)
      for(let j=0;j<26;j++){
        let yy=j*24-115
        line(c,'M-295 '+yy+'q120 -9 302 0t281 -1',.88,'#fcd385aa')
      }
      c.restore()
      c.save();c.beginPath();c.rect(0,edge,720,1200);c.clip()
      if(Y-size*120<edge){
         const reach=300-164*E(7.76,8.41,t)
         const xc=X-(edge-Y)*sin(r)
         c.globalAlpha=1-E(8.34,8.49,t)
         world.ring(c,xc,edge+1,reach,1)
         line(c,'M'+(xc-reach*.51)+' '+(edge+7)+'q'+(.39*reach)+' -11 '+reach+' -4',6,'#ffe3ad')
         line(c,'M'+(xc-reach*.44)+' '+(edge+16)+'q'+(.45*reach)+' -6 '+(.8*reach)+' -2',3,'#135879')
      }
      c.globalAlpha=1
      for(const at of [7.24,7.78,8.33])wave(c,X,edge+1,at,t,373)
      c.restore()
      floatUp(c,t,389,933,3.75,.54,20,218,-78)
      floatUp(c,t,372,914,3.92,.61,12,204,-42)
      wave(c,311,719,4.26,t,99)
      for(let j=0;j<6;j++)floatUp(c,t,236+j*27,988+j*24,7.35+.12*j,1.35,7+j,202,21)
      if(sinking){
         floatUp(c,t,212,864,7.67,.78,14,143,33)
         floatUp(c,t,134,924,8.14,.82,18,177,-44)
      }
      c.restore()
   }

   function faceToFace(c,t){
      deepWater(c);drift(c,t)
      const z=E(4.89,6.64,t)
      const x=592-547*z,y=574-135*z
      c.save()
      ferry.draw(c,x,y,1146+510*z,t,{dx:-.93,dy:.12+.35*z,blink:wake(t,5.26),shut:.72-.72*E(5.16,6.45,t),seat:()=>{}})
      c.restore()
      bubbles(c,563-65*z,187-153*z,13)
      floatUp(c,t,474,836,5.05,1,17,311,-77)
      floatUp(c,t,434,761,5.19,1.21,13,346,-55)
      floatUp(c,t,305,738,5.59,1.3,20,400,-90)
      floatUp(c,t,265,743,5.72,1.04,9,372,-124)
   }
   const slots=[55,93,131], seatsY=[55,63,71]
   function passengers(c,t){
      c.save()
      const open=E(12.08,12.29,t)
      if(open>.001){
        c.save();c.globalAlpha=open
        for(let j=0;j<3;j++){
           const x=slots[j],y=seatsY[j],v=E([12.32,13.01,13.69][j],[12.76,13.45,14.13][j],t)
           if(v>0){
              const fly=2.7*pulse(t,[12.68,13.37,14.05][j],.27)
              c.save()
              c.translate(x,y+55*(1-v)-fly*.5)
              // The little benches rise with their riders. Their feet stay inside the jaw.
              flat(c,'M-12 9L-7 9L-7 59L-13 59Z M9 8L13 9L13 61L8 61Z','#773a31',.7,'#341c27')
              line(c,'M-10 12v30 M10 11v31',.76,'#dd8454')
              flat(c,'M-16 4.1L16 4.4L15 11L-16 10Z','#ad5443',.78,'#5a2330')
              line(c,'M-15 5.6l28.5 .58',1.31,'#ffcf83')
              mark(c,-12,8,6,8.2,'#823935',.91)
              fry(c,0,-.16,36.8,j,t)
              c.restore()
           }
        }
        c.restore()
      }
      c.restore()
   }
   function cabin(c,t){
      const k=E(11.71,12.35,t),pull=E(15.92,16.52,t)
      // Track into the line between the six upper and six lower teeth.
      const factor=1+1.06*k-.33*pull,dx=60*k-12*pull,dy=79*k-11*pull
      c.save()
      c.translate(360,640);c.scale(factor,factor);c.translate(-360-dx,-640-dy)
      deepWater(c,0,-110,720,1390);drift(c,t)
      const [x,y]=S(t,[[8.7,369,429],[9.27,343,427],[9.42,342,422],[9.62,354,426],[9.94,344,431],[10.44,338,425],[11.16,235,422],[11.76,220,418]])
      const shut=.88*E(9.43,9.64,t)-.04*E(9.67,9.88,t)
      const look=S(t,[[8.7,-.93,.19],[9.14,-.93,.2],[9.25,-.97,.01],[9.58,-.96,.01],[10.27,-.97,.23],[11.12,-.58,.81],[11.7,-.13,.99]])
      ferry.draw(c,x,y,1063,t,{dx:look[0],dy:look[1],blink:wake(t,9.63,10.41),shut,seat:cc=>passengers(cc,t)})
      const [px,py,r]=S(t,[[8.72,158,359,.021],[9.25,162,407,.106],[9.47,163,405,.116],[9.68,135,408,-.072],[10.3,135,412,-.072],[10.66,148,601,.29],[10.99,233,850,.81],[11.43,422,990,1.27],[11.85,515,972,PI/2],[12.26,515,970,PI/2]])
      const gaze=[]
      for(let j=0;j<3;j++){
          const [wx,wy]=S(t,[[8.72,.97,.19],[9.4,.97,.3-j*.31],[9.77,.97,.17-j*.29],[10.39,.96,.03-j*.28],[11.36,.14,-.98],[11.9,.02,-.99],[14.55,-.02,-.99],[14.72,-.18,-.94],[15.47,.31,-.91],[15.62,.03,-.99]])
          // One eye per window. The remaining two look for their own riders.
          const follow=E(11.87,12.42,t)*(1-E(14.12,14.52,t))
          const who=E(12.88,13.34,t)+E(13.64,14.02,t)
          const wait=1-E(12.71+(2-j)*.69,13.06+(2-j)*.69,t)
          gaze.push([wx+follow*wait*(who+j-2)*.385,wy,wake(t,9.66+.065*j,12.84+.69*(2-j),15.93)])
      }
      wearer(tri,c,t,px,py,.718+.072*E(10.94,11.88,t),r,gaze,.105)
      for(let j=0;j<3;j++){
         const a=[12.65,13.34,14.02][j]
         floatUp(c,t,312+j*84,598+j*17,a,.69,8.2,101,-9)
      }
      floatUp(c,t,276,578,10.27,1.03,19,258,-51)
      floatUp(c,t,287,592,10.34,.88,10,263,-28)
      floatUp(c,t,235,666,9.65,1.36,7,246,35)
      c.restore()
   }
   return function dive(c,t){
      c.save();c.lineJoin=c.lineCap='round'
      c.beginPath();c.rect(0,0,720,1280);c.clip()
      if(t<1.75)catchTicket(c,t)
      else if(t<4.75)board(c,t)
      else if(t<6.79)faceToFace(c,t)
      else if(t<8.88)board(c,t)
      else if(t<16.58)cabin(c,t)
      else returned(c,t)
      c.restore()
   }
 }
 function returned(c,t=18){
      const world=TideWorld.make()
      c.save();c.lineJoin=c.lineCap='round'
      world.water(c,-320,t-18,0)
      const x=332+28*E(16.58,17.88,t),y=651+4*sin((t-18)*6)
      world.ring(c,x,656,107+18*sin((t-18)*5),.77)
      const k=E(16.42,17.61,t),l=E(16.81,18,t)
      world.ring(c,x-78,661,196*k,1-k);world.ring(c,x,650,152*l,1-l)
      disc(c,x,y,38,.44,t)
      c.restore()
 }
 return {make:_make,fry,returned}
})()

;
/* 回程票 · 水面的两张票，只有一张会掉下来。 */
const TideNeck=(()=>{
 const {fill,flat,line,plate}=LostArt,{rng,mark,ring}=LensBlink.brush
 const {eye,stages:S,ease:E}=BowBird
 const {sin,cos,hypot,abs,max,min,PI}=Math
 const neck=['#fac12c','#de8c18','#ffe787'],skin=['#d59b37','#af6723','#ffd26b'],ink='#292022'
 function peg(x,y,w,{tilt=0,flip=false}={}){
   const k=w/300,m=flip?-1:1,U=cos(tilt),V=sin(tilt)
   return [-30,-92,32].flatMap(v=>[x+k*(-300*m*U-v*V),y+k*(-300*m*V+v*U)])
 }
 let model
 function makeHead(){
    const lower=plate(222,95,c=>{
      c.translate(215,81)
      const shape='M-200 -53Q-94 -47 0 0Q-98 -26 -195 -23'
      fill(c,shape+'Z',neck,[-208,-77,220,83],.33,981,0,1.51)
      line(c,shape,4.5,ink)
    },2.6)
    const crown=plate(319,201,c=>{
      c.translate(308,153)
      const shape='M-300 -92C-240 -154 -199 -159 -167 -104 Q-61 -72 0 0 Q-89 -45 -186 -51 L-193 -22 Q-251 -17 -300 32'
      fill(c,shape+'Z',neck,[-305,-160,321,210],-.72,909,0,1.4)
      c.save();c.clip(new Path2D(shape+'Z'))
      fill(c,'M-171 -106 Q-76 -74 0 0 L-194 -35Z',['#f4af19','#de8423','#ffdb62'],[-190,-109,195,138],.37,919,0,1.21)
      const f=rng(171)
      for(let n=0;n<83;n++){
        const x=-317+141*f(),y=-129+150*f()
        mark(c,x,y,x+f()*27+6,y-24*f(),n%3===0?'#a8671c6c':'#fffbc2a0',.65+f()*2.7)
      }
      c.restore()
      line(c,'M-300 -92C-240 -154 -199 -159 -167 -104 Q-61 -72 0 0 Q-89 -45 -186 -51',5.1,ink)
      line(c,'M-197 -22 Q-251 -17 -300 32',5.4,ink)
      mark(c,-171,-84,-167,-82,'#5d3a22',4.1)
      mark(c,-154,-77,-151,-76,'#8f6124',3.1)
      line(c,'M-245 -125Q-195 -142 -183 -110',2.5,'#fff4be')
    },2.6)
    return {lower,crown}
 }
 function head(c,x,y,w,{dx=.85,dy=.45,blink=0,open=0,tilt=0,t=0,flip=false}={}){
    const {lower,crown}=model??=makeHead(),m=flip?-1:1
    c.save();c.translate(x,y);c.rotate(tilt);c.scale(w*m/300,w/300)
    c.save();c.translate(-196,-41);c.rotate(open*.32);c.translate(196,41)
    lower(c,-215,-81);c.restore()
    crown(c,-308,-153)
    const f=rng(333+Math.floor(t*8)%7)
    for(let n=0;n<46;n++){
      const xx=-305+88*f(),yy=-84+55*f()
      mark(c,xx,yy,xx+6+9*f(),yy-6*f(),n%3?'#fff5a58d':'#c5792988',1+1.2*f())
    }
    eye(c,-223,-84,27,m*dx*cos(tilt)+m*dy*sin(tilt),dy*cos(tilt)-dx*sin(tilt),blink,1.06)
    c.restore()
 }

 const smooth=(t,v,a=.10)=>sin(PI*E(v-a,v+a,t))
 const blink=(t,...events)=>max(0,...events.map(v=>smooth(t,v,.11)))
 const band=(t,a,b,d=.14)=>E(a-d,a,t)*(1-E(b,b+d,t))
 const waterY=680, squash=.86
 function over(y){return waterY+(waterY-y)*squash}
 const fishScale=1.11
 function beak(t){
   const [x,y,tilt]=S(t,[
     [0,483,424,0],[.44,483,424,0],[1.59,425,557,.48],[1.94,426,548,.47],[2.31,427,559,.46],[6.26,427,559,.46],
     [6.87,423,457,.18],[7.21,424,462,.19],[7.65,424,462,.19],
     [8.22,324,475,.21],[8.95,328,472,.20],[9.64,448,459,.21],[10.13,445,460,.22],
     [10.81,367,503,.33],[11.21,367,507,.32],[11.92,368,503,.30],
     [12.28,470,443,.14],[12.47,463,451,.16],
     [13.07,408,435,.18],[13.42,377,478,.25],[13.68,381,471,.25],[16,381,471,.25]
   ])
   const w=325
   const [dx,dy]=S(t,[
    [0,.94,.18],[.34,.94,.18],[.56,.68,.82],[1.43,.67,.81],[1.74,.41,.94],[4.83,.41,.94],
    [5.93,.85,.52],[7.37,.84,.48],[7.64,.38,.95],[8.47,.39,.94],[8.81,.86,.41],
    [9.72,.82,.54],[10.12,.52,.87],[11.78,.62,.79],[12.39,.92,.38],[12.61,.52,.88],[16,.52,.88]
   ])
   const open=S(t,[[0,.022],[11.79,.022],[12.14,.28],[12.26,.2],[12.47,.98],[12.78,.83],[13.2,.91],[13.35,.03]])[0]
   const lid=max(blink(t,.27,2.17,6.48,9.58,13.26),band(t,12.27,12.52,.108))
   return {x,y,w,tilt,open,dx,dy,blink:lid,t}
 }
 function angler(t){
   const [x,y,a]=S(t,[
     [0,816,807,-.16],[1.93,816,807,-.16],[2.47,683,799,-.18],[2.65,666,801,-.18],
     [3.09,584,795,-.135],[3.34,582,795,-.135],[3.72,591,801,.046],[4.05,574,790,-.69],
     [4.21,571,789,-.55],[4.61,574,790,-.51],[5.35,574,790,-.51],[6.51,574,790,-.51],
     [6.9,569,772,-.34],[7.19,568,781,-.43],[7.88,568,781,-.43],[8.42,465,799,-.52],
     [8.58,469,795,-.49],[8.99,473,795,-.49],[9.71,590,787,-.36],[9.92,586,779,-.39],
     [10.63,575,779,-.39],[11.16,517,809,-.61],[11.45,515,803,-.57],[11.91,515,803,-.57],
     [12.18,515,810,-.97],[12.41,498,806,-.95],[12.96,477,801,-.84],[13.09,477,804,-.84],
     [13.19,477,843,-.91],[13.45,477,799,-.83],[13.71,477,806,-.842],[13.91,477,804,-.84]
   ])
   let walk=0
   for(const [u,v] of [[7.88,8.42],[9.11,9.72],[10.63,11.16]]){
      if(t>=u&&t<v)walk=sin(3*PI*(t-u)/(v-u))
   }
   const [dx,dy]=S(t,[
     [0,-.79,-.66],[2.58,-.74,-.65],[2.82,-.98,-.28],[3.95,-.98,-.3],[4.6,-.89,-.44],[6.48,-.89,-.44],
     [6.83,-.94,.16],[7.8,-.94,.16],[8.78,-.95,.08],[9.11,-.32,.91],[10.42,-.96,.18],
     [11.43,-.39,.82],[11.82,-.39,.82],[12.34,-.74,-.68],[13.11,-.74,-.68],
     [13.7,-.96,-.20],[14.13,-.96,-.20],[14.36,-.12,-.99],[15.07,-.12,-.99],[15.28,-.65,-.76]
   ])
   return {x,y:y-4.5*abs(walk),a,walk,dx,dy,blink:max(blink(t,3.78,7.06,10.78,14.91),band(t,13.11,13.39,.08)),t}
 }
 function ticket(t,b,f){
   if(t<12.44)return {x:b.x+22.6,y:b.y+22.4,a:.12*sin(t*3.4),stretch:1,back:false}
   if(t<13.09){
     const h=(t-12.44)/.65
     return {x:486.1+3.7*h-22*sin(PI*h),y:472.9+329.1*h*h,a:.12*sin(12.44*3.4)-.41*sin(PI*2*h)+.19*h,stretch:max(.063,abs(cos(PI*2*h))*(1-.72*h*h)),back:cos(PI*2*h)<0}
   }
   return {x:f.x+12.8,y:f.y-2,a:.19-.15*smooth(t,13.2,.115)+.08*smooth(t,13.46,.14),stretch:.28,back:false}
 }
 function makeFish(){
    const fin=(c,d,shadow=skin)=>fill(c,d,shadow,[-36,-16,152,191],1.22,836,1.5,1.21,'#9c6023')
    const gold=plate(112,144,c=>{
       c.translate(16,6)
       const back='M27 31Q48 35 67 72L53 66L62 74L44 72Z'
       fin(c,back)
       const d='M0 0 Q24 7 42 38 Q58 65 49 96 Q44 118 46 129L40 121L36 132L26 102 Q13 87 9 59 Q10 31 0 0Z'
       fill(c,d,skin,[-5,-5,85,156],1.29,804,1.6,1.82,'#824d23')
       c.save();c.clip(new Path2D(d))
       const r=rng(202)
       for(let j=0;j<85;j++){
          let v=11+r()*96
          mark(c,r()*41,v,r()*43,v+2+r()*12,j%3===0?'#d6802057':'#f9d98262',.82)
       }
       c.restore()
       mark(c,8,15,13,25,'#ffe589',1.4)
    },3.72)
    const tail=plate(47,58,c=>{
       c.translate(7,19)
       fin(c,'M-4 -1Q22 -9 28 -9L25 1L19 5L32 3L27 17L9 11L21 22L10 28Q2 19 -4 9')
       line(c,'M1 3L20 -3 M2 6L21 11 M4 11L12 19',1.3,'#af651b')
    },3.5)
    function lit(c,f){
       const {x,y,a,walk,dx,dy,t}=f
       const [sx,sy]=[sin(a),-cos(a)],gx=-13,gy=58
       const far=[gx+19*sx,gy+19*sy],near=[gx-5*sx,gy-5*sy]
       c.save();c.translate(x,y);c.scale(fishScale,fishScale)
       c.save();c.translate(46,102);c.rotate(.07*sin(8*t)+.41*walk+.18*smooth(t,12.18,.26));tail(c,-7,-19);c.restore()
       // The far grip's limb runs behind the flank and behind the rod.
       let d='M22 54 Q4 47 '+(far[0]-3)+' '+(far[1]-4)+' l-2 7 Q5 57 18 65Z'
       flat(c,d,'#ad6324',1.45,'#804524')
       gold(c,-16,-6)
       const r=rng(276+Math.floor(t*8)%6)
       for(let j=0;j<35;j++){
        const vx=19+18*r(),vy=41+r()*56
        mark(c,vx,vy,vx+r()*2,vy+1+r()*8,'#ffdc8559',.61+r()*.82)
       }
       eye(c,18,27,9.2,dx,dy,f.blink,1.21)
       c.save();c.translate(gx,gy);c.rotate(a)
       const rod='M-4 31Q-6 -90 -1 -192L2 -192 Q-.4 -93 5 31Z'
       flat(c,rod,'#28252a',1.2,'#161b25')
       for(let j=0;j<64;j++){
         const ry=r()*214-190
         mark(c,r()*3-2.4,ry,r()*3-1,ry+3+r()*6,'#daac7852',.7)
       }
       line(c,'M-4 -5h9 M-4 -3h9 M-4 22h9',1.5,'#995627')
       c.restore()
       // Two small hooked strokes on the far side, broad near fin partly covering the rod.
       c.save();c.translate(...far);c.rotate(a)
       flat(c,'M-3 6Q-12 3 -6 -7Q0 -12 6 -5L0 -4L5 -1L-2 0L1 3Z','#d99934',1.3,'#965724')
       c.restore()
       c.save();c.translate(...near)
       let mx=23-near[0],my=72-near[1]
       let edge='M'+mx+' '+my+' Q11 4 6 -3 Q-6 -12 -9 -4L-3 -2 Q-11 0 -7 3 L-3 3 Q-7 6 -3 8 Q10 18 '+(mx+2)+' '+(my+5)
       flat(c,edge+'Z','#dfa63c')
       line(c,edge,1.3,'#975231')
       mark(c,1,4,mx*.8,my+1,'#ffe594',1.52)
       c.restore()
       c.restore()
    }
    return lit
 }

 function stroke(c,x,y,ww,t,start,lft){
   if(t<start||t>start+lft)return
   const u=(t-start)/lft
   TideWorld.make().ring(c,x,y,ww*(.12+.88*u),sin(PI*(u**.72))*.91)
 }
 function rig(f,d){
   const {x,y,a,t}=f,P=x+fishScale*(-13+192*sin(a)),Q=y+fishScale*(58-192*cos(a))
   const base=d.x+29,high=over(d.y)+6
   let M,N,bend
   if(t<3.34){M=P-17;N=Q+79;bend=-11}
   else if(t<4.61){
      ;[M,N,bend]=S(t,[
        [3.34,521.9,727.5,-11],[3.72,544,735,-17],[3.86,465,660,25],
        [4.08,354,683,14],[4.34,388,749,-13],[4.61,base,high,-14]
      ])
   }else if(t<11.92){
      M=base;N=high
      bend=-14*(1-E(6.15,6.64,t))+8*E(6.21,6.69,t)-7*E(9.0,9.34,t)
   }else{
      ;[M,N,bend]=S(t,[
       [11.92,419.6,819,1],[11.99,353,738,2],[12.10,290,635,-5],[12.29,239,634,-15],[12.55,231,711,-41],
       [12.93,309,812,-13],[13.23,285,854,-16],[13.74,275,792,-10],[14.22,318,813,-6],[14.71,285,820,-7],[15.28,310,822,-1],[16,300,822,-2]
      ])
   }
   return {P,Q,M,N,bend}
 }
 function rodLine(c,f,d){
   const {P,Q,M,N,bend}=rig(f,d),k=(f.t>4.21&&f.t<12.04)?1:0
   const path=new Path2D()
   path.moveTo(P,Q)
   if(f.t>3.58&&f.t<4.46){
     const h=E(3.58,3.95,f.t)-E(4.07,4.46,f.t)
     path.bezierCurveTo(P-24*h,Q-54*h+23,M+14*h,N-18*h-32,M,N)
   }else path.quadraticCurveTo((P+M)/2+bend,(Q+N)/2+5,M,N)
   c.save();c.strokeStyle='#f6ecd1bb';c.lineWidth=4.1;c.stroke(path)
   c.strokeStyle='#2b2222';c.lineWidth=1.97;c.stroke(path)
   c.translate(M,N)
   const a=k?-.08:.62*sin(PI*min(1,f.t*2))+max(0,1-E(12.12,15.66,f.t))*sin((f.t-11.92)*12)*E(11.97,12.35,f.t)
   c.rotate(a)
   c.strokeStyle='#201f23';c.lineWidth=3.32
   c.stroke(new Path2D('M0 -2L0 5Q-1 15 -9 13 Q-17 10 -13 1L-10 5'))
   c.lineWidth=1.4;c.strokeStyle='#f2cda2';c.stroke(new Path2D('M-1 6Q-4 14 -11 11'))
   c.restore()
 }
 function paintNeck(c,b,scrub){
   const {x,y,w}=b
   const [cx,cy,ux,uy,lx,ly]=peg(x,y,w,b),u=ux+2,l=lx+2
   const top=new Path2D(),bottom=new Path2D(),shape=new Path2D()
   const dx=max(66,min(161,(u+107)*.38))
   const bow=47+47*E(.025,.41,b.tilt)
   const start=uy+bow
   const m=sin(b.tilt)*.56-cos(b.tilt)
   for(const p of [shape,top]){
     p.moveTo(-90,start)
     p.bezierCurveTo(-39,uy-34,u-.83*dx,uy-m*dx*.58,u,uy)
   }
   bottom.moveTo(l,ly)
   shape.lineTo(l,ly)
   for(const p of [bottom,shape])p.bezierCurveTo(l-dx*.83,ly-m*dx*.58,-42,ly-33,-90,ly+bow)
   shape.lineTo(-100,start+183);shape.closePath()
   c.save();c.clip(shape)
   scrub(c,Math.min(ux-544,-26),uy-300)
   const r=rng(172+Math.floor(8*b.t)%5)
   for(let j=0;j<142;j++){
     const q=cx-360*r(),v=cy+85*r()-39
     mark(c,q,v,q+6+r()*12,v-r()*12,j%3?'#fffad266':'#d18b3280',.8+r()*1.1)
   }
   c.restore()
   line(c,top,5.5,ink);line(c,bottom,5.5,ink)
 }
 function make(){
   const world=TideWorld.make(),fish=makeFish()
   const brush=plate(635,723,c=>{
     fill(c,'M-5 -4H652V735H-5Z',neck,[-10,-13,668,782],-.76,101,0,1.43)
     const r=rng(402)
     for(let i=0;i<585;i++){
       let x=r()*660,y=r()*700
       mark(c,x,y,x+24+r()*33,y-24-r()*43,r()<.62?'#fff4c067':'#db7c2a5f',1+r()*3.8)
     }
   },1.76)
   const disks=[false,true].map(back=>plate(86,86,c=>{BowBird.dot(c,43,43,35,back);if(!back)line(c,ring(43,43,19,19,1),5.7,'#ffe7aa')},3))
   function paper(c,d){
     c.save();c.translate(d.x,d.y);c.rotate(d.a);c.scale(1,d.stretch)
     disks[d.back?1:0](c,-43,-43)
     c.restore()
   }
   function large(c,b,d,mirror=false){
      paintNeck(c,b,brush)
      if(b.t<12.44)paper(c,d)
      else if(mirror&&b.t<12.76){c.save();c.globalAlpha*=1-E(12.44,12.76,b.t);paper(c,d);c.restore()}
      head(c,b.x,b.y,b.w,b)
   }
   function shine(c,b,d){
      c.save();c.translate(0,waterY);c.scale(1,-squash);c.translate(0,-waterY)
      c.globalAlpha=.66;large(c,b,d,true)
      c.restore()
      const r=rng(889)
      for(let j=0;j<86;j++){
        const y=over(b.y)-44+r()*222,x= -77+r()*(max(b.x,440)+125)+10*sin(1.71*b.t+j*7)
        mark(c,x,y,x+8+r()*71,y+2*sin(b.t+j),j%4?'#377f89a7':'#ebfed586',1.25+r()**2*6.3)
      }
   }
   function bridge(c,t){
     c.save();c.translate(62,0)
     world.post(c,665,628,118)
     line(c,'M691 568L686 42',12,ink);line(c,'M691 568L686 42',6,'#ffcb82')
     flat(c,'M686 42L480 72L532 104L484 154L686 132Z','#d94636',6,ink)
     line(c,ring(611,97,25,25,.7),8,'#ffefce')
      world.post(c,617,569,69)
      flat(c,'M522 611L535 560H736V603Q656 591 645 716H616Q623 645 589 621Z','#382730',4.6,ink)
      line(c,'M527 601L737 594 M528 564 L753 548',13,'#955533')
      line(c,'M527 578L729 565',7,'#bc7a40')
      line(c,'M527 561L733 545',4,'#ffd894')
      line(c,'M537 565L530 603',5.4,ink)
     for(let j=0;j<14;j++)mark(c,560+12*j,566,569+j*12,591,'#c7865466',4.7)
     c.restore()
   }
   const trail=[]
   for(let [start,end] of [[7.88,8.42],[9.11,9.72],[10.63,11.16]]){
      for(let n=0;n<3;n++){
        const t=start+(end-start)*n/3,f=angler(t)
        trail.push([t,f.x+55,f.y+136])
      }
   }
   return function draw(c,t){
     const b=beak(t),f=angler(t),d=ticket(t,b,f)
     let info
     if(t<2.54)info=[1,360,640]
     else if(t<3.93)info=[2.19,538,781]
     else if(t<5.65)info=[2.87,414,847]
     else if(t<11.78)info=[1.08,381,639]
     else if(t<13.93)info=[1.36,396,620]
     else info=[2.19,413,817]
     const [scale,x,y]=info
     c.save();c.lineCap=c.lineJoin='round';c.translate(360,640);c.scale(scale,scale);c.translate(-x,-y)
     c.save();c.translate(-78,-73);c.scale(1.42,1.15);world.sky(c);c.restore()
     world.water(c,538,t)
     c.fillStyle='#17627631';c.fillRect(0,544,720,758)
     shine(c,b,d)
     stroke(c,449,761,163,t,1.34,.98)
     stroke(c,449,761,221,t,1.83,1.16)
     if(t<12.44)stroke(c,469,over(583)+18,198,t,4.61,1.24)
     stroke(c,411,817,320,t,12.12,.96)
     stroke(c,443,853,358,t,12.31,1.09)
     stroke(c,507,937,216,t,13.22,.81)
     stroke(c,507,930,285,t,13.56,1.31)
     for(let [time,x,y] of trail)stroke(c,x,y,128,t,time,.61)
     large(c,b,d)
     if(t>11.97&&t<12.57){
       for(let i of [0,1,2,3]){
         const z=(t-11.97-.018*i)/(.36+i*.05)
         if(z<=0||z>=1)continue
         const x=406-(19+28*i)*z,y=817-(81+i*18)*4*z*(1-z)+6*z
         c.save();c.translate(x,y);c.rotate(z*1.9-.8)
         flat(c,ring(0,0,3.7-z,7-4*z,.4),i%2?"#73bdac":"#ffe2ad",1.5,"#215268")
         c.restore()
       }
     }
     rodLine(c,f,d)
     fish(c,f)
     if(t>=12.44)paper(c,d)
     const ripple=E(2.48,2.94,t)
     const yy=f.y+124-19*smooth(t,13.19,.13)
     for(let [u,v,j] of [[6,11,57],[23,18,34],[54,5,51],[-3,-1,36]]){
       const g=f.x+u+3*cos(u+t*4)*ripple
       mark(c,g,yy+v,g+j,yy+v+1,'#307d86d2',6)
       mark(c,g,yy+v-1,g+j*.74,yy+v-2,'#f9e5a9',1.7)
     }
     bridge(c,t)
     c.restore()
   }
 }
 return {head,peg,make}
})()

;
/* 巴洛。图中从左到右的四条腿，在浅水中轮流支承。 */
const TideFerry=(()=>{
 const {fill,plate,flat,line}=LostArt,{mark,ring,rng}=LensBlink.brush,{ease:E,stages:S,eye}=BowBird
 const {cos,sin,PI,hypot}=Math
 const ink='#1a2026',waterBlue=['#2064a5','#124481','#5191cc'],ochre=['#ffa542','#cb5626','#ffd56a'],deep='#171927'
 const back='M0 0 C14 -34 73 -49 114 -51 Q186 -62 231 -47 C389 -36 444 22 470 124 L488 205 Q441 189 382 191Q306 182 229 201 Q194 207 177 164L210 126L214 63Q142 20 -2 4Z'
 const opening='M-1 -1 C58 -7 188 7 231 72 Q252 110 211 128 Q136 159 10 171 L5 179Q121 215 228 184L254 131L249 58L176 -9 L15 -23Z'
 const jaw='M9 177Q119 169 211 129 Q229 120 234 99L302 139 Q312 175 294 192Q197 222 82 210Q31 206 9 177'
 const mouthUpper='M0 0C23 -35 57 -40 102 -50Q171 -65 238 -43C329 -17 334 22 312 55L276 84L236 95C211 24 88 -1 0 0'
 const cream=['#fff0c8','#dbaa77','#fff5dc']
 function tooth(c,x,y,w,h,r=0){
    c.save();c.translate(x,y);c.rotate(r)
    const p=`M${-w*.5} 0L${w*.5} 0L0 ${h}Z`
    fill(c,p,cream,[-w/2,Math.min(0,h),w,Math.abs(h)],1.35,x+72,2.7,1,ink)
    c.restore()
 }
 function stipple(c,d,n,key){
   c.save();c.clip(new Path2D(d));const r=rng(key)
   for(let j=0;j<n;j++){
     let x=r()*481,y=r()*288-62
     mark(c,x,y,x+8+r()*20,y+5+r()*17,j%6===0?'#0a335899':'#f6e4b990',1+r())
   }
   c.restore()
 }
 function make(){
    const torso=plate(521,316,c=>{
      c.translate(12,86)
      fill(c,back,waterBlue,[-7,-61,508,277],.796,33,0,1.91)
      line(c,'M0 0 C14 -34 73 -49 114 -51 Q186 -62 231 -47 C389 -36 444 22 470 124 L488 205 Q441 189 382 191Q306 182 229 201',5,ink)
      stipple(c,back,113,168)
    },1.85)
    const upper=plate(306,188,c=>{
      c.translate(13,86)
      const rows=[[31,0,29,30,-.12],[68,4,32,31,-.1],[107,10,33,32,.14],[146,21,29,27,.18],[178,34,26,21,.31],[205,50,22,20,.4]]
      for(let [x,y,w,h,a] of rows)tooth(c,x,y-4,w,h+4,a)
      c.save();c.clip(new Path2D('M-6 -82H234L262 14L240 100L-6 78Z'))
      fill(c,mouthUpper,waterBlue,[-11,-77,318,183],.37,264,0,1.73)
      c.restore()
      line(c,'M0 0C23 -35 57 -40 102 -50Q171 -65 238 -43 M0 0C88 -1 211 24 236 95',4.8,ink)
      const r=rng(785)
      for(let i=0;i<69;i++){
         let x=r()*167+30,y=r()*19-26;mark(c,x,y,x+9+r()*17,y+r()*6-5,i%3?'#fff3c776':'#00396499',1.15+r())
      }
    },2)
    const lower=plate(341,185,c=>{
      c.translate(15,-57)
      for(let [x,y,w,h,a] of [[36,177,30,29,-.15],[76,172,31,32,-.22],[118,162,31,33,-.3],[157,151,29,27,-.37],[191,137,26,24,-.44],[217,121,19,17,-.61]])tooth(c,x,y+4,w,-h-5,a)
      fill(c,jaw,waterBlue,[-9,91,322,137],-.26,777,0,1.55)
      line(c,'M9 177Q119 169 211 129 Q229 120 234 99 M9 177Q31 206 82 210Q182 220 252 203',5,ink)
      line(c,'M27 184Q113 206 189 179',2.1,'#f7f3c175')
    },2)
    const legs=[0,1].map(id=>plate(163,226,c=>{
      c.translate(89,20)
      const d='M-16 -2 Q-18 70 -43 132L-70 151L-45 148L-62 165L-31 152L-28 171L-9 148Q9 99 22 -5Z'
      fill(c,d,id?waterBlue:['#184f89','#102c5d','#2c699e'],[-71,-7,118,182],1.75,352,0,1.56)
      line(c,'M-16 -2Q-18 70 -43 132L-70 151L-45 148L-62 165L-31 152L-28 171L-9 148Q9 99 22 -5',5,ink)
    },2))
    const inside=plate(295,273,c=>{
      c.translate(11,34)
      fill(c,'M0 0Q100 -18 179 -12 Q239 13 250 88L250 141L216 174L9 177Q183 166 221 118Q242 92 202 56Q135 16 2 1Z',[deep,'#0b0e18','#292437'],[0,-14,262,220],-.38,23,0,1.17)
    })
    const tongue=plate(237,141,c=>{
       c.translate(-29,-61)
       fill(c,'M41 151C53 111 126 103 188 119Q215 128 233 85 L244 165L39 187Z',['#973d47','#622445','#d26b52'],[32,80,225,132],-.37,932,3.1,1.05,'#321b2c')
       line(c,'M83 129Q130 113 207 137',3,'#ef9f76')
    },1.84)
    const loaf=plate(133,108,c=>{
       c.translate(67,58)
       const p='M-40 28L-45 -4Q-68 -29 -39 -42Q-16 -53 24 -42Q61 -38 49 -4L37 33Z'
       fill(c,p,ochre,[-63,-51,129,98],-.85,339,4.6,1.21,'#421e1e')
       fill(c,'M-28 18L-30 -9Q-47 -24 -24 -30Q3 -41 28 -25Q39 -22 29 -8L22 23Z',cream,[-47,-48,90,81],1.42,921,2,1.13,'#c46b34')
       for(let [x,y] of [[-24,-15],[10,0],[8,11],[18,-18],[-3,-20],[-13,5]])flat(c,ring(x,y,2.4,3,.61),'#ba8756')
    },2.1)
    function draw(c,x,y,w,t,pose={}){
       c.save();c.translate(x,y);c.scale(w/488,w/488)
       let {shut=0,dx=-.92,dy=.32,blink=0,step=0,speed=0,food=0,carry,seat,front}=pose
       for(let j of [1,3,0,2]){
         const phase=step*PI*2+j*PI*.71,swing=sin(phase)*speed, lift=Math.max(0,cos(phase))*speed
         c.save();c.translate([124,205,310,409][j],[176,154,166,159][j]);c.transform(1,.063*swing,.216*swing,1-.138*lift,0,0)
         legs[1-j%2](c,-89,-20);c.restore()
       }
       torso(c,-12,-86)
       c.save();c.beginPath()
       c.moveTo(0,0);c.bezierCurveTo(95,-26,199,-1,244,44);c.lineTo(252,172)
       c.lineTo(13+10*shut,178-103*shut);c.quadraticCurveTo(76-26*shut,82-31*shut,0,1);c.closePath();c.clip()
       c.fillStyle=deep;c.fillRect(-3,-29,261,238)
       inside(c,-11,-34)
       if(seat)seat(c)
       else{
         c.save();c.translate(0,-28*shut)
         tongue(c,29,61)
         if(food>0){
           food=Math.min(1,food)
           c.save();c.translate(248-141*food,99-9*food)
           c.rotate(-.28+.31*food);c.scale(.69+.19*food,.69+.19*food);loaf(c,-67,-58);c.restore()
         }
         c.restore()
       }
       c.restore()
       if(carry)carry(c)
       c.save();c.translate(236,100);c.rotate(.448*shut);c.translate(-236,-100)
       lower(c,-15,57);c.restore()
       upper(c,-13,-86)
       const r=rng(223+Math.floor(t*7)%5)
       for(let i=0;i<101;i++){
         let X=264+r()*142,Y=36+r()*125
         mark(c,X,Y,X+3+r()*9,Y+3+r()*11,i%2?'#e8f1bf79':'#0c355d6d',1.2)
       }
       eye(c,118,-51,20,dx,dy,blink,1.055)
       eye(c,185,-43,29.3,dx,dy,blink,1.07)
       if(front)front(c)
       c.restore()
    }
    return {draw}
 }
 return {make}
})()

;
/* 半拍码头的声音。从桩上敲出一声，让对岸迟半拍应一声。 */
const TideEar=(()=>{
 const rate=48000,T=2*Math.PI,{sin,cos,exp,PI,min,max}=Math
 const v=(s=599)=>()=>(((s=Math.imul(1664525,s)+1013904223)|0)/2147483648)
 function one(kind,hz,d=1,key=201){
   const a=new Float32Array(Math.floor(rate*d)),rand=v(key)
   let x=0,b=0,r=0,phase=0,q=0,low=0,mid=0,bright=0,weight=0
   for(let j=0;j<a.length;j++){
     let t=j/rate,f=t/d,tail=min(1,(1-f)*11),z=rand()
     low+=.049*(z-low);mid+=.19*(z-mid);bright+=.54*(z-bright)
     let l=mid-low,h=bright-mid
     const H=T*hz*t
     const hit=(p,delay=0)=>max(0,min(1,1200*(t-delay)))*exp(-p*max(0,t-delay))
     switch(kind){
       case 'pier':case 'bone':case 'echo':{
          let hard=kind==='bone',air=kind==='echo'
          x=hit(hard?12:17)*(sin(H)+.32*sin(H*2.03)+.21*sin(H*(hard?3.1:3.78)))+.34*hit(32)*sin(H*.53)
          x+=hit(68)*(hard?.95*h:.75*l+.8*low)+.14*hit(8)*sin(H*1.475)
          if(air){q+=.09*(x-q);x=q*1.45}
          break
       }
       case 'trill':
          phase+=T*hz*(1-.16*cos(f*PI*1.5)+.012*sin(t*153)+.088*sin(f*PI)+.003*rand())/rate
          x=(sin(phase)+.16*sin(phase*2)+.038*sin(phase*3)+.2*l)*sin(PI*f)**1.15*(.84+.16*cos(49*t));break
       case 'pop':
          phase+=T*hz*(.58+.65*(1-exp(-t*54))+.11*f)/rate
          x=hit(5/d)*(1-exp(-t*967))*(sin(phase)+.17*sin(phase*2)+.6*low);break
       case 'spring':
          phase+=T*hz*(1.18-.37*f+.027*sin(103*t)*exp(-4*t))/rate
          x=hit(4.7/d)*(sin(phase)+.42*sin(phase*2.08)+.19*sin(phase*3.1))+.74*l*hit(123)
          break
       case 'hull':
          phase+=T*hz*(1-.29*f+.014*sin(23*t))/rate
          x=sin(PI*f)**1.3*(.48*sin(phase)+.14*sin(phase*1.469)+4*low);break
       case 'page':
          x=sin(f*PI)**1.55*(1+.32*sin(t*94)+.27*sin(t*233))*(l*1.6+.41*h+.35*low)
          break
       case 'splash':case 'slip':{
          b+=.013*(low-b)
          if(rand()>.985){r=hz*(.9+rand()*.47);weight=1}
          weight*=.988;phase+=T*r/rate
          x=(kind==='slip'?sin(f*PI)**.74:hit(5/d)*(1-exp(-763*t)))*(2.98*(low-b)+.43*l+.148*h+.096*sin(phase)*weight+1.67*b)
          break
       }
       case 'dip':
          phase+=T*hz*(1.06-.36*f+.11*sin(t*42))/rate
          x=hit(4/d)*(sin(phase)+2*low+.27*sin(phase*2));break
     }
     a[j]=x*tail
   }
   return a
 }
 function score(){
   let cues=[],base=0
   const cue=(t,kind,hz,d,vol,pan=0)=>cues.push([base+t,kind,hz,d,vol,pan])
   const pop=(t,f,s=.08,p=0)=>cue(t,'pop',f,.17,s,p)
   const page=(t,d,s,p=0)=>cue(t,'page',662,d,s,p)
   const wet=(t,s,p=0,d=.38,f=960)=>{
     cue(t,'splash',f,d,1.2*s,p)
     pop(t+.008,f*.39,.67*s,p);pop(t+.061,f*.66,.4*s,p-.08);pop(t+.139,f*.97,.22*s,p+.09)
   }
   const glide=(t,d=.41,s=.13,p=0)=>cue(t,'slip',952,d,s,p)
   cue(.69,'trill',1412,.153,.097,-.4);cue(.884,'trill',1735,.18,.076,-.41)
   pop(1.36,967,.055,.16);pop(1.58,1143,.043,.31)
   page(2.78,.19,.027,.4)
   ;[4.09,6.66,8.04,9.31,10.48].forEach((t,i)=>{
     cue(t,'pier',391-i*3,.45,.24,.49)
     cue(t+.394,'echo',291-i*3,.45,.172,-.49+.18*i)
     if(i&&i<4)wet(t+.567,.098,-.5+.237*i,.24,1350)
   })
   page(5.59,.26,.157,-.44)
   cue(11.05,'pier',572,.26,.136,.24)
   cue(11.17,'pier',548,.24,.089,.36)
   page(12.03,.182,.15,.04);cue(12.08,'dip',363,.115,.07)
   cue(12.92,'bone',799,.227,.138)
   page(12.96,.265,.114)
   ;[0,.147,.372,.616].forEach((q,i)=>cue(13.01+q,'trill',[1249,1592,1795,1426][i],[.121,.12,.247,.204][i],.137,-.22+i*.087))
   cue(12.958,'spring',977,.367,.055,.17);page(13.34,.371,.11,.07)
   cue(14.08,'pier',700,.163,.12,-.09)
   page(14.11,.174,.133,-.26)
   page(15.08,.41,.099,.11)
   cue(15.58,'spring',683,.353,.118,.15);cue(15.99,'spring',581,.261,.04,.05)
   base=18
   page(.43,.213,.097);page(.91,.21,.148)
   cue(1.2,'spring',457,.4,.072,.18)
   wet(3.34,.128,.11,.24,1427)
   pop(4.26,541,.098,-.16)
   cue(5.21,'hull',97,1.688,.132,.22)
   ;[7.24,7.78,8.33].forEach((t,i)=>{
     wet(t,.107+i*.035,-.17,.294+i*.1,1397-i*249)
     cue(t+.011,'dip',356-i*57,.208,.064,-.16)
   })
   cue(9.64,'dip',163,.51,.193,.16);cue(9.642,'pier',284,.266,.133,.16)
   pop(10.27,501,.085,.4);pop(10.39,731,.061,.32)
   glide(11.65,.595,.114,-.3)
   ;[12.65,13.34,14.02].forEach((t,i)=>{
      pop(t,609+138*i,.097,i*.36-.37);pop(t+.082,928+i*185,.055,i*.27-.36)
   })
   glide(16.69,1.12,.038)
   base=36
   cue(.795,'bone',881,.173,.123);wet(.874,.082,.1,.24,1442)
   glide(1.19,.34,.085,-.09)
   ;[2.64,3.83,5.13].forEach((t,i)=>{
      glide(t,.54,.077,-.26)
      wet(t+.88,.18,-.55,.43,1116+i*217)
   })
   page(7.13,.68,.112,.24);cue(7.66,'dip',196,.218,.076,.11)
   cue(8.51,'hull',146,1.36,.054,.44)
   ;[10.11,10.73,11.35].forEach((t,i)=>{
     cue(t,'bone',829+8*i,.32,.2+i*.018,-.36)
     cue(t+.034,'dip',326,.095,.082,-.32)
   })
   page(11.53,.871,.083,.2);cue(12.37,'dip',175,.26,.048,.36)
   cue(14.26,'pier',587,.145,.079,-.22);page(13.81,.568,.073,-.49);page(15.07,.284,.062,-.28)
   glide(15.47,.66,.079,-.13);cue(16.22,'pier',271,.163,.07,-.09);cue(16.19,'dip',223,.204,.083,-.11)
   for(let i=0;i<16;i++){
      let t=16.95+i*.355,p=-.32+i*.052,g=1-.032*i
      glide(t-.064,.228+.18*(i%2),(.048+.014*sin(i*.82))*g,p);if(i%3===1)pop(t+.114,956-i*14,.044*g,p+.13)
      cue(t,'dip',126+i%3*19,.218,.053*g,p)
      if(i%2===1)pop(t+.084,619+11*i,.045*g,p)
   }
   cue(20.01,'trill',1529,.19,.044,-.58);cue(20.23,'trill',1735,.177,.032,-.57)
   cue(16.29,'bone',1149,.17,.092,.09)
   cue(22.36,'pier',367,.36,.128,.62);cue(22.72,'echo',273,.32,.08,-.32)
   page(22.72,.633,.07,.28)
   glide(23.36,1.49,.17,.42)
   ;[23.58,23.91,24.25,24.67].forEach((t,i)=>pop(t,368+i*92,.073,.44))
   base=62
   page(.48,.37,.069,-.36)
   glide(1.34,.42,.065,-.3);glide(1.83,.364,.057,-.28)
   wet(2.59,.148,.42,.52,1317)
   page(3.35,.412,.125,.23);cue(3.74,'spring',364,.324,.064,.36)
   cue(4.61,'bone',951,.206,.105,.13);pop(4.66,1551,.071)
   page(6.46,.295,.084,-.25);cue(6.71,'spring',624,.311,.063)
   ;[7.88,9.11,10.63].forEach((t,i)=>{
      for(let k=0;k<3;k++)glide(t+k*.173,.20,[.097,.123,.103][k],i===1?.18-.13*k:-.14+.14*k)
      pop(t+.42,853+i*51,.049,(i===1?-.19:.15))
   })
   page(11.91,.18,.087);cue(12.12,'spring',492,.379,.174,.19)
   page(12.44,.498,.144,.31)
   cue(13.09,'dip',213,.16,.129,.31);page(13.08,.112,.168,.33)
   pop(13.22,898,.064,.27);pop(13.56,723,.045,.41)
   return cues.sort((a,b)=>a[0]-b[0])
 }
 function stereo(){
   const length=78*rate
   let out=[new Float32Array(length),new Float32Array(length)]
   const rand=v(317)
   for(let j=0;j<2;j++){
     const chan=out[j]
     let a=0,b=0,d=0,e=0
     for(let i=0;i<length;i++){
       let x=rand(),t=i/rate
       a+=.017*(x-a);b+=.0041*(a-b)
       d+=.121*(x-d);e+=.037*(d-e)
       let k=1-.69*max(0,min(1,t-24,34.5-t))
       chan[i]=(.042*(a-b)+.014*(d-e)*k)*(.67+.13*sin(2.07*t+.5*j)+.135*sin(1.41*t+2*j)+.057*sin(4.3*t+j))
     }
   }
   score().forEach(([t,kind,hz,d,vol,pan],i)=>{
     const wave=one(kind,hz,d,1101+31*i)
     for(let j=0;j<2;j++){
        let a=out[j],v=vol*Math.sqrt(.5*(1+(j?pan:-pan)))
        for(let k=0;k<3;k++){
           const start=Math.round((t+[0,.064+j*.014,.113+j*.023][k])*rate)
           const gain=[1,.09,.044][k]*v
           for(let l=0;l<wave.length;l++)if(l+start<length)a[l+start]+=wave[l]*gain
        }
     }
   })
   for(let a of out)for(let j=0;j<length;j++)a[j]*=min(1,j/(rate*.35),(length-j)/(rate*1.25))
   return out
 }
 return {rate,one,score,stereo}
})()

;
/* 夜潮住房。水是升降机，客人按上一幕放映室里的座位排队。 */
const TideCove=(()=>{
  const {fill,flat,line,C,plate}=LostArt,{ring,mark,rng}=LensBlink.brush,{sin,cos,PI,max,min,abs}=Math
  const {eye,ease:E,stages:S,dot}=BowBird
  const objects=['一片面包','一把小凳','一声敲门'],riders=['粉鱼','金鱼','青鱼'],birds=['鹤岚','斯尼','悠娜'],rooms=['上层','中层','下层']
  const stories=[
    [
     ['留一角','鹤岚咬了一小口，忽然发现面包背面有邮票。她赶紧停住，衔着剩下的半封信，等那一口长回来。','等到清早，粉鱼带来一小瓶果酱，补上了邮票旁边的缺口。',25,'鹤岚等的另一封信'],
     ['夹页','斯尼问能剪吗。粉鱼把面包转了个身，让他从两片中间剪。','夹在当中的清晨飞了出来。楼上才刚刚睡下，他赶快拿面包把太阳夹了回去。',3,'奎因数过多少次日出'],
     ['两份早饭','悠娜把面包分给水里的自己。她吃了一口，那一位也吃了一口。','她舍不得吃完。最后两口一直对着，等粉鱼从中间穿过去，一口一个。',19,'索尔也留了第二份']
    ],
    [
     ['坐一会儿再走','鹤岚家没有椅子。她总以为送完信就得走。金鱼在门里搁下一把，门关不上了。','那晚，鹤岚第一次在自家门口坐到天黑。最后一封信，慢慢地走了进去。',25,'那封信的收件人'],
     ['平了','凳子一脚长，一脚短。斯尼修掉长的那一截，凳子又往另一头倒。','金鱼不让他再剪。它把掉下的那一小截衔回来，垫到另一只脚底下。平了。',11,'还有谁也看不得一点歪'],
     ['脚在哪儿','悠娜把脑袋搁在小凳上，打算坐一会儿。可是身子还站在对岸，脚不肯睡。','金鱼把凳子往水边挪了半寸。倒影底下，那张凳子正好翻了个身，四只脚替她站着。',9,'她是怎么把脑袋送过来的']
    ],
    [
     ['敲门声到家了','青鱼捎来门外丢了的一声咚。鹤岚连忙把门关上，叫它再来一次。','咚。门开了一道缝。鹤岚问是谁。她们明明都知道，还是规规矩矩地等对方回答。',25,'看她第一次听见自己的门响'],
     ['一声半','斯尼把一声咚剪成两段。一段很短，另一段长得拖了尾巴。','青鱼游出去好远，咚的后半截才追上它。隔壁的露米突然觉着，这个拍子很合适。',30,'去找总慢半拍的露米'],
     ['水底的客人','门上响了一声。水面也响了一声。悠娜一低头，水里那位正倒过来打量她。','两位谁也不肯先进去。青鱼干脆把水位提了提，门里门外，一下子都成了水底。',10,'提奥也在水下等过']
    ]
  ]
  const navy='#17253c',cream='#fff0cb',inc='#201c26',patina=['#336e65','#22404c','#549481'],mid=['#344862','#182e49','#617788']
  const blue=['#264464','#132540','#3b6892'],brick=['#b94b37','#8b3326','#fc7851'],yellow=['#fac12c','#de8c18','#ffe787']
  const seatY=[204,457,710],bayY=[242,493,745]
  function wood(c,x,y,w,h){
    c.save();c.translate(x,y)
    fill(c,`M-2 2L${w+3} 0L${w} ${h}L1 ${h-1}Z`,C.bark,[-3,-3,w+9,h+6],.09,176,3.7,1.17,inc)
    mark(c,5,5,w-8,4,'#dfa562',3.3)
    for(let d of [8,w-10])flat(c,ring(d,h*.58,2.8,3.3,.28),inc)
    c.restore()
  }
  function circle(c,x,y,r=55,bright=false){
    flat(c,ring(x,y,r+9,r+10,1.3),inc)
    flat(c,ring(x,y,r+5,r+6,1.5),bright?'#ffc563':'#b9724d')
    flat(c,ring(x,y,r,r,.86),navy)
  }
  function evening(c){
    fill(c,'M-5 -6H725V963H-5Z',blue,[-6,-7,735,983],-1.12,515,0,2.35)
    const r=rng(173)
    for(let i=0;i<182;i++){
      let x=r()*728,y=r()*891,s=1.2+2.8*r()
      mark(c,x,y,x+s,y-s,i%4?'#fff6db94':'#ffdb91',s)
    }
    fill(c,ring(135,130,75,73,1),['#ffce72','#e29755','#ffe49a'],[56,41,161,166],-.97,305,3.2,1.6,'#fbc773')
    for(let i=0;i<12;i++){
      let x=r()*350,y=70+r()*168
      mark(c,x,y,x+r()*138,y-r()*5,'#5583a295',6+r()*8)
    }
    fill(c,'M-7 290L72 234L154 282L221 246L334 289L450 208L728 251V966H-7Z',mid,[-9,190,743,785],.78,165,2,1.91,navy)
    for(let i=0;i<7;i++){
      let x=22+i*50,y=331+r()*186
      flat(c,`M${x-34} ${y}l32 -21l33 22v240h-65Z`,'#18283d')
      for(let j=0;j<2;j++)mark(c,x+j*15-18,y+4,x+j*15-17,y+18,'#ffc473',7)
    }
    fill(c,'M-2 569Q122 534 390 571L720 475V969H-6Z',C.teal,[-8,460,743,527],-.061,776,2.5,1.56,navy)
  }
  function icon(c,x,y,k,s=1,t=0){
    c.save();c.translate(x,y);c.scale(s,s)
    if(k===0){
      fill(c,'M-35 31L-40 -3Q-62 -46 -11 -46Q61 -48 41 -5L38 36Z',C.wood,[-61,-49,118,97],-.91,312,4,1.57,inc)
      fill(c,'M-25 22L-30 -6Q-45 -35 -5 -36Q48 -36 31 -10L27 25Z',C.chalk,[-48,-39,95,78],.46,415,2.5,1.36,'#8b4a2c')
      for(let [a,b] of [[-16,9],[12,13],[6,-7],[-19,-16],[14,-26]])flat(c,ring(a,b,2.2,2.7,.3),'#b77140')
    }else if(k===1){
      for(let i of [-1,1]){
        c.save();c.translate(i*26,0);c.rotate(-i*.093)
        fill(c,'M-7 -16H7V37H-8Z',C.bark,[-8,-18,20,58],1.57,681,3.6,1.65,inc)
        mark(c,-3,-13,-3,32,'#fcab6b',2.7);c.restore()
      }
      wood(c,-48,-32,96,24)
    }else{
      for(let j of [-1,1]){
        c.save();c.scale(j,1)
        for(let n=0;n<2;n++){
          let a=1+.38*n+.05*sin(t*6)
          c.save();c.scale(a,a)
          const shape='M24 -25Q49 -6 27 24'
          line(c,shape,9,inc);line(c,shape,5.7,cream)
          c.restore()
        }
        c.restore()
      }
      dot(c,0,0,18)
    }
    c.restore()
  }
  function setup(){
    const stage=TideWorld.make(),{white,shears}=BowBird.make(),{draw:ferry}=TideFerry.make()
    const item=[0,1].map(k=>plate(123,120,c=>icon(c,61,60,k)))
    function cargo(c,x,y,k,size,t=0){
      if(k===2)icon(c,x,y,k,size,t)
      else item[k](c,x-61*size,y-60*size,123*size,120*size)
    }
    function bird(c,i,x,y,w,t,v={}){
       const blink=sin(PI*E(2.41,2.67,t%5.42)),dx=-.85,dy=.14
       if(i===0)white(c,x,y,w*1.73,{dx,dy,blink,t,...v})
       if(i===1)shears(c,x,y,w*1.6,{dx,dy,blink,t,...v})
       if(i===2){
          c.save();c.translate(x,y);c.rotate(v.tilt||0);c.scale(w/300,w/300)
          const d='M291 -92C419 -49 450 -153 724 -129V-1C427 -31 369 77 291 32Z'
          fill(c,d,yellow,[284,-167,460,263],-.35,149,0,1.52)
          line(c,'M291 -92C419 -49 450 -153 724 -129 M724 -1C427 -31 369 77 291 32',5,inc)
          c.restore()
          TideNeck.head(c,x,y,w,{dx,dy,blink,t,flip:true,...v})
       }
    }
    const dusk=plate(720,940,evening)
    const chamber=plate(720,940,c=>{
      dusk(c)
      fill(c,'M375 102L558 11L734 87V959H369Z',patina,[364,14,372,958],1.529,172,6,1.65,inc)
      fill(c,'M318 121L551 3L765 73L754 118L556 49L326 159Z',brick,[304,-18,463,213],-.46,174,5,1.57,inc)
      const r=rng(721)
      for(let j=0;j<101;j++){
         let x=386+r()*330,y=104+r()*799
         mark(c,x,y,x+4*r()-2,y+12+45*r(),r()<.5?'#fcdea977':'#1b232733',r()*2+1)
      }
      for(let j=0;j<3;j++){
        const y=bayY[j]
        circle(c,527,y-11,91)
        wood(c,335,y+88,376,29)
        for(let k=0;k<4;k++)mark(c,392+k*7,y-29,392+k*7,y+28,'#fbbb6e',2.5)
      }
    })
    const dock=plate(720,940,c=>{
      dusk(c)
      stage.water(c,273,0)
      c.save();c.translate(-16,-12)
      for(let j=0;j<3;j++){
        const y=seatY[j]+68
        wood(c,90,y,523,40)
        wood(c,94,y+38,118,21)
        wood(c,501,y+38,111,21)
      }
      c.restore()
      for(let x of [16,586]){
        stage.post(c,x,121,112)
        for(let y of seatY)line(c,ring(x+54,y+76,55,16,1.7),3.3,inc)
      }
    })
    const theatre=plate(720,940,c=>{
      dusk(c)
      fill(c,'M205 96L418 -43L731 -29V651H214Z',patina,[181,-44,559,741],1.47,793,6,1.65,inc)
      fill(c,'M163 116L432 -54L485 -34L179 157Z',brick,[152,-69,345,238],-.46,321,4.2,1.48,inc)
      circle(c,518,353,274)
      flat(c,ring(518,353,258,262,1.3),'#11213b')
      wood(c,172,584,575,43)
      wood(c,253,625,83,45)
      wood(c,559,625,86,45)
    })
    function board(c,t,pick=-1){
      dock(c)
      for(let j=0;j<3;j++){
        const y=seatY[j],s=sin(t*2+j*1.1)
        if(j===pick){
           stage.ring(c,323,y+45,393+8*s,.98)
           stage.ring(c,323,y+45,443+6*s,.61)
        }
        c.save();c.translate(290,y+2*s);c.rotate(-.024*s)
        TideDive.fry(c,0,0,322,j,t+12,true,true)
        c.restore()
        cargo(c,j===1?292:475,j===1?y-75+2*s:y+1,j,1.13,t)
        
      }
    }
    function house(c,t,pick,surface){
       chamber(c)
       const level=bayY[0]+surface*(bayY[1]-bayY[0])
       const active=Math.round(surface)
       for(let j=0;j<3;j++){
         const y=bayY[j],h=j===active
         if(h)line(c,ring(527,y-11,99,100,1.4),7.3,'#ffcb71')
         c.save();c.clip(ring(527,y-11,91,92,1.4))
         bird(c,j,449,y+13,j===2?140:161,t+.51*j,{dx:-.86,dy:max(-.81,min(.88,(level-y)/198)),open:h?.32:.07})
         c.restore()
       }
       c.save();c.globalAlpha=.61;stage.water(c,level+18,t);c.restore()
       line(c,`M-12 ${level+18}l214 2l134 -4l231 4l171 -5`,6,'#172536')
       mark(c,15,level+18,416,level+17,'#ffdfa9',4)
       stage.ring(c,205,level+30,309+sin(3*t)*13)
       const x=159+4*sin(t*2)
       TideDive.fry(c,x,level-4,216,pick,t+8,true,true)
       cargo(c,pick===1?x:285,level-(pick===1?61:3),pick,.83,t)
       for(let i=0;i<2;i++){
         let q=(t*.54+i*.5)%1
         c.save();c.globalAlpha=1-q
         line(c,ring(x-74-43*q,level+51+73*q,8+q*7,8+q*7,.6),3.6,'#ffe8bb')
         c.restore()
       }
       for(let i=0;i<3;i++){
         const y=bayY[i]
         mark(c,14,y,41,y,i===active?'#ffd298':'#98c1b3',6)
       }
       c.save();c.translate(50,level+17)
       flat(c,'M-32 -13L-18 -31L-3 -13 M-31 14L-18 31L-4 14',cream,3.6,inc)
       c.restore()
    }
    function drawer(c,a,b,T){
       const t=min(7.85,max(0,T)),u=E(.32,2.12,t)
       theatre(c)
       const blink=sin(PI*E(2.6,2.86,t))+sin(PI*E(5.42,5.64,t))
       let x=345,y=395,tilt=0,lift=0,open=.12,dx=-.84,dy=.46
       const pose=S(t,[[0,357,389],[1.47,334,415],[2.14,309,431],[2.45,309,431],[2.84,355,383],[3.33,343,402],[4.29,343,402],[5.47,317,422],[6.26,337,386]])
       x=pose[0];y=pose[1]
       if(b===0){
          lift=[0,1,2,3].map(k=>E(1.8+k*.15,2.2+k*.15,t)*(1-.7*E(4.3,5.3,t)))
          if(a===1){y+=91*E(4.35,5.39,t);dy=.83}
          if(a===2){x+=175*E(2.18,2.75,t)-156*E(4.32,4.95,t);dx=-.89}
       }
       if(b===1){
          open=.1+.88*E(1.11,1.94,t)*(1-E(2.09,2.265,t))+.36*E(2.46,2.84,t)
          if(a===1){y+=81*E(3.19,3.97,t);dy=.91}
          if(a===0){dy-=1.32*E(2.41,3,t);dy+=1.52*E(5.18,5.79,t)}
       }
       if(b===2){
         y+=164*E(2.64,4.24,t)-37*E(5.41,6.37,t);tilt=-.35*E(2.78,4.34,t)+.13*E(5.73,6.3,t)
         if(a===1){y+=(554-y)*E(3.68,4.87,t);x+=(381-x)*E(3.36,4.88,t)}
         dy=.85;open=.12+.44*sin(PI*E(2.06,2.91,t))
       }
       const waterline=675-14*sin(t*.727)-(a===2&&b===2?347*E(5.23,7.39,t):0)
       const boatX=-142+292*u-18*E(2.62,3.33,t)-314*E(4.76,6.82,t)
       const Y=656-72*sin(PI*u)+sin(t*3)*5
       const dropX=boatX+(a===1?0:131),dropY=Y-(a===1?83:17)
       const P=E(1.25,2.12,t)
       const [cx,cy]=[dropX+(309-dropX)*P,dropY+(430-dropY)*P-77*sin(P*PI)]
       const arrive=E(2.12,2.82,t),late=E(3.36,4.83,t)
       const who=g=>bird(g,b,x,y,b===2?327:438,T,{dx,dy,blink,lift,open,tilt})
       if(b!==2){
         c.save();c.clip(ring(518,353,263,262,.9))
         who(c);c.restore()
         if(b===0&&a===2){
           const r=E(2.21,2.94,t)*(1-E(4.11,4.98,t))
           c.save();c.clip(ring(518,353,265,264,1))
           wood(c,787-534*r,54,541,604)
           if(r>.4)flat(c,ring(848-534*r,391,21,22,.7),'#ffca63',4,inc)
           c.restore()
         }
         wood(c,172,584,575,43)
       }else who(c)
       stage.water(c,674,T)
       if(b===2){
          c.save();c.translate(0,1348);c.scale(1,-1);c.globalAlpha=.49
          who(c);c.restore()
          stage.ring(c,412,714,370+sin(t*2)*38)
       }
       if(t<6.52&&!(a===0&&b===2&&t>=5.41)){
          stage.ring(c,boatX,Y+36,230+sin(3*t)*18)
          TideDive.fry(c,boatX,Y,231,a,t+10,true,true)
       }
       if(t<2.12)cargo(c,cx,cy,a,1,T)
       if(t>=2.12){
          if(b===0&&a===0){
             c.save();c.translate(x,y);c.rotate(.16*sin(t*6)*(1-late))
             if(t>3.2){c.beginPath();c.moveTo(-64,-58);c.lineTo(68,-58);c.lineTo(68,60);c.lineTo(-64,60);c.closePath();c.arc(-30,-32,24,0,PI*2,true);c.clip('evenodd')}
             cargo(c,-12,0,0,1.17,T);dot(c,9,0,13);c.restore()
          }else if(b===0&&a===1){
             cargo(c,309+105*arrive,430+111*arrive,1,1.41)
             c.save();c.translate(820-184*late,531-28*abs(sin(late*PI*3)));c.rotate(-.23*late)
             flat(c,'M-53 -34H51V34H-53Z',cream,4,inc)
             line(c,'M-53 -34L0 9L50 -34',3,inc)
             dot(c,-1,9,11);c.restore()
          }else if(b===0&&a===2){
             knocks(c,293,435,t,[2.14,3.51,4.05,5.52])
          }else if(b===1&&a===0){
             const h=E(2.23,3.58,t)*(1-E(4.56,5.75,t))
             if(h>.03){
                flat(c,ring(308-52*h,418-205*h,50*h,51*h,.7),'#ffb838',4,'#ff783f')
                rays(c,308-52*h,418-205*h,67*h,t)
             }
             half(c,297,412,0,h*75)
          }else if(b===1&&a===1){
             const r=E(2.14,2.94,t),j=E(3.65,4.82,t)
             c.save();c.translate(307+(1-j)*r*53,425+r*121);c.rotate(-.31*r*(1-j));cargo(c,0,0,1,1.11);c.restore()
             wood(c,301-45*r+30*j,449+119*r,27,14)
          }else if(b===1&&a===2){
             const f=E(2.2,3.28,t),q=E(3.51,6.5,t)
             const X=303-357*f,Y=424+209*f
             cargo(c,X,Y,2,.72,t)
             cargo(c,325-380*q,429+242*q,2,1.02,t)
             if(t>2.42)for(let j=0;j<3;j++)mark(c,375-364*q+j*22,428+235*q+j*9,396-330*q+j*22,423+236*q+j*9,cream,4)
          }else if(b===2&&a===0){
             const ax=x-23,ay=y+18-3*late
             const bitten=E(6.06,6.19,t),second=E(6.67,6.83,t)
             if(bitten<1)cargo(c,ax,ay,0,(1-.34*late)*(1-bitten),t)
             c.save();c.globalAlpha=.65;c.translate(ax,1348-ay);c.scale(1,-1);if(second<1)cargo(c,0,0,0,(1-.34*late)*(1-second),t);c.restore()
             const [xx,yy]=S(t,[[5.41,61,660],[6.11,223,528],[6.36,186,679],[6.78,235,822],[7.68,856,753]]);if(t>=5.41)TideDive.fry(c,xx,yy,229,0,t,true,true)
          }else if(b===2&&a===1){
             let j=E(2.14,3.33,t)
             cargo(c,312+95*j,429+169*j,1,1.52,T)
             c.save();c.translate(312+95*j,1348-(429+169*j));c.scale(1,-1);c.globalAlpha=.62*j;cargo(c,0,0,1,1.52,T);c.restore()
          }else{
             knocks(c,316,439,t,[2.12,3.23])
             knocks(c,335,787,t,[2.63,3.72,4.45])
             if(waterline<661){c.save();c.globalAlpha=.51;stage.water(c,waterline,t);c.restore();stage.ring(c,476,waterline+4,530,.92)}
          }
       }
    }
    function knocks(c,x,y,t,beats){
       beats.forEach(b=>{
         let w=(t-b)/.68
         if(w>=0&&w<=1){c.save();c.globalAlpha=1-w*w;cargo(c,x,y,2,.53+1.28*w,t);c.restore()}
       })
    }
    function rays(c,x,y,w,t){
       c.save();c.translate(x,y);c.rotate(t*.49)
       for(let j=0;j<12;j++){
         c.rotate(PI/6);mark(c,w,0,w*1.35,0,'#ffe39a',4.37)
       }
       c.restore()
    }
    function half(c,x,y,k,h){
       for(let j of [-1,1]){
         c.save();c.translate(x,y+j*h)
         c.beginPath();c.rect(-90,j<0?-90:0,180,90);c.clip();cargo(c,0,0,k,1.26);c.restore()
       }
    }
    return {board,house,drawer,cargo}
  }
  return {setup,stories,riders,objects,rooms,birds,seatY,bayY}
})()

;
/* 升降机没有按钮。在水上，让鱼看到你的手。 */
const TideRoom=(()=>{
 const {riders,objects,birds,rooms,stories,seatY,bayY}=TideCove
 const code=(a,b)=>'鱼客 '+['一','二','三'][a]+'　/　'+rooms[b]
 const solo=()=>document.body.classList.contains('tcSolo')
 let clean=()=>{}
 function html(){
    return `<section class="tcRoom"><div class="tcShell">
    <div class="tcTop"><b>GRUMO　 /　半拍码头</b>
      <div class="tcStrip">${solo()?'<button data-tc="show">▷ 看前篇 · 78 秒</button>':'<a href="#watch/tide">▷ 看前篇 · 78 秒</a>'}<button data-tc="sound" aria-pressed="false">○ 声音关</button></div>
    </div>
    <div class="tcMain">
      <canvas width="1080" height="1410" class="tcArt" role="img" tabindex="0" aria-label="码头的三位鱼客。也可以使用下方按钮选一位。"></canvas>
      <div class="tcWriting"><div class="tcPanel" aria-live="polite"></div><div class="tcSlip" tabindex="-1" hidden></div></div>
    </div>
    <div role="navigation" class="tcBottom" aria-label="半拍码头散场">${solo()?'<button data-tc="show">放映《末班船只送到这儿》</button><button data-tc="restart">去码头挑鱼客</button>':'<a href="#dock">敲一敲木台阶</a><a href="#play">逛互动剧场</a><a download="格鲁莫 · 夜航.html" href="../../18/格鲁莫世界/夜航.html">带走整场夜航</a><a href="../../18/格鲁莫世界/夜场节目单.html" target="_blank" rel="noopener">纸上节目单</a>'}</div>
    </div></section>`
 }
 function mount(part,floor){
    clean()
    const root=document.querySelector('.tcRoom'),q=s=>root.querySelector(s)
    const board=q('canvas'),panel=q('.tcPanel'),slip=q('.tcSlip'),c=board.getContext('2d',{alpha:false}),kit=TideCove.setup()
    c.lineCap=c.lineJoin='round';c.scale(1.5,1.5)
    const AC=window.AudioContext||window.webkitAudioContext
    let current=-1,b=1,level=1,clock=0,scene='',hr=performance.now(),frame=0,drag=null,ac,enabled=false,head=-1,hover=-1,mutedForFilm=false,alive=true
    let list=[],index=0,lastSlot=-1,reduced=window.matchMedia('(prefers-reduced-motion:reduce)').matches
    let got=[]
    try{got=JSON.parse(localStorage.getItem('tide-9')||'[]').filter(x=>Number.isInteger(x)&&x>=0&&x<9)}catch{}
    function note(kind,hz,d=.27,g=.22){
      if(!enabled||!ac||document.hidden||mutedForFilm)return
      const arr=TideEar.one(kind,hz,d),buf=ac.createBuffer(1,arr.length,48000)
      buf.getChannelData(0).set(arr)
      const v=ac.createGain(),n=ac.createBufferSource()
      n.buffer=buf;v.gain.value=g;n.connect(v);v.connect(ac.destination);n.start()
    }
    function bells(){
       const el=q('[data-tc=sound]')
       if(!AC){el.disabled=true;el.textContent='设备静音';return}
       if(!ac)ac=new AC()
       ac.resume().catch(()=>{})
       enabled=!enabled;el.textContent=enabled?'◉ 声音开':'○ 声音关';el.setAttribute('aria-pressed',String(enabled))
       if(enabled)note('pop',736,.24,.23)
    }
    function dropdown(kind,head,text){
       return `<div class="tcStep">${kind}</div><h1>${head}</h1><p>${text}</p>`
    }
    const ctrl=(id,label,cls='tcQuiet')=>`<button type="button" data-tc="${id}" class="${cls}">${label}</button>`
    function change(next){
       scene=next;clock=0;head=-1;board.dataset.scene=next;drag=null
       slip.hidden=true;slip.innerHTML=''
    }
    function start(){
       change('wait');current=-1;hover=-1
       panel.innerHTML=dropdown('散场以后　 /　夜航','把水位借给我','船收工了。三条小鱼还有东西要送，岸上却找不到楼梯。今晚陪哪一条去？')+
          '<div class="tcOptions">'+riders.map((r,i)=>`<button class="tcOp" data-tc="seat${i}"><i>0${i+1}</i><b>${r}</b><em>${objects[i]}</em><span>→</span></button>`).join('')+'</div>'+
          `<small class="tcFootnote">点画里的鱼，或选座位。${got.length?'已经敲开 '+new Set(got).size+' 扇窗。':''}</small>`
       board.setAttribute('aria-label','上面是粉鱼，中间是金鱼，下面是青鱼。用数字键一至三选鱼。')
       paint()
    }
    function lift(i,where=1){
       change('lift');current=i;b=where;level=b
       note('pop',[783,638,492][i])
       panel.innerHTML=dropdown(riders[i]+'　 /　'+objects[i],'让河水停在哪儿？','上下拖动画面，水会托着'+riders[i]+'走。也可以直接选一扇窗。')+
          '<div class="tcOptions">'+birds.map((r,j)=>`<button class="tcOp" data-tc="floor${j}"><i>${['高','中','低'][j]}</i><b>${r}</b><em>${rooms[j]}</em><span></span></button>`).join('')+'</div>'+
          '<div class="tcActions">'+ctrl('open','敲窗','tcPrimary')+ctrl('restart','换一条鱼')+'</div>'
       select(b);paint()
    }
    function select(j){
       b=j
       panel.querySelectorAll('.tcOp').forEach((x,l)=>{x.setAttribute('aria-pressed',String(l===b));x.lastElementChild.textContent=l===b?'●':'○'})
       q('[data-tc=open]').textContent='敲开'+birds[b]+'的窗'
       board.setAttribute('aria-label',riders[current]+'停在'+rooms[b]+'。方向键改变水位，回车敲窗。')
    }
    function move(i){
       const where=Math.max(0,Math.min(2,i))
       if(where!==b){note('slip',763,.31,.25);note('pop',815-128*where)}
       select(where)
    }
    function ping(x){
       if(x<0||x>2)return
       if(x!==b)move(x)
    }
    function arrive(){
       change('end')
       const [title,p1,p2,p,next]=stories[current][b]
       const num=current*3+b
       board.setAttribute('aria-label',title+'，'+p1+p2)
       panel.innerHTML=dropdown(code(current,b)+'　 /　'+birds[b],title,riders[current]+'捎来'+objects[current]+'。')+
         '<div class="tcProgress" aria-hidden="true"><i></i></div>'+
         '<div class="tcCopy tcParagraph"></div><div class="tcCopy tcEnding"></div>'+
         '<div class="tcActions">'+ctrl('next','接着读','tcPrimary')+ctrl('replay','再演一次')+ctrl('restart','换条航线')+'</div>'+
         '<div class="tcActions">'+ctrl('save','存一张夜航画片')+ctrl('refloor','换一扇窗')+'</div>'
       q('[data-tc=next]').textContent='接着读《'+cast.find(v=>v.id===p).title+'》'
       q('[data-tc=next]').title=next
       list=[[.48,'slip',1129,.43,.18],[1.45,'pop',781,.18,.17],[2.12,'pier',355,.214,.19]]
       if(b===1)list.push([2.24,'page',511,.13,.39],[2.26,'bone',714,.12,.2])
       if(b===0&&current===0)list.push([3.21,'page',401,.15,.38])
       if(b===0&&current===1)list.push([2.83,'pier',387,.3,.23],[4.31,'page',404,.57,.26])
       if(b===1&&current===0)list.push([2.53,'trill',1365,.22,.16],[2.78,'trill',1495,.23,.13],[5.61,'bone',746,.21,.18])
       if(b===1&&current===1)list.push([2.96,'pier',423],[4.82,'pier',413])
       if(b===2&&current===0)list.push([5.26,'slip',824,.59],[6.15,'pop',1089],[6.74,'splash',672,.41])
       if(b===2&&current===1)list.push([3.36,'pier',332],[4.68,'bone',565])
       if(current===2)for(let s of [[3.51,4.05,5.52],[2.29,4.49],[2.63,3.23,3.72,4.45]][b])list.push([s,b===2?'echo':'pier',b===2?291:455,.29,.23])
       if(b===2&&current===2)list.push([5.47,'slip',693,1.81,.24])
       list.sort((a,b)=>a[0]-b[0]);index=0;lastSlot=-1
       if(reduced)clock=7.85
       paint()
    }
    function reveal(){
       const parts=stories[current][b]
       const slot=clock<1.12?0:clock<4.46?1:2
       if(slot!==lastSlot){
          q('.tcParagraph').textContent=slot>0?parts[1]:''
          q('.tcEnding').textContent=slot>1?parts[2]:''
          if(slot===2&&!got.includes(current*3+b)){
             got.push(current*3+b)
             try{localStorage.setItem('tide-9',JSON.stringify(got))}catch{}
          }
          lastSlot=slot
       }
       q('.tcProgress i').style.width=Math.min(100,clock*100/7.85)+'%'
       while(index<list.length&&list[index][0]<=clock){
         const cue=list[index++]
         if(clock-cue[0]<.18)note(...cue.slice(1))
       }
    }
    function paint(){
      const tm=reduced?0:Math.round(clock*24)/24
      c.save();c.fillStyle='#1a3145';c.fillRect(0,0,720,940)
      if(scene==='wait')kit.board(c,tm,hover)
      else if(scene==='lift')kit.house(c,tm,current,level)
      else if(scene==='end'){kit.drawer(c,current,b,Math.round(clock*24)/24);reveal()}
      c.restore()
    }
    function loop(now){
       if(!alive)return
       let dt=Math.max(0,Math.min(.095,(now-hr)/1000));hr=now
       if(!document.hidden&&!mutedForFilm){
          clock+=dt
          if(scene==='lift'&&drag===null){
             const prev=level
             level=reduced?b:b+(level-b)*Math.exp(-11*dt)
             if(Math.abs(level-b)<.001)level=b
             if(level!==prev)head=-1
          }
          let n=Math.floor(clock*24)
          if(head!==n&&(!reduced||head<0)&&(scene!=='end'||clock<8.08||head<0)){head=n;paint()}
       }
       frame=requestAnimationFrame(loop)
    }
    function next(){
       const [,,,id,why]=stories[current][b]
       if(!solo()){location.hash='read/'+id;return}
       const s=cast.find(r=>r.id===id)
       slip.innerHTML=`<small>${why}</small><h2>${s.title}</h2><p>${s.story}</p>${ctrl('continue','纸片接着往下走　→')}`
       slip.dataset.for=id;slip.hidden=false;slip.focus({preventScroll:true});slip.scrollIntoView({block:'nearest'})
    }
    function follow(){
       const s=cast.find(r=>r.id===+slip.dataset.for),n=cast.find(r=>r.id===s.peer)
       slip.innerHTML=`<small>纸片到了　 /　${n.name}</small><h2>${n.title}</h2><p>${n.story}</p>${ctrl('continue','接着读　→')}`
       slip.dataset.for=n.id;slip.scrollIntoView({block:'nearest'})
    }
    function picture(){
       const cv=document.createElement('canvas');cv.width=1080;cv.height=1752
       const g=cv.getContext('2d'),[title,s1,s2]=stories[current][b]
       g.fillStyle='#fff1d0';g.fillRect(0,0,1080,1752)
       g.save();g.translate(54,54);g.scale(1.35,1.35);g.lineCap=g.lineJoin='round';g.beginPath();g.rect(0,0,720,940);g.clip()
       kit.drawer(g,current,b,[3.96,4.61,4.28,5.29,4.97,4.99,5.71,3.67,4.62][current*3+b])
       g.restore()
       g.fillStyle='#ab3020';g.font='bold 25px "Microsoft YaHei", sans-serif'
       g.fillText('GRUMO   /   半拍码头     '+riders[current]+'  ×  '+birds[b],55,1376)
       g.textAlign='right';g.fillText('0'+(current*3+b+1)+'     /     09',1018,1376);g.textAlign='left'
       g.fillStyle='#172a43';g.font='bold 57px "Songti SC","SimSun",serif';g.fillText(title,51,1459)
       g.font='31px "Microsoft YaHei",sans-serif'
       let y=1527,str=''
       for(const ch of s1+s2){
         if(g.measureText(str+ch).width>949&&!'。？！，、」”'.includes(ch)){
            g.fillText(str,54,y);y+=49;str=''
         }
         str+=ch
       }
       g.fillText(str,54,y)
       const a=document.createElement('a');a.href=cv.toDataURL('image/png');a.download='半拍码头-'+title+'.png';a.click()
       q('[data-tc=save]').textContent='再存一张夜航画片'
    }
    function launch(){
       if(mutedForFilm)return
       mutedForFilm=true
       TideProjector.open(()=>{mutedForFilm=false;hr=performance.now()})
    }
    root.onclick=e=>{
       const el=e.target.closest('[data-tc]');if(!el)return
       const k=el.dataset.tc
       if(k==='sound')bells()
       if(k==='show')launch()
       if(k==='restart')start()
       if(k.startsWith('seat'))lift(+k.slice(-1))
       if(k.startsWith('floor'))move(+k.slice(-1))
       if(k==='refloor')lift(current,b)
       if(k==='open'||k==='replay'){
          arrive()
          if(k==='replay'&&reduced){clock=0;head=-1;reduced=false}
       }
       if(k==='next')next()
       if(k==='continue')follow()
       if(k==='save')picture()
       if(['restart','open','replay','refloor'].includes(k)||k.startsWith('seat')){
          const top=board.getBoundingClientRect().top
          if(top<0)board.scrollIntoView({block:'start'})
       }
    }
    const point=e=>(e.clientY-board.getBoundingClientRect().top)*940/board.clientHeight
    const sea=e=>Math.max(0,Math.min(2,(point(e)-258)/251))
    const choose=e=>Math.max(0,Math.min(2,Math.round((point(e)-204)/253)))
    board.onpointerdown=e=>{
       if(scene==='wait'){drag={id:e.pointerId,y:e.clientY};return}
       if(scene!=='lift')return
       e.preventDefault();board.setPointerCapture(e.pointerId);drag={id:e.pointerId};level=sea(e);ping(Math.round(level));paint()
    }
    board.onpointermove=e=>{
       if(scene==='wait'){hover=choose(e);head=-1}
       if(scene==='lift'&&e.pointerId===drag?.id){level=sea(e);ping(Math.round(level));paint()}
    }
    board.onpointerup=e=>{
       if(!drag||drag.id!==e.pointerId)return
       if(scene==='wait'&&Math.abs(drag.y-e.clientY)<12)lift(choose(e))
       else if(scene==='lift')move(Math.round(level))
       drag=null
    }
    board.onpointercancel=()=>{drag=null}
    board.onpointerleave=()=>{hover=-1;head=-1}
    board.onkeydown=e=>{
       if(scene==='wait'&&'123'.includes(e.key))lift(+e.key-1)
       else if(scene==='lift'){
         if(['ArrowUp','ArrowDown','Enter'].includes(e.key))e.preventDefault()
         if(e.key==='ArrowUp')move(b-1)
         if(e.key==='ArrowDown')move(b+1)
         if(e.key==='Enter')arrive()
       }
    }
    clean=()=>{
       if(!alive)return
       alive=false;cancelAnimationFrame(frame);ac?.close().catch(()=>{})
       if(mutedForFilm)TideProjector.close()
       root.onclick=null
    }
    if(/^[012]$/.test(part)&&/^[012]$/.test(floor)){current=+part;b=+floor;arrive()}else start()
    hr=performance.now();frame=requestAnimationFrame(loop)
 }
 return {mount,html,unmount:()=>clean()}
})()

;
/* 两只鸟的比例来自群像。坐标从两脚之间量起，抬纸时喙尖就是纸边。 */
const HushInk=(()=>{
 const {plate,line,flat,fill}=LostArt
 const {mark,rng,ring}=LensBlink.brush
 const {eye,ease:E}=BowBird
 const {sin,cos,PI,min,max,hypot}=Math
 const ink='#1d1b23',sapphire=['#163d82','#0c2860','#2554a0'],grain=['#1b468e','#142654','#376aa9']
 const saffron=['#ffbf0f','#f39b05','#ffe162'],beak=['#f5af1b','#dc7409','#ffde5c']
 const red=['#f15031','#c1331e','#ff7646']
 const closedA=265,closedB=143
 const rotate=(x,y,a)=>[x*cos(a)-y*sin(a),x*sin(a)+y*cos(a)]
 const anatomy={blue:[closedA,75,165,190,52],yellow:[closedB,44,73,83,32]}
 function spot(name,x,y,h,pose={}){
   const [H,hip,x1,dy]=anatomy[name]
   const {turn=1,tilt=0,sink=0}=pose
   const [a,b]=rotate(x1,-dy,tilt)
   return [x+a*h/H*turn,y+(b-hip+sink)*h/H]
 }
 // Fix either end of a paper at a world-space grip, deriving the shoulder and both toes.
 function grip(name,x,y,h,gx,gy,sink=0){
    const [H,hip,dx,dy]=anatomy[name],turn=gx<x?-1:1
    const angle=Math.atan2(dy,dx)+Math.asin(max(-.993,min(.993,((gy-y)*H/h+hip-sink)/hypot(dx,dy))))
    return {x:gx-(dx*cos(angle)+dy*sin(angle))*h/H*turn,tilt:angle,turn,sink}
 }
 function bluePlumage(c){
   c.translate(96,279)
   const d='M-87 -48 Q-57 -88 -42 -131 Q-14 -197 28 -238 Q56 -269 80 -261 Q99 -252 92 -228 C66 -195 66 -137 33 -92 Q23 -77 -1 -68 L7 -82 L-23 -61 L-16 -73 L-44 -57 L-29 -72 L-67 -41 L-57 -56 L-80 -38 L-69 -57 Z'
   const edge=fill(c,d,sapphire,[-90,-269,191,243],-1.08,417,2.2,1.69,ink)
   const r=rng(127)
   c.save();c.clip(edge)
   for(let i=0;i<369;i++){
     const x=r()*199-92,y=r()*223-263,w=2+r()*23
     mark(c,x,y,x+w*(.36+.54*r()),y-w*(.83+.8*r()),['#d2e0c58b','#0a1a44cf','#f8dcac88','#3b71bfc7'][i%4],.56+r()*1.69)
   }
   for(let i=0;i<62;i++){
     const u=i*.41,x=39+sin(u)*44,y=-64-i*3
     mark(c,x,y,x+6,y-11-i*.25,'#224eaa99',2.1)
   }
   c.restore()
   line(c,'M-85 -48 C-58 -78 -32 -153 -7 -195 Q33 -251 62 -258',1.94,ink)
   line(c,'M-33 -76 Q34 -108 51 -168',2.1,'#061d42')
   for(let i=0;i<49;i++){
      const x=-68+152*r(),y=-i*3-59+12*r()
      if(x<-70+.59*(-y-56)||x>10+.54*(-y-56))continue
      mark(c,x,y,x+11,y-18,'#e5deba82',1.4)
   }
 }
 function flap(c){
   c.translate(101,224)
   const d='M27 -199 C-4 -199 -25 -139 -75 -83 Q-40 -87 -11 -115 C21 -145 34 -177 27 -199Z'
   const p=fill(c,d,['#16367c','#0d2760','#234898'],[-89,-211,131,157],-.99,603,0,1.59)
   line(c,'M25 -193Q13 -131 -72 -84 Q-45 -116 -19 -159',2.62,'#0e1d3b')
   const r=rng(448)
   c.save();c.clip(p)
   for(let i=0;i<130;i++){
     const x=r()*117-76,y=-87-r()*114
     mark(c,x,y,x+7+r()*10,y-r()*21,['#274a95','#e6e4d58c','#031839ab'][i%3],.68+r()*1.7)
   }
   c.restore()
 }
 function yellowPlumage(c){
   c.translate(85,151)
   const d='M-75 -25L-44 -49Q-22 -75 -5 -117Q10 -146 30 -142Q50 -140 46 -122Q35 -93 31 -33L21 -38L16 -30L10 -39L4 -31L-3 -38L-11 -29L-18 -37L-26 -29L-26 -41L-45 -29L-39 -41L-62 -27L-50 -42Z'
   const p=fill(c,d,saffron,[-79,-151,133,136],-1.13,308,0,1.38)
   const r=rng(2516)
   for(let i=0;i<118;i++){
      let x=-74+112*r()
      const y=-29-r()*8
      mark(c,x,y,Math.min(30,x+19-.14*x),y-14-r()*8,r()>.31?'#ffbd09':'#ffd43f',1.9+r()*1.3)
   }
   c.save();c.clip(p)
   for(let j=0;j<134;j++){
      const y=-143+r()*112,x=-73+r()*115
      mark(c,x,y,x-12*r(),y+25*r(),r()>.39?'#fff4c899':'#ec82155c',.58+r()*1.17)
   }
   c.restore()
 }
 function waxStone(c){
    c.translate(67,66)
    const p=fill(c,ring(0,0,58,56,1.65),grain,[-64,-63,131,131],-.68,275,4.37,1.56,'#171b34')
    c.save();c.clip(p)
    const r=rng(671)
    for(let i=0;i<138;i++){
       const x=-58+r()*115,y=-54+r()*106,w=2+r()*14
       mark(c,x,y,x+w*.58,y-w,i%3?'#111a4288':'#e0debe86',.78+r()*1.81)
    }
    mark(c,-35,-19,-19,-36,'#f3d995',5.69);mark(c,-41,-11,-37,-16,'#ffe6ae',3.32)
    c.restore()
 }
 function make(){
   const plum=plate(211,274,bluePlumage,2.6),gold=plate(146,157,yellowPlumage,3)
   const wing=plate(151,165,flap,2.4),stone=plate(134,134,waxStone,3.35)
   const upper=plate(112,63,c=>{
     c.translate(-69,281)
     const p='M79 -256Q116 -264 165 -265 L87 -240Z'
     fill(c,p,beak,[72,-273,105,49],-.17,244,2.7,1.39,ink)
     mark(c,94,-255,128,-261,'#fff3b9',1.54)
   },3.1)
   const lower=plate(112,66,c=>{
     c.translate(-69,280)
     fill(c,'M85 -239L165 -265Q122 -246 87 -226Z',beak,[82,-272,96,57],-.34,897,2.6,1.47,ink)
   },3.1)
   function legs(c,pose,big){
      const {leg=0,raise=0,sink=0,toe=0,back=0}=pose
      const {left=[0,0,0],right=[0,0,0]}=pose
      for(const d of [-1,1]){
         const [sx,up,roll]=d<0?left:right
         const hip=big?75:44,w=big?5.5:3.93,ax=(big?17:12)*d-(big?1:4)
         const x=ax+(big?d*3:0)+sx+(leg*d),yy=-up-raise*(d>0?1:0)-toe
         const [A,B]=rotate(ax,-(big?14:11),pose.tilt||0)
         const bx=(A+x)*.5-3-.26*up
         const by=(-hip+sink+yy)*.51
         const shape=`M${A+back} ${-hip+sink+B}L${bx} ${by}L${x} ${yy}`
         line(c,shape,w,ink)
         c.save();c.translate(x,yy);c.rotate(roll)
         line(c,big?'M-12 2L-1 -2L19 3M-1 -2L10 7':'M-3 0H14M0 0L8 4',w*.94,ink)
         c.restore()
      }
   }
   function body(c,x,y,height,pose,big){
     const {t=0,dx=1,dy=0,blink=0,turn=1,tilt=0,open=0,sink=0,fan=0}=pose
     const H=big?265:143,hip=big?75:44,r=height/H
     const u=rng((big?516:114)+Math.floor(t*7)%6)
     c.save();c.translate(x,y);c.scale(r*turn,r)
     legs(c,pose,big)
     c.translate(0,-hip+sink);c.rotate(tilt);c.translate(0,hip)
     const [gx,gy]=rotate(turn*dx,dy,-tilt)
     if(big){
        c.save();c.translate(86,-239);c.rotate(.68*open);lower(c,-17,-41);c.restore()
        upper(c,69,-281)
        plum(c,-96,-279)
        c.save();c.translate(22,-189);c.rotate(fan*.85);wing(c,-123,-35);c.restore()
        for(let j=0;j<142;j++){
          const h=u()*143+82,a=-22+.694*(h-100)+(u()-.6)*(h<188?47:33)
          if(a>77)continue
          mark(c,a,-h,a+3+u()*7,-h-6-u()*9,j%4?'#f7dba382':'#071541ba',.77+u()*1.11)
        }
        eye(c,68,-241,12.1,gx,gy,blink,1.024)
     }else{
        flat(c,'M32 -128L73 -127L40 -118Z','#fdaf1b',2.4,ink)
        c.save();c.translate(40,-119);c.rotate(open*.66);flat(c,'M-7 6L33 -8L2 -1Z','#fdaf1b',2.3,ink);c.restore()
        gold(c,-85,-151)
        for(let j=0;j<56;j++){
          const h=u()*65+43,a=u()*33+18-(105-h)*.62
          mark(c,a,-h,a-4*u(),-h+6*u(),j%3?'#fff3cdb3':'#d876158f',.68+u()*.96)
        }
        eye(c,27,-125,10.35,gx,gy,blink,1.04)
     }
     c.restore()
     return spot(big?'blue':'yellow',x,y,height,pose)
   }
   function seed(c,x,y,r,crack=0,t=0,tilt=0,gap=0){
     c.save();c.translate(x,y);c.rotate(tilt);c.scale(r/58,r/58)
     stone(c,-67,-66)
     if(r>12){
        const u=rng(473+Math.floor(t*9)%7)
        for(let i=0;i<32;i++){
            const a=(u()-.5)*68,b=(u()-.5)*57
            mark(c,a,b,a+u()*9,b-u()*12,i%3?'#0915399d':'#d0e6df8a',1+rng(i)())
        }
     }
     if(crack>0){
        const p=[[-52,-24],[-38,-22],[-29,-15],[-20,-19],[-5,-2],[13,1],[24,-4],[42,10],[54,8]]
        const v=crack*(p.length-1)
        const list=p.slice(0,Math.floor(v)+1)
        if(v<p.length-1){
          const [x,y]=list.at(-1),[a,b]=p[list.length]
          list.push([x+(a-x)*(v%1),y+(b-y)*(v%1)])
        }
        const d='M'+list.map(j=>j.join(' ')).join('L')
        line(c,d,5.37,'#0e1222')
        line(c,d,2.14,'#ffedbd')
        if(crack>.55){line(c,'M-5 -2L-4 11L-13 20',3,'#161528');line(c,'M-5 -2L-4 11L-13 20',1.3,'#f5cf92')}
        if(gap>.001){
           const f=list.map(([x,y])=>[x,y+gap*10*sin(PI*(x+52)/106)])
           flat(c,d+'L'+f.reverse().map(j=>j.join(' ')).join('L')+'Z','#211727',2,ink)
        }
     }
     c.restore()
   }
   return {blue:(c,x,y,h,p={})=>body(c,x,y,h,p,true),yellow:(c,x,y,h,p={})=>body(c,x,y,h,p,false),seed}
 }
 return {make,spot,grip,rotate,ink,red,sapphire}
})()

;
/* 没睡的山。蓝粒落在哪儿、落得有多重，取决于本次实际的飞行。
   位置和发声时刻在同一条 120 Hz 的时间线上，可反复重演。 */
const HushPlayScore=(()=>{
 const {abs,max,min,round,hypot}=Math
 const clamp=(x,a,b)=>max(a,min(b,x))
 const rate=120,dt=1/rate,radius=25,bed=681,start=[316,110],span=132
 const rails=[[-10,264,347,340],[393,490,735,415]]
 const rests=['苔藓','屋顶','河面']
 const residents=[[7,'伊芙','省下的一口气'],[26,'奈特','多出来的一只眼'],[12,'汐亚','水开了']]
 // Index = 2 * landing + whether the shell opened.
 const leaves=[
  ['把晚安说长一点','伊芙把左耳留给「晚」，右耳留给「安」。蓝粒轻轻落在中间，没响。','她把两只耳朵分得远了一点。送信的露米，又陪她站了一会儿。'],
  ['少了一个署名','左耳收下鸟鸣的开头，右耳收下结尾。伊芙把两边凑近，听见中间夹着一个极小的嗝。','她把信寄回山上。打嗝的那一位，也得签个名。'],
  ['星星也有床了','蓝粒安安静静地躺在纸窝里。旁边还空着一点。','奈特试着合上了最后一只眼睛。星星落在空位上。他们一起睡到了天亮。'],
  ['留一只值班','屋瓦啾了一声。奈特留一只眼睛守着星星，其余六只都往檐下找鸟。','又一声。最后一只也忍不住去看了。头顶上忽然重了一点。'],
  ['慢一点的船','汐亚把没摔响的蓝粒，装进一只大泡泡。岸边的小船都在等她开口。','她闭上嘴，游过第一个弯。再回头，那几只船还在慢慢地跟着。'],
  ['捎回山上','一声鸟鸣钻进鳞片。汐亚翻了个身，河面冒出一长串啾啾叫的泡泡。','还剩一个。她贴着水面，把它轻轻吹回了山上。']
 ]
 const duration=5.65
 function init(){
   return {x:start[0],y:start[1],vx:0,vy:0,t:0,a:0,crack:0,held:true,drift:0,rail:-1,arrive:0,place:-1,split:false}
 }
 function roll(){
   const s=init(),frames=[{...s}],notes=[],contacts=[]
   let weight=0,nextPaper=0,motion=0,index=-1,ready=false
   function note(t,k,p,d,v,pan=0){
     notes.push({t,k,p,d,v,pan:clamp(pan,-.84,.84),key:2047+round(t*96)})
   }
   function touch(i,x,y,power){
     const pan=x/360-1,t=s.t
     contacts.push({t,x,y,i,power})
     if(i===0){
       note(t,'dip',186,.24,.135*power,pan)
       note(t+.014,'page',491,.21,.18*power,pan)
     }else{
       note(t,'pier',291+55*pan,.39,.16*power,pan)
       note(t+.081,'echo',268,.41,.043*power,-pan)
     }
   }
   function ending(j){
     const pan=s.x/360-1,t=s.t,v=t+.76
     let loud=.28+min(1,weight/500)*.72
     if(s.place===0)touch(0,s.x,bed,loud)
     if(s.place===1)touch(1,s.x,bed,loud)
     if(s.place===2){
       contacts.push({t,x:s.x,y:bed,i:2,power:loud})
       note(t,'splash',681,.48,.25*loud,pan)
       note(t+.03,'pop',349,.21,.14*loud,pan)
     }
     if(s.split){
       note(t+.035,'bone',1050,.15,.096,pan)
       note(t+.085,'trill',1233,.26,.115,pan)
       note(t+.304,'trill',1571,.17,.092,pan)
     }
     const rustle=(when,pan)=>note(v+when,'page',460,.38,.093,pan)
     if(j===0){rustle(.42,-.35);rustle(2.14,.4)}
     if(j===1){
       note(v+.19,'trill',1241,.31,.064,-.58)
       note(v+.76,'trill',1563,.205,.052,.6)
       rustle(1.52,0)
       note(v+2.42,'spring',479,.147,.102)
       rustle(2.62,.22)
     }
     if(j===2){
       rustle(2.19,.36)
       note(v+2.49,'dip',148,.248,.085,.48)
       note(v+2.52,'page',396,.29,.096,.48)
     }
     if(j===3){
       note(v+1.67,'trill',1233,.26,.12,.55)
       note(v+1.90,'trill',1571,.17,.1,.5)
       note(v+2.65,'dip',127,.245,.188)
       note(v+2.7,'echo',226,.5,.062)
     }
     if(j===4){
       note(v+.38,'slip',630,.86,.105,-.17)
       note(v+2.02,'slip',567,1.28,.085,.36)
       note(v+3.55,'slip',502,.95,.074,.05)
     }
     if(j===5){
       note(v+.3,'slip',610,1.63,.125,.17)
       ;[.86,1.29,1.78,2.23].forEach((u,k)=>{
         note(v+u,'pop',490+87*k,.153,.131,.6-.21*k)
         note(v+u+.027,'trill',[1158,1384,1463,1678][k],.177,.075,.6-.21*k)
       })
       note(v+3.35,'slip',866,.43,.074,-.4)
     }
     notes.sort((a,b)=>a.t-b.t)
   }
   // The red paper sails in front of both branches. When released it folds
   // away, letting the seed roll along any branch it reaches from above.
   function tick(hold,target){
     if(ready)return
     s.t=frames.length*dt
     if(!s.arrive){
       if(hold!==s.held||frames.length===1){
         if(s.t>=nextPaper){note(s.t,'page',607,.205,.115,s.x/360-1);nextPaper=s.t+.23}
         s.held=hold
       }
       const x0=s.x,y0=s.y
       s.drift=clamp(s.drift+dt*(hold?-11:5.5),0,1)
       if(hold){
         const wanted=clamp((clamp(target,48,672)-s.x)*8,-488,488)
         s.vx+=(wanted-s.vx)*dt*13
         s.vy+=(99-s.vy)*dt*12
       }else{
         s.vy=min(563,s.vy+dt*620)
         s.vx*=.999
       }
       s.x+=s.vx*dt;s.y+=s.vy*dt
       if(s.x<29||s.x>691){s.x=clamp(s.x,29,691);s.vx*=-.42}
       s.rail=-1
       if(!hold)for(let i=0;i<2;i++){
         const [x,y,X,Y]=rails[i],slope=(Y-y)/(X-x),l=hypot(1,slope)
         const dy=X0=>y+(X0-x)*slope-radius*l
         const contact=s.x-radius*slope/l
         if(contact<x||contact>X||s.vy<=s.vx*slope||y0>dy(x0)+.21||s.y<dy(s.x))continue
         const un=(s.vy-slope*s.vx)/l,ut=(s.vx+slope*s.vy)/l
         let vn=un>(i?62:74)?-un*(i?.335:.147):0
         let vt=ut*(vn?.93:.998)
         if(un>72){
           touch(i,contact,dy(s.x)+radius/l,min(1,un/385))
           s.crack=min(.88,s.crack+un*.00078)
         }
         s.y=dy(s.x)
         s.vx=(vt-vn*slope)/l;s.vy=(vt*slope+vn)/l
         if(!vn)s.rail=i
       }
       motion+=(s.rail>=0?(s.x-x0)/radius:(s.x-x0)*.0051)
       s.a=motion
       if(s.y>=bed-radius){
         weight=abs(s.vy)+abs(s.vx)*.13
         s.y=bed-radius;s.place=clamp(Math.floor(s.x/240),0,2)
         s.split=weight>[260,219,238][s.place]
         s.crack=s.split?1:min(.89,s.crack)
         s.arrive=s.t;index=s.place*2+Number(s.split)
         ending(index)
       }
     }else if(s.t>=s.arrive+.76+duration)ready=true
     frames.push({...s})
   }
   return {s,frames,contacts,notes,tick,get done(){return ready},get result(){return index}}
 }
 const render=n=>TideEar.one(n.k,n.p,n.d,n.key)
 function wav(track){
   // Identical cues, including paper rustles and actual impact locations.
   const sr=48000,n=Math.ceil((track.s.t+.16)*sr)
   const samples=[new Float32Array(n),new Float32Array(n)]
   for(const e of track.notes){
     const w=render(e),start=round(e.t*sr)
     for(let j=0;j<2;j++){
       const channel=samples[j],amp=e.v*Math.sqrt(.5*(1+(j?e.pan:-e.pan)))
       for(let i=0;i<w.length&&i+start<n;i++)channel[i+start]+=w[i]*amp
     }
   }
   const bytes=new Uint8Array(44+n*4),v=new DataView(bytes.buffer)
   const text=(p,s)=>[...s].forEach((x,i)=>bytes[p+i]=x.charCodeAt(0))
   const word=(p,i)=>v.setUint16(p,i,true),long=(p,i)=>v.setUint32(p,i,true)
   text(0,'RIFF');long(4,n*4+36);text(8,'WAVEfmt ');long(16,16)
   word(20,1);word(22,2);long(24,sr);long(28,sr*4);word(32,4);word(34,16)
   text(36,'data');long(40,n*4)
   for(let i=0;i<n;i++)for(let j=0;j<2;j++)v.setInt16(44+4*i+2*j,round(32767*clamp(samples[j][i]*1.8,-1,1)),true)
   return new Blob([bytes],{type:'audio/wav'})
 }
 return {init,roll,render,wav,rate,radius,start,bed,rails,span,rests,residents,leaves,duration}
})()

;
/* 纵断面。纸上两只喙夹住纸窝的边，纸从两条树枝前面过。
   三个住处始终从左到右，表面接点与滚动模型共用。 */
const HushPlayArt=(()=>{
 const {plate,line,flat,fill}=LostArt,{mark,rng,ring}=LensBlink.brush
 const {sin,cos,PI,max,min,hypot,abs}=Math,{ease:E,eye}=BowBird
 const {start,bed,rails,radius,span}=HushPlayScore
 const dark='#251c26',milk='#ffedc7',red='#d03a24',ash='#243152',jade='#184f4e'
 const plum=['#ac8ab0','#664c80','#dbb0c0'],pine=['#196d56','#113e44','#489965']
 const soot=['#272120','#181d28','#493535'],cloud=['#ffe7bb','#efb577','#fff3cd']
 const leaf=['#aaa747','#607333','#ebcc69'],wood=['#953e28','#642e23','#cb6538']
 const blue=['#276881','#193651','#3a968b']
 const blink=(t,a,d=.164)=>E(a,a+d*.42,t)*(1-E(a+d*.57,a+d,t))
 function field(c,pal,seed=163,weight=.56){
   const p=new Path2D();p.rect(-5,-5,733,856)
   fill(c,p,pal,[-5,-8,738,858],-.51,seed,0,weight)
 }
 // Broken chalk lip on distant mountain ridges.
 function ridge(c,s,y,amplitude,colors,end=855){
   const r=rng(s),p=new Path2D(),above=[]
   p.moveTo(-6,end)
   for(let x=-6;x<744;x+=5){
     const yy=y+amplitude*(.62*sin(x/124+s)+.32*cos(x/36+s)+.13*sin((x+s)/17))+(r()-.5)*13
     p.lineTo(x,yy);above.push([x,yy])
   }
   p.lineTo(743,end);p.closePath()
   fill(c,p,colors,[-5,y-amplitude-16,745,end-y+amplitude+20],-.84,s,0,.84)
   for(const [x,y] of above){
     mark(c,x-5,y+7,x+r()*12,y-r()*7,colors[r()<.25?1:0],r()*9+1)
   }
 }
 function paperSky(c){
   field(c,cloud,129,.59)
   const r=rng(7003)
   for(let i=0;i<24;i++){
     let x=r()*800-70,y=63+r()*357
     for(let j=0;j<5;j++){
       mark(c,x+r()*48,y+r()*12,x+36+r()*83,y+r()*11-6,'#fff6d699',2+r()*4)
     }
   }
 }
 function sunlight(c,x,y,r){
   fill(c,ring(x,y,r,r*.99,2.5),['#f77b50','#d24130','#fbaa64'],[x-r-3,y-r-3,2*r+7,2*r+8],-.78,163,0,1.2)
 }
 function pineWood(c,x,y,h,base=jade,light='#43856b',seed=14){
   const r=rng(seed)
   mark(c,x,y,x+2,y-h,base,h*.046)
   for(let k=0;k<34;k++){
     const f=r()*.94+.035,w=h*.321*f*(.48+r()*.65)
     let v=y-h+f*h*.78,s=k%2?-1:1
     mark(c,x+s*w,v+w*(.4+r()*.4),x+1,v-w*.3,base,h*(.041+r()*.038))
     if(k%4===2)mark(c,x+s*w,v+w*.76,x+s*w*.46,v+w*.1,light,h*.024)
   }
 }
 function branch(c,i){
   const [x,y,X,Y]=rails[i],sg=i?-1:1
   c.save();c.translate(i?X:x,i?Y:y);c.scale(sg,1)
   const run=X-x,fall=sg*(Y-y),slope=fall/run
   const p=`M-7 -12 L81 ${80*slope-4} Q${run*.66} ${fall*.7} ${run-2} ${fall} Q${run+10} ${fall+12} ${run-6} ${fall+19} L${run-39} ${fall+20} Q105 57 -23 96 Z`
   fill(c,p,['#7a452f','#412435','#bb6830'],[-12,-10,run+30,141],.13,726+i,4,.96)
   const r=rng(976-i)
   for(let j=0;j<42;j++){
      let a=r()*(run-56),b=a*slope+8+r()*(47-40*a/run),len=14+r()*31
      mark(c,a,b,a+len,b+len*(slope-.063)+r()*4,j%3?'#2e1627a1':'#ffce7894',1+r()*2.4)
   }
   if(!i){
     const tuft=new Path2D();tuft.moveTo(-6,-2)
     for(let j=0;j<run;j+=6)tuft.lineTo(j,slope*j-r()*11+3)
     for(let j=run;j>=0;j-=5)tuft.lineTo(j,slope*j+8+12*sin(j/37)**2+r()*9)
     tuft.closePath()
     fill(c,tuft,leaf,[-7,-12,run+12,fall+37],-.82,718,2,.96,'#43502e')
     for(let j=0;j<95;j++){
       const a=r()*(run-16),b=a*slope
       mark(c,a,b+r()*11,a+3+r()*6,b-2-r()*13,j%2?'#8e9832':'#f1ca58',r()*3+1)
     }
   }else{
      line(c,`M32 ${32*slope+7}Q143 ${158*slope+8} ${run-4} ${fall+4}`,4,'#d99859')
      for(const a of [85,249]){
        flat(c,ring(a,a*slope+14,6,5,.65),'#312026',2)
        line(c,ring(a,a*slope+14,18,8,.54),1.9,'#432326')
      }
   }
   c.restore()
 }
 function perch(c,x,y,flip){
   c.save();c.translate(x,y);c.scale(flip,1)
   fill(c,'M-182 -28 Q-91 -10 -47 -4 Q12 1 82 1 L74 21 Q-65 36 -174 98Z','bark',[-184,-24,280,124],-.1,635,3.8)
   const r=rng(flip+100)
   for(let j=0;j<37;j++){
     const a=-156+r()*184,b=(r()-.2)*(28-a*.08)
     mark(c,a,b,a+14+r()*42,b+4*r(),j%3?'#28182aba':'#e89d53c0',1+3*r())
   }
   line(c,'M-147 -16 Q-63 4 5 1L81 0',4.3,'#2b1a24')
   c.restore()
 }
 function spray(c,x,y,scale=1,flip=1,hue=pine){
   c.save();c.translate(x,y);c.scale(scale*flip,scale)
   for(let i=0;i<4;i++){
     c.save();c.rotate(-.52+i*.478)
     const h=[80,129,111,79][i]
     fill(c,`M0 0Q-35 -43 5 -${h}Q30 -51 0 0Z`,hue,[-17,-h,40,h],-1.33,717+i,2.5,.96)
     mark(c,-1,-8,2,-h*.78,'#f8dda599',2.25)
     c.restore()
   }
   c.restore()
 }
 function landscape(c){
   paperSky(c)
   sunlight(c,580,137,98)
   ridge(c,78,342,68,['#ecc092','#cd8f7c','#fee7ac'],497)
   ridge(c,93,402,79,['#be8790','#975a6d','#e6b7a3'],556)
   ridge(c,118,485,52,['#705778','#392a52','#ba7e84'],628)
   const r=rng(489)
   for(let i=0;i<35;i++){
     let x=r()*720
     pineWood(c,x,645+51*sin(x/122),58+126*r(),'#314263','#675673',i+10)
   }
   ridge(c,133,575,56,['#2a4160','#102740','#3c6a6d'])
   for(let i=0;i<26;i++){
     let x=r()*720
     pineWood(c,x,733+43*sin(x/72),95+110*r(),gdeep,'#397367',i+26)
   }
   ridge(c,121,636,38,['#134542','#0b2131','#266252'])
   // Two sloping crooks grow from the same trunks as the beaks' perches.
   fill(c,'M-7 -9 L33 -4 Q13 100 37 203 Q30 334 -10 472Z','bark',[-10,-6,52,487],1.51,803,4)
   fill(c,'M738 -6L674 -7Q659 205 615 333Q685 238 694 129L714 516L749 556Z','bark',[611,-6,138,572],-1.33,433,4.2)
   branch(c,0);branch(c,1)
   spray(c,18,255,.43);spray(c,701,426,.55,-1)
   // Small yellow bird is at the end of a long side branch.
   c.save();c.translate(572,189)
   fill(c,'M-192 2 Q-16 -2 181 -21 L180 56 Q28 5 -186 24Z','bark',[-194,-25,406,91],-.12,884,4)
   line(c,'M-184 12Q-17 5 175 28',3,'#351d25')
   c.restore()
   perch(c,84,192,1)
   spray(c,699,165,.71,-1);spray(c,660,26,.68,1)
   spray(c,25,61,.62)
   for(let i=0;i<8;i++){
     const x=r()*710,y=560+r()*91
     mark(c,x,y,x+2,y-5,'#fec65ca2',4.4)
   }
   // One destination per third. The lip is shared with the collision solver.
   fill(c,'M-10 689 L243 684 L255 845 H-8Z',['#316445','#113636','#709342'],[-12,676,274,185],-.66,672,3)
   fill(c,'M232 680 L482 679 L490 858L224 848Z','bark',[226,673,261,182],1.33,723,4)
   fill(c,'M465 692 L722 687 L741 851L467 849Z',blue,[461,677,273,182],-.13,553,2.8)
   for(let i=0;i<3;i++){
     let x=120+240*i
     flat(c,`M${x-88} 855 C${x-98} 659 ${x+95} 660 ${x+89} 851Z`,[gdeep,'#38222c','#123851'][i],2.7)
   }
   for(let j=0;j<47;j++){
     const x=484+r()*214,y=688+r()*132
     if(y>716&&x>512&&x<681)continue
     mark(c,x,y,x+7+r()*37,y-r()*4,'#91cdbbd4',1.7+r()*3.4)
   }
   fill(c,'M-9 685 Q30 662 68 679 Q117 666 166 680 Q211 673 243 681 L243 701 L197 702 Q170 712 142 706 L81 714 Q63 727 8 719 L-10 701Z',leaf,[-11,655,268,74],-.76,862,2.4)
   fill(c,'M239 680 Q286 675 325 682 Q403 683 478 677 L485 702 Q402 712 239 701Z','wood',[236,674,260,49],-.06,970,3.6)
   for(const a of [256,452])flat(c,ring(a,692,4,4,.37),'#361e29')
   line(c,'M473 685Q498 677 527 683T585 682T659 681T735 679',6,'#9cd4c6')
   for(let j=0;j<33;j++){
     const a=10+r()*222,b=683+r()*9
     mark(c,a,b,a+4+r()*6,b-10-r()*10,j%4?'#95ac3c':'#e9cc6b',2+r()*3.3)
   }
 }
 const gdeep='#102e38'
 function make(){
   const ink=HushInk.make()
   const left=HushInk.grip('blue',47,192,186,start[0]-span/2,start[1])
   const right=HushInk.grip('yellow',550,190,108,start[0]+span/2,start[1])
   const mountain=plate(720,840,landscape)
   const origami=plate(168,66,c=>{
     c.translate(84,7)
     fill(c,'M-66 1 Q-29 31 0 26Q35 27 66 0Q49 39 7 45Q-33 49 -66 1Z',HushInk.red,[-72,-2,147,53],-.2,665,3.5)
     line(c,'M-50 18Q-16 41 26 31',2.3,'#ff9b66')
   },2)
   function birds(c,t,s){
     let flight=s.t,drop=E(0,.25,flight)*(1-.7*E(.42,.97,flight))
     const d=s.y-(start[1]-56)
     for(const [l,small,Y,H] of [[left,false,192,186],[right,true,190,108]]){
       const dx=s.x-l.x,div=max(1,hypot(dx,d))
       ink[small?'yellow':'blue'](c,l.x,Y,H,{...l,t,
         tilt:l.tilt+drop*(small?.39:.245),dx:dx/div,dy:d/div,
         blink:blink(t%5.43,small?.63:2.36),open:.32*E(0,.12,flight)*(1-E(.13,.34,flight))
       })
     }
   }
   function paper(c,s,x,y){
     const turn=s.drift
     if(turn>.998)return
     c.save();c.translate(x,y);c.rotate(sin(s.t*12)*turn*.6-.00031*s.vx)
     const f=E(626,656,s.y)
     c.translate(0,12*f);c.scale(1-.72*turn,(1-.65*f)*(1-turn*.73));c.globalAlpha=1-turn**2
     origami(c,-84,-7);c.restore()
   }
   function sparks(c,x,y,t,power,type){
     const r=rng(104+type)
     for(let j=0;j<10;j++){
        const a=r()*PI*.77+.13*PI,q=t*(90+r()*174)*power
        const u=x+cos(a)*q,v=y-q*sin(a)+280*t*t
        if(v>=y-2||t>.72)continue
        const col=[j%3?'#ffce75':'#a0bf47','#ffcc8f','#b5e6dc'][type]
        mark(c,u,v,u+cos(a)*7,v-sin(a)*6,col,1.7+r()*4)
     }
   }
   function wake(c,frames,k,small=false){
     if(!k)return
     const first=frames[0]
     let a=first
     for(let j=1;j<=k&&j<frames.length;j++){
       const b=frames[j],d=hypot(a.x-b.x,a.y-b.y)
       if(d<(small?24:20)||b.t>frames[k].t-.073)continue
       const u=small?.91:.22+.65*E(frames[k].t-1.8,frames[k].t,b.t)
       c.save();c.globalAlpha=u
       const X=a.x+.51*(b.x-a.x),Y=a.y+.51*(b.y-a.y)
       if(!small)mark(c,a.x,a.y,X,Y,ash,3.5)
       mark(c,a.x,a.y,X,Y,small?(b.held?'#d33b26':ash):b.held?'#ff8061':milk,small?10.9:2.45)
       c.restore();a=b
     }
   }
   const actors=HushPlayDream.actors(ink)
   
   function stage(c,t,s,track,k){
     mountain(c)
     birds(c,t,s)
     actors.windows(c,t,s)
     if(track){
       wake(c,track.frames,k)
       for(const hit of track.contacts)if(hit.t<=s.t&&hit.t+.72>s.t)sparks(c,hit.x,hit.y,s.t-hit.t,hit.power,hit.i)
     }
     const u=s.arrive?s.t-s.arrive:0,pop=u>0&&s.split
     const dy=pop?-[8,16,4][s.place]*sin(PI*E(0,.38,u)):0
     let yy=s.y+dy
     if(s.place===2)yy+=11*E(.1,.56,u)
     if(pop){
       for(let j=0;j<2;j++)for(let side of [-1,1]){
         const f=E(.04+j*.16,.46+j*.16,u)
         if(f===0||f===1)continue
         c.save();c.translate(s.x,yy);c.scale(side,1);c.globalAlpha=sin(PI*f)
         let x=33+49*f,y=18+26*f
         line(c,`M${x} -${y} Q${x+20} -${y/2} ${x+19} -3`,4.7,milk)
         c.restore()
       }
     }
     paper(c,s,s.x,yy)
     flat(c,ring(s.x,yy,radius+2,radius+2,.63),milk)
     ink.seed(c,s.x,yy,radius,s.crack,t,s.a,pop?sin(PI*E(.045,.55,u)):0)
     if(s.place===2&&u>.04){
       const q=s.x,n=bed+3
       for(let j=0;j<3;j++){
         let h=10+27*E(0,.47,u)+j*7
         line(c,`M${q-h} ${n+j*4} Q${q} ${n+7+j*4} ${q+h} ${n-1+j*4}`,3.9,j===0?'#a3d6c7':'#287487')
       }
     }
   }
   return {stage,ink,wake,dream:actors.dream}
 }
 return {make,field,ridge,paperSky,sunlight,pineWood,spray,blink,
   dark,milk,ash,jade,plum,pine,soot,cloud,leaf,wood,blue}
})()

;
/* 三处住户。窗中的小像和落地后的近景使用同一套绘稿。 */
const HushPlayDream=(()=>{
 const {plate,line,flat,fill}=LostArt,{mark,rng,ring}=LensBlink.brush
 const {sin,cos,PI,max,min,hypot,abs}=Math,{ease:E,eye,stages}=BowBird
 const {dark,milk,ash,jade,plum,pine,soot,cloud,leaf,wood,blue}=HushPlayArt
 const {field,ridge,paperSky,sunlight,pineWood,spray,blink}=HushPlayArt
 const night=['#173e68','#162449','#455e84']
 const lavender=['#9472a0','#603e75','#bd98bc']
 const red='#bf3628'
 function flutter(c,x,y,f,s=1,color=milk){
    if(f<=0||f>=1)return
    c.save();c.translate(x,y);c.scale(s,s);c.globalAlpha=sin(PI*f)
    const a=13+54*f
    line(c,`M${a} -27Q${a+21} 1 ${a-3} 25`,4.3,color)
    line(c,`M${a+16} -37Q${a+43} 1 ${a+13} 36`,3.7,color)
    c.restore()
 }
 function mountainMail(c){
    paperSky(c)
    sunlight(c,593,223,81)
    ridge(c,64,390,132,['#eb997a','#cc645d','#ffca94'],665)
    ridge(c,275,481,127,['#ad6d7f','#6e435e','#d68d83'],662)
    ridge(c,921,573,76,['#4d4469','#212d53','#936580'])
    fill(c,'M-9 415L23 451 Q84 547 158 548 Q222 560 273 677 L239 870 L-9 870Z','pine',[-5,423,298,452],-.62,889,0)
    fill(c,'M730 563L610 495L484 565L416 566L340 854H738Z','pine',[336,486,407,390],-.76,790,0)
    fill(c,'M-12 729 Q170 733 390 712 L737 699 L747 850 L-15 857Z',leaf,[-9,701,756,158],-.5,2,0)
    fill(c,'M-2 743 Q140 731 366 739 Q627 745 729 719L745 856L-5 855Z',cloud,[-5,715,748,146],-.15,440,0)
    const r=rng(830)
    for(let i=0;i<160;i++){
      let x=r()*712,y=743+r()*93
      mark(c,x,y,x+13+r()*31,y+r()*5-7,'#d07c4b4c',1+r()*3.4)
    }
    for(let i=0;i<2;i++){
      c.save();c.translate(i?720:0,i?57:0);c.scale(i?-1:1,1)
      line(c,'M-15 21 Q50 86 169 28 Q201 10 239 -12',4.56)
      for(let [x,y,a] of [[48,51,.1],[135,41,-.26]]){
        c.save();c.translate(x,y);c.rotate(a)
        fill(c,'M-34 0 L33 2 L31 49 L-35 48Z',i?'coral':'chalk',[-37,-1,74,51],.12,99,2.8)
        line(c,'M-34 1L-2 32L32 3',2.7)
        mark(c,0,-13,-3,7,dark,5.7)
        c.restore()
      }
      c.restore()
    }
    spray(c,22,773,.81)
    spray(c,696,751,1.08,-1)
 }
 function roof(c){
    field(c,night,634,.97)
    const r=rng(94)
    for(let i=0;i<69;i++){
      const x=r()*720,y=r()*410
      mark(c,x,y,x+1,y+3, i%3?'#fbdf9e':'#fd9553',1+4*r())
    }
    ridge(c,137,376,74,['#134252','#132238','#287573'])
    for(let i=0;i<24;i++)pineWood(c,r()*734,558+r()*135,112+r()*186,'#141d31','#2c4146',i)
    ridge(c,129,551,96,['#162134','#0c1924','#154154'])
    fill(c,'M404 357L750 330V851H461L502 526Z','bark',[404,325,361,539],1.52,863,4)
    fill(c,'M390 338 Q621 329 747 295L764 384L387 407Z','wood',[376,284,385,152],-.11,146,5)
    line(c,'M441 357 Q512 342 747 328 M471 381 Q619 375 704 351',3.2,'#622c23')
    flat(c,ring(690,352,9,8,1),'#351827')
    for(let i=0;i<5;i++)line(c,`M${461+i*50} 410 L${503+i*46} 853`,3,'#342324')
    fill(c,'M-7 763Q113 731 719 750L751 869H-11Z','wood',[-13,731,768,147],-.23,982,3)
 }
 function river(c){
    field(c,['#f6d18b','#ebab6e','#ffe4a4'],742,.7)
    sunlight(c,569,107,68)
    ridge(c,868,194,62,['#828778','#406066','#b6a475'],323)
    ridge(c,830,230,33,['#3a6b67','#1b414d','#6f9581'],311)
    fill(c,'M-12 240 Q213 232 358 250L731 226 L737 864L-8 869Z',['#6db4ac','#348382','#b4d5b0'],[-2,225,745,659],-.077,775,0,1)
    fill(c,'M-12 482 Q117 468 399 491 L737 447L736 870L-12 846Z',blue,[-6,451,746,421],-.078,113,0,.83)
    const r=rng(22)
    for(let i=0;i<240;i++){
      let x=r()*770-24,y=236+r()*538
      mark(c,x,y,x+r()*65+3,y-r()*3,r()>.5?'#236a7c8c':'#ffecb880',.6+r()*3.5)
    }
    line(c,'M-8 238Q24 243 110 241M124 241Q182 240 276 245 M509 240L721 228',5,milk)
    spray(c,686,278,.58,-1)
 }
 function makeEars(){
    // The grain on the ears remains still through the two hand-shaped curves.
    const pigment=plate(634,861,c=>{
      c.translate(317,307)
      fill(c,'M-283 -292H284V548H-283Z',plum,[-283,-290,568,855],-1.4,348,0,1.14)
    })
    return function ears(c,t,x,y,size,a,b,gx,gy,shut=0){
      c.save();c.translate(x,y);c.scale(size,size)
      const A=-39+a,B=67+b
      const h=-223+.00126*a*a,L=-197+.00154*b*b
      const d=`M-167 473 Q-151 187 -112 81Q-97 23 -73 9 Q${A-21} ${h+23} ${A-3} ${h}Q${A+19} ${h-8} -24 -1Q-2 -7 30 0 Q${B-17} ${L+16} ${B+3} ${L} Q${B+37} ${L-12} 83 18Q116 48 130 167Q147 278 164 478 L166 549L-179 550 Z`
      let p=new Path2D(d)
      c.save();c.clip(p);pigment(c,-317,-307)
      line(c,`M-54 -26 Q${A-6} ${h+61} ${A-3} ${h+21}M55 -9L${B} ${L+16}M-113 82L-136 367 M-50 173L-86 403 M94 98L116 344`,3.2,'#60496ba1')
      const r=rng(360+Math.floor(t*7)%7)
      for(let j=0;j<229;j++){
        let x=r()*252-126,y=r()*561-140
        mark(c,x,y,x+3*r(),y-7-r()*19,j%3?'#fce4be94':'#4b274fb2',.74+r()*1.85)
      }
      c.restore()
      line(c,p,5.5)
      eye(c,-43,78,34,gx,gy,shut,1.06)
      eye(c,38,76,32,gx,gy,shut,1.08)
      line(c,'M-14 177 Q-9 137 -4 128Q1 119 1 131L6 177M-11 158L4 158',4.8)
      c.restore()
      return [[x+A*size,y+h*size],[x+B*size,y+L*size]]
    }
 }
 function blackFur(){
    const r=rng(742)
    let p=new Path2D()
    p.moveTo(-220,611)
    for(let i=0;i<=58;i++){
      let f=i/58,x=-211+422*f,y=232-219*Math.sqrt(max(0,1-(x/211)**2))
      p.lineTo(x,y+r()*22);p.lineTo(x-8+15*r(),y-15-r()*18)
    }
    p.lineTo(226,603);p.closePath()
    return plate(519,727,c=>{
      c.translate(253,58)
      fill(c,p,soot,[-226,-36,470,646],-1.36,156,5.3,.95)
      for(let j=0;j<185;j++){
        const y=r()*340+182,x=197+r()*11+(y-182)*.029,sign=j%2?-1:1
        mark(c,x*sign,y,(x+22*r())*sign,y+18+r()*34,soot[j%2],3+r()*7)
      }
      for(let j=0;j<320;j++){
        const x=394*r()-197,y=229-209*Math.sqrt(max(0,1-(x/205)**2))-r()*19
        const s=x>0?1:-1
        mark(c,x,y,x-s*(1+r()*26),y+r()*57,j%4?'#251c21':'#121827',2+r()*6)
      }
    })
 }
 function scaleBody(c){
    c.translate(48,71)
    const d='M-36 -55H696V609H-36Z'
    fill(c,d,['#1a8258','#07503d','#55a662'],[-31,-61,731,689],-.93,889,0)
    c.save();c.clip(new Path2D(d))
    for(let row=0;row<5;row++)for(let col=0;col<6;col++){
      let x=277+row*77-col*30,y=38+row*28+col*77
      if(x<159&&y<161)continue
      line(c,`M${x} ${y} q30 59 -45 63`,8.9,milk)
      line(c,`M${x+7} ${y+2} q20 66 -47 67`,2.7,'#103538')
    }
    c.restore()
    line(c,'M28 22Q62 22 78 37 M94 46L84 37',6,milk)
    flat(c,ring(77,38,5.6,4.4,.5),dark)
 }
 function actors(ink){
    const ear=makeEars(),fur=blackFur(),skin=plate(789,681,scaleBody)
    const plume=plate(170,169,c=>{
      c.translate(85,84)
      fill(c,'M4 -70L23 -18L76 -11L34 20L47 71L2 39L-53 72L-33 17L-73 -19L-18 -20Z','gold',[-76,-71,159,151],-1.14,716,4)
      line(c,'M-14 -16L-3 -30L4 -55',4.1,milk)
    })
    const cabin=plate(178,77,c=>{
      fill(c,'M4 11Q61 25 157 2L131 62L41 68Z','chalk',[1,-1,167,71],-.37,126,3)
      line(c,'M4 11L83 32L157 2M83 32L80 65',3.2)
      fill(c,'M48 22L78 6L119 21L83 33Z','chalk',[44,4,82,34],.08,777,3.2)
      line(c,'M78 6L83 33',2.4)
    })
    const stars=[[5,66],[-102,140],[109,147],[2,207],[-108,297],[119,284],[-2,367]]
    function guard(c,t,x,y,z,look){
      c.save();c.translate(x,y);c.scale(z,z);fur(c,-253,-58)
      let r=rng(415+Math.floor(t*7)%8)
      for(let j=0;j<196;j++){
        const a=r()*374-189,b=r()*432+17+a*a*.0038
        mark(c,a,b,a+5+r()*8,b-9-r()*16,j%3?'#100d16aa':'#ffe5b373',1+r()*1.65)
      }
      stars.forEach(([a,b],i)=>eye(c,a,b,[34,37,34,37,34,35,34][i],...look(i,a,b),1.038))
      c.restore()
    }
    function fish(c,t,x,y,z,angle,opening,dx,dy,shut){
      c.save();c.translate(x,y);c.rotate(angle);c.scale(z,z)
      const gap=opening,q=29+105*gap
      const D=`M14 8 C175 -12 385 44 490 121 Q642 218 712 507L736 604 L151 593 Q171 ${q+134} 9 ${q+13}Q-2 ${q+6} 11 ${q+1}Q58 ${q+26-36*gap} 112 145 Q65 60 11 24Q1 15 14 8Z`
      if(gap>.092)flat(c,`M8 22Q45 36 119 146L40 ${q+14}Q13 ${q-9} 6 32Z`,'#c6382a',4.4)
      c.save();c.clip(new Path2D(D));skin(c,-48,-71)
      line(c,`M14 ${q+7}Q56 ${q+31-36*gap} 96 149`,3.5,milk)
      c.restore();line(c,D,5.6)
      const r=rng(517+Math.floor(t*8)%6)
      for(let j=0;j<145;j++){
        const a=r()*233+180,b=r()*284+64+(a-180)*.32
        mark(c,a,b,a+r()*8,b-r()*17-7,j%3?'#fae8bc8f':'#132d29b8',1.2+r())
      }
      eye(c,176,77,37,dx,dy,shut,1.011)
      c.restore()
    }
    const views=[mountainMail,roof,river],paper=[]
    function windows(c,t,s){
      for(let i=0;i<3;i++){
        let x=120+240*i
        c.save()
        c.clip(new Path2D(`M${x-87} 855 C${x-97} 659 ${x+94} 660 ${x+88} 851Z`))
        const u=s.place===i?s.t-s.arrive:-1
        let rise=E(.01,.32,u),dx=(s.x-x)/400,dy=-.84
        if(i===0)ear(c,t,x,787-19*rise,.292,-12,26,dx,dy,blink(t%4,1.35))
        if(i===1)guard(c,t,x,733-14*rise,.286,k=>[dx,dy,u<0&&k>0?1:0])
        if(i===2)fish(c,t,x-49,750-18*rise,.276,-.19,.91,dx,dy,blink(t%5,3.24))
        c.restore()
      }
    }
    function envelope(c,x,y,s,a){
      c.save();c.translate(x,y);c.rotate(a);c.scale(s,s)
      flat(c,'M-95 -49L82 -51L88 46L-91 50Z',milk,3.5)
      line(c,'M-95 -49L-8 13L82 -51 M-91 50 L-29 1 M88 46L14 -3',3)
      flat(c,ring(-5,13,11,11,.63),red,2)
      c.restore()
    }
    function letter(c,t,split){
      const close=E(1.42,2.25,t)*(1-E(2.49,2.88,t))
      const part=E(2.08,3.66,t)
      const center=[372,325],a=split?-64*E(0,.43,t)+92*close-42*E(2.45,2.62,t):3-122*part
      const b=split?43*E(.53,.8,t)-75*close+28*E(2.45,2.65,t):14+69*part
      const x=center[0],y=center[1]+(split?21*blink(t,2.41,.5):0)
      const [L,R]=ear(c,t,x,y,1,a,b,split?-.77+.99*E(.35,.93,t)-.27*close : -.14-.86*part,
        -1+E(2.84,3.91,t)*1.9,blink(t,1.57)+(split?blink(t,2.37,.35):blink(t,4.6)))
      let seedY=53+232*E(0,.76,t),seedX=x+4
      if(split){
        flutter(c,L[0]-18,L[1]+60,E(.16,.88,t),-1,ash)
        flutter(c,R[0]+17,R[1]+42,E(.75,1.46,t),1,ash)
        flutter(c,x+38,y-70,E(2.39,2.96,t),.71,red)
        flutter(c,x-42,y-70,E(2.39,2.96,t),-.71,red)
      }
      const poses={dx:1,dy:-.81+.85*part,tilt:.06+E(2.8,3.49,t)*.21,t,blink:blink(t,2.5),open:split?0:.17*blink(t,2.9,.6)}
      const beak=ink.yellow(c,102,751,154,poses)
      if(split){
         const tx=beak[0]+.69*(94*cos(.27)-48*sin(.27)),ty=beak[1]+.69*(94*sin(.27)+48*cos(.27))
         const [x1,y1,s1,a1]=stages(t,[[0,x,295,.38,.07],[2.69,x,295,.38,.07],[3.02,296,285,.54,-.23],[3.88,tx,ty,.69,.27]])
         envelope(c,x1,y1,s1,a1)
         if(t<3.28)ink.seed(c,x1,y1-3,26*(1-E(2.65,3.3,t)),1,t,.3)
      }else{
         ink.seed(c,seedX,seedY,36,.18,t,.04)
      }
    }
    function star(c,t,split){
      const drop=split?2.1:1.91
      const [sx,sy]=split?stages(t,[[0,245,123],[2.09,243,117],[2.65,255,282],[2.76,258,254],[2.91,260,280]]):
        stages(t,[[0,550,107],[1.91,550,107],[2.49,567,279],[2.68,565,267],[2.84,562,279]])
      let sink=split?14*blink(t,2.58,.33):0
      guard(c,t,242,343+sink,1,(i,a,b)=>{
         if(!split)return [1,-.93,E(i?(.16+(6-i)*.19):1.62,i?(.43+(6-i)*.19):1.93,t)]
         const shift=i===0?E(1.84,2.11,t):E(.035+(6-i)*.11,.218+(6-i)*.11,t)
         return [(1-shift)*.05+shift,-1+shift*.62,blink(t,2.55+.013*i,.368)]
      })
      const x=split?580:494
      flat(c,'M429 298 Q533 351 654 291Q629 348 531 341 Q459 336 429 298Z',red,4)
      line(c,'M457 316 Q550 349 631 308',2.7,'#ff896a')
      flat(c,ring(x,289,34,34,.77),milk)
      ink.seed(c,x,289,32,split?1:.14,t,-.21,split?.97*blink(t,1.61,.55):0)
      if(split){
        flutter(c,x+33,284,E(1.64,2.3,t),1)
        flutter(c,x-33,284,E(1.64,2.3,t),-1)
      }
      c.save();c.translate(sx,sy);c.rotate(-.32+.54*E(drop,drop+.85,t))
      let d=split?117:90
      plume(c,-d/2,-d/2,d,d);c.restore()
      if(split)for(let j=-1;j<=1;j+=2){
         flutter(c,248+57*j,277,E(2.62,3.17,t),j*.56)
      }
    }
    function bubble(c,x,y,r,j=0){
      if(r<1)return
      c.save();c.translate(x,y);c.scale(r/60,r/60)
      flat(c,ring(0,0,60,58,1.6),'#d3fcf337',6.2,ash)
      line(c,ring(0,0,57,55,1.4),3.4,milk)
      line(c,'M-44 -16Q-40 -35 -21 -40 M-17 -43L-10 -44',5.6,'#fffbdb')
      line(c,'M16 49 Q33 44 39 36',3.2,milk)
      c.restore()
    }
    function crossing(c,t,split){
      const chase=E(.17,3.84,t)
      if(!split){
        for(let j=1;j>=0;j--){
          const u=E(.96+j*.44,5.22,t),x=454-197*u+178*j,y=267-15*j+4*sin(t*2+j*2)
          c.save();c.translate(x,y);c.rotate(sin(t*2+.89*j)*.08)
          cabin(c,-75,-30,175-21*j,76-9*j)
          line(c,'M-69 24Q-42 32 -3 25M21 26L127 24',4,milk)
          c.restore()
        }
      }
      let x=split?134-42*E(1.6,3.4,t):225-144*chase
      const y=split?433+19*sin(t*2.17):461+12*sin(t*1.84)
      const tilt=split?-.11+.17*sin(t*3.13):-.12+.148*chase
      const look=E(2.72,3.72,t)
      let opening=split?.97-.62*E(1.94,2.47,t)+.62*E(2.93,3.31,t):1-.979*E(1.15,2.09,t)
      fish(c,t,x,y,1.02,tilt,opening,split?-.94: -1+1.84*look,-.76,blink(t,1.26))
      if(!split){
        let xx=x+23-7*cos(t*1.96),yy=y-24-101*E(0,1.16,t)
        bubble(c,xx,yy,69)
        ink.seed(c,xx,yy+28,34,.19,t,.82)
      }else{
        for(let i=0;i<4;i++){
          const end=[.86,1.29,1.78,2.23][i],u=E(end-.775,end,t)
          const xx=552-67*i-42*u,yy=559-i*19-(295-i*12)*u
          if(t<end&&u)bubble(c,xx,yy,15+26*u,i%2)
          if(t>=end){
             for(let side of [-1,1])flutter(c,xx,yy,E(end,end+.46,t),side*.71,ash)
          }
        }
        const f=E(2.32,4.93,t)
        const xx=x+47+94*f,yy=(433+19*sin(2.32*2.17)+78)*(1-f)+75*f
        if(t>=2.32){
          bubble(c,xx,yy,45*E(2.32,2.77,t))
          if(t>2.41)ink.seed(c,xx,yy+15,22*E(2.33,2.82,t),1,t,-.66)
        }
      }
      for(let i=0;i<3;i++){
        let q=new Path2D(),u=sin(t*1.4+.79*i)*14
        q.moveTo(-18,755+i*35)
        for(let j=0;j<9;j++)q.quadraticCurveTo(49+j*97+u,694+i*35,79+j*97,744+i*35)
        q.lineTo(732,851);q.lineTo(-6,850);q.closePath()
        flat(c,q,['#266b7f','#21506c','#173a5c'][i],3.5,i===0?'#83bfb2':'#3e8385')
      }
      const q=rng(519+Math.floor(t*7)%6)
      for(let j=0;j<306;j++){
        let x=q()*740,y=739+q()*122
        mark(c,x,y,x+3+q()*27,y+q()*3-5,'#e6e5c059',.5+q()*2.5)
      }
    }
    function dream(c,j,t){
      const id=j>>1,split=j%2
      if(!paper[id])paper[id]=plate(720,840,views[id])
      paper[id](c)
      ;[letter,star,crossing][id](c,t,split)
    }
    return {windows,dream}
 }
 return {actors}
})()

;
/* 《替山保管一声》. No requests, no microphone. A kept run consists only of
   changes to the red paper (frame, held or released, horizontal position). */
const HushPlay=(()=>{
 const {init,roll,rate,rests,residents,leaves,render,wav}=HushPlayScore
 const {mark,ring}=LensBlink.brush,{line,flat}=LostArt
 const solo=()=>document.body.classList.contains('hpSolo')
 let clean=()=>{}
 const ctrl=(id,label,style='')=>`<button type="button" data-hp="${id}" class="${style}">${label}</button>`
 const storage='grumo-hush-roll-2'
 const receiver=i=>residents[i>>1][1]
 const place=i=>rests[i>>1]+'　·　'+(i%2?'响了':'没响')
 const shortSec=t=>Number(t).toFixed(1)+' 秒'
 function html(){
    return `<section class="hpRoom" aria-label="替山保管一声"><div class="hpWrap">
     <div class="hpMast">
      <div><b>GRUMO</b><i></i><span>没睡的山</span></div>
      <div class="hpMini">${solo()?'':'<a href="#watch/hush">▷ 看前篇</a>'}<button type="button" data-hp="sound" aria-pressed="true">● 声音开</button></div>
     </div>
     <div class="hpSpread">
       <div class="hpStage">
         <canvas class="hpArt" role="application" width="1080" height="1260" aria-label="按住画面托住纸片，左右拖动，松开让蓝粒滚落。键盘可用空格和左右键。" tabindex="0"></canvas>
         <div class="hpNames"></div>
       </div>
       <div class="hpEditor">
         <div class="hpText" aria-live="polite"></div>
         <div class="hpExtra" tabindex="-1" hidden></div>
       </div>
     </div>
     <div class="hpCabinet"></div>
     <div class="hpEnd">${solo()?'<span>格鲁莫　/　替山保管一声</span><span>声音与画片都能离线保存</span>':'<a href="#watch/tide">下一场 · 去半拍码头看露米 →</a><a href="#play">回互动剧场</a><a download="替山保管一声.html" href="../../18/格鲁莫世界/替山保管一声.html">带走这座山</a>'}</div>
    </div></section>`
 }
 const resultArtTime=[4.14,4.32,3.37,3.21,3.78,4.1]
 function card(kit,track){
   // Large postcard, not a screen capture. The small red-and-blue line is
   // the actual path of this delivery. Hold/release changes the colour.
   const n=track.result,leaf=leaves[n],canvas=document.createElement('canvas')
   canvas.width=1080;canvas.height=1854
   const c=canvas.getContext('2d'),paper='#fff0d4',ink='#20263b',carmine='#aa3928'
   c.lineCap=c.lineJoin='round';c.fillStyle=paper;c.fillRect(0,0,1080,1854)
   const serif='"FZShuSong-Z01","Songti SC","STSong","SimSun","Noto Serif CJK SC","Microsoft YaHei",serif'
   const font='"PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif'
   c.fillStyle=ink;c.font='800 30px '+font;c.fillText('GRUMO    /    没睡的山',58,75)
   c.textAlign='right';c.font='600 28px '+font;c.fillStyle=carmine
   c.fillText('替山保管一声    ·    0'+(n+1),1020,75);c.textAlign='left'
   c.save();c.translate(60,116);c.scale(4/3,4/3)
   const p=new Path2D();p.rect(0,0,720,840);c.clip(p)
   kit.dream(c,n,resultArtTime[n]);c.restore()
   line(c,'M60 116 L1020 116 L1020 1236 L60 1236 Z',2,ink)
   c.font='bold 28px '+font;c.fillStyle=carmine
   c.fillText(receiver(n)+'    /    '+place(n),61,1318)
   c.fillStyle=ink;c.font='bold 70px '+serif;c.fillText(leaf[0],55,1414)
   c.save();c.translate(813,1249);c.scale(.251,.251)
   kit.wake(c,track.frames,Math.round(track.s.arrive*rate),true)
   flat(c,ring(track.s.x,656,21,21,1.5),carmine,2.2)
   c.restore()
   c.font='bold 22px '+font;c.fillText(shortSec(track.s.arrive),864,1447)
   c.fillStyle=ink;c.font='38px '+serif
   let y=1515
   for(let s of leaf.slice(1)){
     if(c.measureText(s).width>928){
       let stop=0,score=1e6
       for(let i=2;i<s.length-2;i++){
          if(c.measureText(s.slice(0,i)).width>932||c.measureText(s.slice(i)).width>932)continue
          if(/[、，。！？…」]/.test(s[i]))continue
          let cost=Math.abs(i-s.length/2)-(/[。！？]/.test(s[i-1])?50:/[，、]/.test(s[i-1])?23:0)
          if(cost<score){score=cost;stop=i}
       }
       c.fillText(s.slice(0,stop),58,y);y+=56
       c.fillText(s.slice(stop),58,y)
     }else c.fillText(s,58,y)
     y+=67
   }
   mark(c,60,1755,1018,1755,'#5939356f',2)
   c.fillStyle=ink;c.font='bold 26px '+font
   c.fillText('鲁音 × '+receiver(n),60,1810)
   c.textAlign='right';c.font='24px '+font
   c.fillText('纸托住的路是红的，自由落下的路是蓝的。',1021,1810)
   return canvas
 }
 function parcel(){
   if(typeof HushPlayParcel!=='undefined')return HushPlayParcel
   const core=document.getElementById('hpCore'),style=document.getElementById('hpStyle')
   return core&&style?{core:core.textContent,style:style.textContent}:null
 }
 function post(n,route){
   const data=parcel()
   if(!data)return
   // The recipient opens a fresh copy. No DOM snapshot, URL, storage,
   // pointer IDs, timestamps, recordings or film bytes enter this envelope.
   const trip=JSON.stringify({n,route}).replaceAll('<','\\u003c')
   const text=`<!doctype html><html lang="zh-Hans"><head><meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
    <title>格鲁莫 · 来自没睡的山</title><meta name="theme-color" content="#fff2d8">
    <style id="hpStyle">${data.style}</style></head><body class="hpSolo"><main></main>
    <script id="hpCore">${data.core}<\/script>
    <script type="application/json" id="hpTrip">${trip}<\/script>
    <script>document.querySelector('main').innerHTML=HushPlay.html();HushPlay.mount()<\/script></body></html>`
   return new Blob([text],{type:'text/html;charset=utf-8'})
 }
 function retrace(n,a){
    if(!Number.isInteger(n)||n<0||n>5||!Array.isArray(a)||!a.length||a.length>7200)return null
    const record=roll()
    let h=0,x=316,j=0
    for(let i=0;i<7200&&!record.done;i++){
      if(a[j]){
        const v=a[j]
        if(!Array.isArray(v)||v.length!==3||!v.every(Number.isFinite)||!Number.isInteger(v[0])||v[0]<i||v[0]>=7200||![0,1].includes(v[1])||v[2]<0||v[2]>720)return null
        if(v[0]===i){h=v[1];x=v[2];j++}
      }
      record.tick(!!h,x)
    }
    return record.done&&record.result===n&&a.length===j?record:null
 }
 function archive(){
   try{
     const a=JSON.parse(localStorage.getItem(storage)||'{}')
     const valid={}
     for(let n=0;n<6;n++)if(Array.isArray(a[n])&&a[n].length<=7200&&a[n].every((v,j)=>Array.isArray(v)&&v.length===3&&v.every(Number.isFinite)&&v[0]>=0&&v[0]<(120*60)&&(!j||v[0]>a[n][j-1][0])&&[0,1].includes(v[1])))valid[n]=a[n]
     return valid
   }catch{return {}}
 }
 function mount(){
    clean()
    const root=document.querySelector('.hpRoom'),q=s=>root.querySelector(s)
    const board=q('canvas'),names=q('.hpNames'),panel=q('.hpText'),extra=q('.hpExtra'),drawer=q('.hpCabinet')
    const kit=HushPlayArt.make(),c=board.getContext('2d',{alpha:false})
    c.lineCap=c.lineJoin='round';c.scale(1.5,1.5)
    const AC=window.AudioContext||window.webkitAudioContext
    const reduced=window.matchMedia('(prefers-reduced-motion:reduce)').matches
    const sound=q('[data-hp=sound]')
    let incoming=null,ac,mix,want=!!AC,held=false,pointer=-1,key=0,aim=316,controls=[],book=archive(),memory=true
    let lastTime=performance.now(),raf=0,then=-100,alive=true,seen='',track=null,k=0,next=0,phase='ready',clock=0,t=0
    const basic=init()
    function refreshSound(){
       sound.textContent=!AC?'声音不可用':(want?'● 声音开':'○ 声音关')
       sound.disabled=!AC;sound.setAttribute('aria-pressed',String(want))
       if(mix)mix.gain.setTargetAtTime(want?1.21:0,ac.currentTime,.014)
    }
    function connect(){
       if(!AC||!want)return
       try{
         if(!ac){
           ac=new AC();mix=ac.createGain();mix.connect(ac.destination);refreshSound()
         }
         if(ac.state!=='running')ac.resume().catch(()=>{})
       }catch{want=false;refreshSound()}
    }
    function hush(){
       if(mix){
         try{mix.disconnect()}catch{}
         mix=ac.createGain();mix.gain.value=want?1.21:0;mix.connect(ac.destination)
       }
    }
    function soundOne(note){
       if(!ac||!want||document.hidden||!mix)return
       const a=render(note),b=ac.createBuffer(1,a.length,48000)
       b.getChannelData(0).set(a)
       const node=ac.createBufferSource(),gain=ac.createGain()
       gain.gain.value=note.v;node.buffer=b
       node.connect(gain)
       if(ac.createStereoPanner){
         const pan=ac.createStereoPanner();pan.pan.value=note.pan
         gain.connect(pan);pan.connect(mix)
       }else gain.connect(mix)
       node.start()
    }
    function saveRun(){
       book[track.result]=controls
       try{localStorage.setItem(storage,JSON.stringify(book))}catch{memory=false}
       shelf()
    }
    function shelf(){
       let keys=Object.keys(book).map(Number)
       if(!keys.length){drawer.hidden=true;return}
       drawer.hidden=false
       drawer.innerHTML=`<div class="hpBookline"><b>山里的回信　${keys.length} / 6</b><span>${memory?'只存在此浏览器':'只在这一页里'} · 点一封重放</span></div>
         <div class="hpIndex">${keys.map(n=>ctrl('leaf'+n,`<small>${receiver(n)} · ${n%2?'响了':'没响'}</small><b>${leaves[n][0]}</b>`,'hpLetter')).join('')}</div>`
    }
    function setPhase(p){
       phase=p;board.dataset.hpPhase=p;seen=''
       panel.dataset.phase=p;drawer.toggleAttribute('inert',p==='fly'||p==='repeat')
       extra.innerHTML='';extra.hidden=true
    }
    function reset(){
       incoming=null;hush();held=false;pointer=-1;aim=316;track=null;controls=[];k=0;clock=0;t=0;key=0;next=0
       setPhase('ready');show();paint()
    }
    function start(repeat=false){
       if(phase!=='ready'&&!repeat)return
       hush();connect()
       if(!repeat){track=roll();controls=[]}
       clock=0;k=0;next=0;lastTime=performance.now()
       setPhase(repeat?'repeat':'fly')
       show();paint()
    }
    function log(){
       const last=controls.at(-1),x=Math.round(aim*10)/10
       if(!track.s.arrive&&(!last||last[1]!==+held||held&&last[2]!==x))controls.push([k,+held,x])
       return x
    }
    function pull(n){
       let a=book[n]
       if(!a||!a.length)return
       const candidate=retrace(n,a)
       if(!candidate){delete book[n];shelf();return}
       track=candidate;controls=a;start(true)
    }
    function posture(){
       const s=track?track.frames[k]:basic
       return [s,s.arrive?s.t-s.arrive-.76:-1]
    }
    function show(){
      const [s,take]=posture(),n=track?.result
      const current=phase+':'+(s.arrive?'land':s.held?'hold':'free')+':'+(take>=0?'dream':'slope')
      if(current===seen)return
      seen=current
      const status=s.arrive?receiver(n)+'　·　'+place(n):''
      const fields=rests.map((r,i)=>`<span>${r}<b>${residents[i][1]}</b></span>`).join('')
      names.innerHTML=take>=0?`<div class="hpStamp">${status}　 /　${shortSec(s.arrive)} 落地</div>`:fields
      board.setAttribute('aria-label',take>=0?receiver(n)+'的回信，'+leaves[n][0]:'按住画面托住纸片，左右拖动，松开让蓝粒滚落。键盘可用空格和左右键。')
      if(phase==='mail'){
         panel.innerHTML=`<div class="hpTag">来自没睡的山</div><h1>有一声，给你。</h1>
         <p>有人托着一张红纸，送了一颗蓝粒下山。这封信记得它一路碰过的东西。</p>
         <div class="hpButtons">${ctrl('open','拆开这封回信　→','hpHot')}</div>
         <small class="hpHint">看完以后，也能送一声回去。</small>`
         board.setAttribute('aria-label','等待拆开的回信。请使用拆开这封回信按钮。')
      }else if(phase==='ready'){
         panel.innerHTML=`<div class="hpTag">鲁音把这一粒交给你</div><h1>替山保管一声</h1>
          <p>有一声鸟鸣，睡在这颗蓝粒里。<br>轻轻放下，它就不会醒。</p>
          <p class="hpGuide"><strong>按住画面</strong>托住红纸，左右拖到一扇窗。<br><strong>松手</strong>，蓝粒就会沿树枝滚下去。</p>
          <div class="hpButtons">${ctrl('go','让它自己滚　↓','hpHot')}</div>
          <small class="hpHint">三扇窗，各有两种回信。<span>　键盘用空格托住，← → 移动。</span></small>`
      }else if(phase==='done'){
         const [title,first,end]=leaves[n],who=residents[s.place]
         panel.innerHTML=`<div class="hpTag">回信 0${n+1}　 /　${receiver(n)}</div><h1>${title}</h1>
           <p>${first}</p><p>${end}</p>
           <div class="hpButtons">${ctrl('again','再送一声','hpHot')}${ctrl('replay','↻ 重放这次','hpSoft')}</div>
           <div class="hpSave">${ctrl('save','保存画片　↓')}${ctrl('wav','保存声音　↓')}${parcel()?ctrl('letter','带走会动的回信　↓'):''}</div><small class="hpSent" hidden></small>
           <small class="hpHint">${s.split?'试试一路托到底，别让它响。':'再试一次，到下半山松手。'}</small>
           <div class="hpRead">${typeof window.openHushLetter==='function'?ctrl('tomorrow','第二天，信到了 →'):solo()?'':`<a href="../../18/格鲁莫世界/听山纸戏.html#reply/${n}" target="_blank" rel="noopener">第二天，信到了 →</a>`}${solo()?ctrl('door','读'+who[1]+'的原篇《'+who[2]+'》 →'):`<a href="#read/${who[0]}">读${who[1]}的原篇《${who[2]}》 →</a>`}</div>`
      }else{
         const replay=phase==='repeat'
         let title=take>=0?leaves[n][0]:s.arrive?(s.split?'这一声醒了。':'这一声还睡着。'):s.held?'托住了。':'它在往下滚。'
         let line=take>=0?leaves[n][1]:s.arrive?'落在'+rests[s.place]+'上了。':s.held?'红纸从树枝前飘过。左右拖，就能换一扇窗。一直按到落地，或试着松一松手。':'按住画面，红纸还能接住它。'
         if(replay&&!s.arrive)line='红纸托过的路，和它自己滚下来的路。'
         panel.innerHTML=`<div class="hpTag">${replay?'重放中':take>=0?receiver(n)+'的回信':'没睡的山　 /　送声途中'}</div><h1>${title}</h1><p>${line}</p>
         <div class="hpButtons">${ctrl('again','重新送','hpSoft')}${replay?ctrl('finish','看回信'):''}</div>`
      }
    }
    function paint(){
      const [s,take]=posture()
      if(take>=0)kit.dream(c,track.result,take)
      else kit.stage(c,phase==='ready'?t:s.t,s,track,k)
    }
    function finish(){
      if(!track?.done)return
      if(phase==='fly')saveRun()
      k=track.frames.length-1
      setPhase('done');show();paint()
    }
    function loop(now){
      if(!alive)return
      let d=Math.min(.083,Math.max(0,(now-lastTime)/1000));lastTime=now
      if(!document.hidden){
        if(phase==='fly'||phase==='repeat'){
           clock+=d
           const stop=Math.floor(clock*rate)
           while(k<stop){
              if(phase==='fly'&&!track.done){
                if(key)aim=Math.max(36,Math.min(684,aim+key*420/rate))
                track.tick(held,log())
              }
              if(!track.frames[k+1])break
              k++
           }
           while(track.notes[next]?.t<=track.frames[k].t)soundOne(track.notes[next++])
           show()
           if(track.done&&k>=track.frames.length-1)finish()
           else if(now-then>=20){paint();then=now}
        }else if(phase==='ready'&&!reduced&&now-then>=79){
           t+=Math.min(.2,(now-then)/1000);paint();then=now
        }
      }
      raf=requestAnimationFrame(loop)
    }
    function reveal(){
       const b=board.getBoundingClientRect()
       if(b.top<52||b.bottom>window.innerHeight)board.scrollIntoView({block:'start',behavior:'instant'})
    }
    function save(type){
       if(!track?.done)return
       let a=document.createElement('a'),i=track.result,url
       a.download='格鲁莫 · '+leaves[i][0]+'.'+type
       if(type==='html'||type==='wav'){
         url=URL.createObjectURL(type==='html'?post(i,controls):wav(track));a.href=url
         if(type==='html')a.download='格鲁莫 · 山里来信 0'+(i+1)+'.html'
       }
       else a.href=card(kit,track).toDataURL('image/png')
       document.body.append(a);a.click();a.remove()
       if(url)setTimeout(()=>URL.revokeObjectURL(url),26000)
    }
    function original(){
       if(!solo()||!track?.done||typeof HushPlayBook==='undefined')return
       let who=HushPlayBook[track.s.place]
       extra.hidden=!extra.hidden
       if(extra.hidden)return
       extra.innerHTML=`<div class="hpTag">${who.name}　 /　${who.place}</div><h2>${who.title}</h2>${who.story.split('\n').map(p=>'<p>'+p+'</p>').join('')}${ctrl('again','陪它再走一趟 →')}`
       extra.focus();extra.scrollIntoView({block:'nearest'})
    }
    root.onclick=e=>{
       const el=e.target.closest('[data-hp]')
       if(!el)return
       const op=el.dataset.hp
       if(op==='sound'){
          want=!want;refreshSound();connect()
          if(want)soundOne({t:0,k:'page',p:452,d:.27,v:.181,pan:0,key:217})
       }
       if(op==='go'){start();reveal();board.focus({preventScroll:true})}
       if(op==='again'){reset();reveal();board.focus({preventScroll:true})}
       if(op==='replay'){start(true);reveal()}
       if(op==='finish'&&phase==='repeat'){hush();finish()}
       if(op==='open'&&incoming){track=incoming.track;controls=incoming.a;incoming=null;start(true);reveal()}
       if(op==='save')save('png')
       if(op==='letter'){
          save('html');const msg=q('.hpSent');msg.hidden=false
          msg.textContent='用浏览器打开这封 HTML 回信，就能重看这一趟路，再送一声回去。'
       }
       if(op==='wav')save('wav')
       if(op==='door')original()
       if(op==='tomorrow'&&track?.done&&typeof window.openHushLetter==='function')window.openHushLetter(track.result)
       if(op.startsWith('leaf')){pull(+op.slice(-1));reveal()}
    }
    function follow(e){
      const rect=board.getBoundingClientRect()
      aim=Math.min(688,Math.max(32,720*(e.clientX-rect.left)/rect.width))
    }
    board.onpointerdown=e=>{
       if((phase!=='ready'&&phase!=='fly')||pointer!==-1||e.button!==0||track?.s.arrive)return
       e.preventDefault();board.setPointerCapture(e.pointerId);pointer=e.pointerId
       board.focus({preventScroll:true});held=true;follow(e);start()
    }
    board.onpointermove=e=>{if(pointer===e.pointerId)follow(e)}
    board.onpointerup=board.onpointercancel=board.onlostpointercapture=e=>{
       if(pointer!==e.pointerId)return
       pointer=-1;held=false
    }
    board.onkeydown=e=>{
       if(!['ArrowLeft','ArrowRight',' ','Enter'].includes(e.key))return
       e.preventDefault()
       if((phase!=='ready'&&phase!=='fly')||track?.s.arrive||e.repeat)return
       if(e.key!=='Enter')held=true
       if(e.key.startsWith('Arrow'))key=e.key==='ArrowLeft'?-1:1
       start()
    }
    board.onkeyup=e=>{
       if(e.key===' ')held=false
       if(e.key.startsWith('Arrow'))key=0
    }
    board.onblur=()=>{if(pointer===-1){held=false;key=0}}
    const vis=()=>{
       lastTime=performance.now()
       if(document.hidden)ac?.suspend().catch(()=>{})
       else if(want&&ac)ac.resume().catch(()=>{})
    }
    document.addEventListener('visibilitychange',vis)
    clean=()=>{
       if(!alive)return
       alive=false;cancelAnimationFrame(raf);document.removeEventListener('visibilitychange',vis)
       ac?.close().catch(()=>{});root.onclick=null
       board.onpointerdown=board.onpointermove=board.onpointerup=board.onpointercancel=board.onlostpointercapture=null
       board.onkeyup=board.onkeydown=board.onblur=null
    }
    refreshSound();shelf();reset()
    const letter=document.getElementById('hpTrip')
    if(solo()&&letter)try{
      const {n,route}=JSON.parse(letter.textContent)
      const candidate=retrace(n,route)
      if(candidate){incoming={track:candidate,a:route};setPhase('mail');show()}
    }catch{}
    lastTime=performance.now();raf=requestAnimationFrame(loop)
 }
 return {html,mount,unmount:()=>clean(),card}
})()

;const HushPlayParcel={"core":"/* 白纸河照相馆 · 菲娅\n   一只眼睛嫌纸片来迟，闭上时另外四只又在看它。\n   镜头架在渡口的木台上。右岸运来两只手，一枚缺了口的纸片。\n   橘红 / 群青 / 深松绿。五个眼圈按照群像右下两上三下定形。 */\nconst LensBlink=(()=>{\n  const pi=Math.PI,tau=pi*2,{sin,cos,hypot}=Math\n  const ink='#231d1b',cream='#ffedc8',ocher='#ff8610',sea='#154881',pine='#186956',vermilion='#d73627',skin='#ff7963'\n  const clamp=t=>Math.min(1,Math.max(0,t)),smooth=x=>{x=clamp(x);return x*x*(3-2*x)}\n  const tween=(x,a,b)=>smooth((x-a)/(b-a))\n  function at(t,A){let i=0;while(i\u003cA.length&&A[i][0]\u003ct)i++;if(i===0)return A[0].slice(1)\n    if(i>=A.length)return A[A.length-1].slice(1)\n    return A[i].slice(1).map((v,j)=>A[i-1][j+1]+(v-A[i-1][j+1])*tween(t,A[i-1][0],A[i][0]))\n  }\n  const range=(t,a,b,c,d)=>tween(t,a,b)*(1-tween(t,c,d))\n  function rng(n){return ()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)}\n  function plate(w,h,fn){\n    const el=document.createElement('canvas');el.width=w*1.5;el.height=h*1.5\n    const c=el.getContext('2d');c.scale(1.5,1.5);c.lineCap='round';c.lineJoin='round';fn(c)\n    return (ctx,x=0,y=0)=>ctx.drawImage(el,x,y,w,h)\n  }\n  function mark(c,x,y,X,Y,color,w){\n    c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=color;c.lineWidth=w;c.stroke()\n  }\n  function oil(c,path,base,dark,light,x,y,w,h,angle,seed=199,pressure=1){\n    const r=rng(seed),u=cos(angle),v=sin(angle)\n    c.save();c.fillStyle=base;c.fill(path);c.clip(path)\n    const area=w*h\n    for(let i=0;i\u003carea*.0021;i++){\n      const a=x+w*r(),b=y+h*r(),l=10+r()*60,dx=u*l+5*r(),dy=v*l-5*r()\n      c.globalAlpha=.095+.35*r()\n      mark(c,a,b,a+dx,b+dy,r()>.55?dark:light,1+r()*6)\n      c.globalAlpha=.25;mark(c,a+2,b,a+dx+1,b+dy,light,1.2)\n    }\n    for(let i=0;i\u003carea*.018*pressure;i++){\n      let a=x+w*r(),b=y+h*r(),l=1.2+r()**2*25,dx=(u+r()*.22-.11)*l,dy=(v+r()*.2-.1)*l\n      c.globalAlpha=.28+r()*.62\n      mark(c,a,b,a+dx,b+dy,r()\u003c.2?dark:r()>.68?light:base,.65+r()*1.45)\n    }\n    for(let i=0;i\u003carea*.042*pressure;i++){\n      const a=x+w*r(),b=y+h*r(),l=r()**2*6+.28\n      c.globalAlpha=.26+r()*.72\n      mark(c,a,b,a+u*l+r()-.5,b+v*l+r()-.5,cream,.4+1.32*r())\n    }\n    c.restore()\n  }\n  function black(c,p,w=4,col=ink){\n    c.save();c.strokeStyle=col;c.lineJoin=c.lineCap='round';c.lineWidth=w;c.stroke(p)\n    c.translate(1.4,-.9);c.setLineDash([8.3,3.2,5,2.1,12,5]);c.lineWidth=w*.45;c.stroke(p)\n    c.translate(-2.9,2.1);c.setLineDash([3.5,4.2,8,3.2]);c.lineWidth=w*.35;c.stroke(p)\n    c.restore()\n  }\n  function ring(x,y,a,b,n=.8){\n    const p=new Path2D()\n    for(let i=0;i\u003c=72;i++){const t=tau*i/72,u=n*(sin(t*15)*.5+cos(9*t)*.34+cos(4*t+1)*.8)\n      p.lineTo(x+(a+u)*cos(t),y+(b+u)*sin(t))}\n    p.closePath();return p\n  }\n  return {brush:{oil,black,mark,rng,ring}}\n})()\n;\n/* 失物坡晚班 · 翻得卷边的凭条和柜台，各用自己的笔触纸层。 */\nconst LostArt=(()=>{\n const {oil,black,mark,ring,rng}=LensBlink.brush,{sin,cos,PI}=Math\n const paper='#fff0ca',deep='#132943',ink='#241d1c',night='#133c62',light='#ffdfa0'\n const C={\n  coral:['#fb7968','#d44c42','#ff9888'],gold:['#fcb52c','#df810f','#ffcd55'],\n  orange:['#fa8512','#db480d','#ffc140'],ice:['#ff941f','#e15119','#ffc339'],\n  chalk:['#ffefc4','#f1ce8e','#fff4cf'],red:['#de3422','#ba201c','#ff6655'],\n  blue:['#17489e','#0e2b5d','#2678b0'],pine:['#1f6652','#123d35','#3c9474'],\n  teal:['#245253','#0e3747','#39807b'],sky:['#89aeaa','#4b8294','#a2c6bd'],\n  navy:['#163862','#0f2548','#385982'],bark:['#734834','#493123','#996443'],\n  wood:['#db9044','#a56430','#f6bf63'],char:['#282422','#1b2027','#473633']\n }\n function plate(w,h,draw,scale=1.5){\n  const el=document.createElement('canvas');el.width=Math.ceil(w*scale);el.height=Math.ceil(h*scale)\n  const c=el.getContext('2d');c.scale(scale,scale);c.lineCap=c.lineJoin='round';draw(c)\n  const put=(g,x=0,y=0,W=w,H=h)=>g.drawImage(el,x,y,W,H)\n  put.canvas=el;return put\n }\n function path(d){return typeof d==='string'?new Path2D(d):d}\n function flat(c,d,fill=ink,size=0,col=ink){const p=path(d);c.fillStyle=fill;c.fill(p);if(size)black(c,p,size,col)}\n function line(c,d,n=3,col=ink){black(c,path(d),n,col)}\n function fill(c,d,key,box,angle=-1.25,seed=41,weight=4,pr=1.15,col=ink){\n   const p=path(d);oil(c,p,...(C[key]||key),...box,angle,seed,pr)\n   if(weight)black(c,p,weight,col)\n   return p\n }\n return {plate,line,flat,fill,C}\n})()\n;\n/* 鹤岚与斯尼。喙尖、信封折线和圆纸花使用同一个接触坐标。 */\nconst BowBird=(()=>{\n const {plate,fill,flat,line}=LostArt,{ring,rng,mark}=LensBlink.brush\n const {sin,cos,PI}=Math,ink='#211e25',whitePig=['#fff4d6','#ccc6aa','#fff9e7'],gold=['#efa723','#d7810e','#ffe955'],bluePig=['#15488b','#11284f','#2d6caa']\n const cream='#fff0cc',cyan='#245e81'\n const clamp=t=>Math.max(0,Math.min(1,t)),sm=t=>{let s=clamp(t);return s*s*(3-2*s)},ease=(a,b,t)=>sm((t-a)/(b-a))\n const stages=(t,arr)=>{\n   let i=0;while(i\u003carr.length-1&&t>arr[i][0])i++\n   if(!i)return arr[0].slice(1)\n   const f=ease(arr[i-1][0],arr[i][0],t)\n   return arr[i].slice(1).map((x,j)=>arr[i-1][j+1]+f*(x-arr[i-1][j+1]))\n }\n function eye(c,x,y,r,dx,dy,closed=0,round=1){\n   c.save();c.translate(x,y);c.scale(1,round)\n   let v=ring(0,0,r,r,r*.027)\n   flat(c,v,cream,Math.min(3.5,r*.135),ink)\n   c.save();c.clip(v)\n   if(closed\u003c.69){\n      const a=Math.max(1,Math.hypot(dx,dy))\n      c.translate(dx/a*r*.63,dy/a*r*.62)\n      flat(c,ring(0,0,r*.337,r*.38*(1-.9*closed),r*.024),ink)\n   }else{\n      c.scale(r/10,r/10);line(c,'M-6 0Q-1 7 6 -1',1.8,ink)\n   }\n   c.restore();c.restore()\n }\n return {ease,stages,eye}\n})()\n;\n/* 半拍码头的声音。从桩上敲出一声，让对岸迟半拍应一声。 */\nconst TideEar=(()=>{\n const rate=48000,T=2*Math.PI,{sin,cos,exp,PI,min,max}=Math\n const v=(s=599)=>()=>(((s=Math.imul(1664525,s)+1013904223)|0)/2147483648)\n function one(kind,hz,d=1,key=201){\n   const a=new Float32Array(Math.floor(rate*d)),rand=v(key)\n   let x=0,b=0,r=0,phase=0,q=0,low=0,mid=0,bright=0,weight=0\n   for(let j=0;j\u003ca.length;j++){\n     let t=j/rate,f=t/d,tail=min(1,(1-f)*11),z=rand()\n     low+=.049*(z-low);mid+=.19*(z-mid);bright+=.54*(z-bright)\n     let l=mid-low,h=bright-mid\n     const H=T*hz*t\n     const hit=(p,delay=0)=>max(0,min(1,1200*(t-delay)))*exp(-p*max(0,t-delay))\n     switch(kind){\n       case 'pier':case 'bone':case 'echo':{\n          let hard=kind==='bone',air=kind==='echo'\n          x=hit(hard?12:17)*(sin(H)+.32*sin(H*2.03)+.21*sin(H*(hard?3.1:3.78)))+.34*hit(32)*sin(H*.53)\n          x+=hit(68)*(hard?.95*h:.75*l+.8*low)+.14*hit(8)*sin(H*1.475)\n          if(air){q+=.09*(x-q);x=q*1.45}\n          break\n       }\n       case 'trill':\n          phase+=T*hz*(1-.16*cos(f*PI*1.5)+.012*sin(t*153)+.088*sin(f*PI)+.003*rand())/rate\n          x=(sin(phase)+.16*sin(phase*2)+.038*sin(phase*3)+.2*l)*sin(PI*f)**1.15*(.84+.16*cos(49*t));break\n       case 'pop':\n          phase+=T*hz*(.58+.65*(1-exp(-t*54))+.11*f)/rate\n          x=hit(5/d)*(1-exp(-t*967))*(sin(phase)+.17*sin(phase*2)+.6*low);break\n       case 'spring':\n          phase+=T*hz*(1.18-.37*f+.027*sin(103*t)*exp(-4*t))/rate\n          x=hit(4.7/d)*(sin(phase)+.42*sin(phase*2.08)+.19*sin(phase*3.1))+.74*l*hit(123)\n          break\n       case 'hull':\n          phase+=T*hz*(1-.29*f+.014*sin(23*t))/rate\n          x=sin(PI*f)**1.3*(.48*sin(phase)+.14*sin(phase*1.469)+4*low);break\n       case 'page':\n          x=sin(f*PI)**1.55*(1+.32*sin(t*94)+.27*sin(t*233))*(l*1.6+.41*h+.35*low)\n          break\n       case 'splash':case 'slip':{\n          b+=.013*(low-b)\n          if(rand()>.985){r=hz*(.9+rand()*.47);weight=1}\n          weight*=.988;phase+=T*r/rate\n          x=(kind==='slip'?sin(f*PI)**.74:hit(5/d)*(1-exp(-763*t)))*(2.98*(low-b)+.43*l+.148*h+.096*sin(phase)*weight+1.67*b)\n          break\n       }\n       case 'dip':\n          phase+=T*hz*(1.06-.36*f+.11*sin(t*42))/rate\n          x=hit(4/d)*(sin(phase)+2*low+.27*sin(phase*2));break\n     }\n     a[j]=x*tail\n   }\n   return a\n }\n return {rate,one}\n})()\n;\n/* 两只鸟的比例来自群像。坐标从两脚之间量起，抬纸时喙尖就是纸边。 */\nconst HushInk=(()=>{\n const {plate,line,flat,fill}=LostArt\n const {mark,rng,ring}=LensBlink.brush\n const {eye,ease:E}=BowBird\n const {sin,cos,PI,min,max,hypot}=Math\n const ink='#1d1b23',sapphire=['#163d82','#0c2860','#2554a0'],grain=['#1b468e','#142654','#376aa9']\n const saffron=['#ffbf0f','#f39b05','#ffe162'],beak=['#f5af1b','#dc7409','#ffde5c']\n const red=['#f15031','#c1331e','#ff7646']\n const closedA=265,closedB=143\n const rotate=(x,y,a)=>[x*cos(a)-y*sin(a),x*sin(a)+y*cos(a)]\n const anatomy={blue:[closedA,75,165,190,52],yellow:[closedB,44,73,83,32]}\n function spot(name,x,y,h,pose={}){\n   const [H,hip,x1,dy]=anatomy[name]\n   const {turn=1,tilt=0,sink=0}=pose\n   const [a,b]=rotate(x1,-dy,tilt)\n   return [x+a*h/H*turn,y+(b-hip+sink)*h/H]\n }\n // Fix either end of a paper at a world-space grip, deriving the shoulder and both toes.\n function grip(name,x,y,h,gx,gy,sink=0){\n    const [H,hip,dx,dy]=anatomy[name],turn=gx\u003cx?-1:1\n    const angle=Math.atan2(dy,dx)+Math.asin(max(-.993,min(.993,((gy-y)*H/h+hip-sink)/hypot(dx,dy))))\n    return {x:gx-(dx*cos(angle)+dy*sin(angle))*h/H*turn,tilt:angle,turn,sink}\n }\n function bluePlumage(c){\n   c.translate(96,279)\n   const d='M-87 -48 Q-57 -88 -42 -131 Q-14 -197 28 -238 Q56 -269 80 -261 Q99 -252 92 -228 C66 -195 66 -137 33 -92 Q23 -77 -1 -68 L7 -82 L-23 -61 L-16 -73 L-44 -57 L-29 -72 L-67 -41 L-57 -56 L-80 -38 L-69 -57 Z'\n   const edge=fill(c,d,sapphire,[-90,-269,191,243],-1.08,417,2.2,1.69,ink)\n   const r=rng(127)\n   c.save();c.clip(edge)\n   for(let i=0;i\u003c369;i++){\n     const x=r()*199-92,y=r()*223-263,w=2+r()*23\n     mark(c,x,y,x+w*(.36+.54*r()),y-w*(.83+.8*r()),['#d2e0c58b','#0a1a44cf','#f8dcac88','#3b71bfc7'][i%4],.56+r()*1.69)\n   }\n   for(let i=0;i\u003c62;i++){\n     const u=i*.41,x=39+sin(u)*44,y=-64-i*3\n     mark(c,x,y,x+6,y-11-i*.25,'#224eaa99',2.1)\n   }\n   c.restore()\n   line(c,'M-85 -48 C-58 -78 -32 -153 -7 -195 Q33 -251 62 -258',1.94,ink)\n   line(c,'M-33 -76 Q34 -108 51 -168',2.1,'#061d42')\n   for(let i=0;i\u003c49;i++){\n      const x=-68+152*r(),y=-i*3-59+12*r()\n      if(x\u003c-70+.59*(-y-56)||x>10+.54*(-y-56))continue\n      mark(c,x,y,x+11,y-18,'#e5deba82',1.4)\n   }\n }\n function flap(c){\n   c.translate(101,224)\n   const d='M27 -199 C-4 -199 -25 -139 -75 -83 Q-40 -87 -11 -115 C21 -145 34 -177 27 -199Z'\n   const p=fill(c,d,['#16367c','#0d2760','#234898'],[-89,-211,131,157],-.99,603,0,1.59)\n   line(c,'M25 -193Q13 -131 -72 -84 Q-45 -116 -19 -159',2.62,'#0e1d3b')\n   const r=rng(448)\n   c.save();c.clip(p)\n   for(let i=0;i\u003c130;i++){\n     const x=r()*117-76,y=-87-r()*114\n     mark(c,x,y,x+7+r()*10,y-r()*21,['#274a95','#e6e4d58c','#031839ab'][i%3],.68+r()*1.7)\n   }\n   c.restore()\n }\n function yellowPlumage(c){\n   c.translate(85,151)\n   const d='M-75 -25L-44 -49Q-22 -75 -5 -117Q10 -146 30 -142Q50 -140 46 -122Q35 -93 31 -33L21 -38L16 -30L10 -39L4 -31L-3 -38L-11 -29L-18 -37L-26 -29L-26 -41L-45 -29L-39 -41L-62 -27L-50 -42Z'\n   const p=fill(c,d,saffron,[-79,-151,133,136],-1.13,308,0,1.38)\n   const r=rng(2516)\n   for(let i=0;i\u003c118;i++){\n      let x=-74+112*r()\n      const y=-29-r()*8\n      mark(c,x,y,Math.min(30,x+19-.14*x),y-14-r()*8,r()>.31?'#ffbd09':'#ffd43f',1.9+r()*1.3)\n   }\n   c.save();c.clip(p)\n   for(let j=0;j\u003c134;j++){\n      const y=-143+r()*112,x=-73+r()*115\n      mark(c,x,y,x-12*r(),y+25*r(),r()>.39?'#fff4c899':'#ec82155c',.58+r()*1.17)\n   }\n   c.restore()\n }\n function waxStone(c){\n    c.translate(67,66)\n    const p=fill(c,ring(0,0,58,56,1.65),grain,[-64,-63,131,131],-.68,275,4.37,1.56,'#171b34')\n    c.save();c.clip(p)\n    const r=rng(671)\n    for(let i=0;i\u003c138;i++){\n       const x=-58+r()*115,y=-54+r()*106,w=2+r()*14\n       mark(c,x,y,x+w*.58,y-w,i%3?'#111a4288':'#e0debe86',.78+r()*1.81)\n    }\n    mark(c,-35,-19,-19,-36,'#f3d995',5.69);mark(c,-41,-11,-37,-16,'#ffe6ae',3.32)\n    c.restore()\n }\n function make(){\n   const plum=plate(211,274,bluePlumage,2.6),gold=plate(146,157,yellowPlumage,3)\n   const wing=plate(151,165,flap,2.4),stone=plate(134,134,waxStone,3.35)\n   const upper=plate(112,63,c=>{\n     c.translate(-69,281)\n     const p='M79 -256Q116 -264 165 -265 L87 -240Z'\n     fill(c,p,beak,[72,-273,105,49],-.17,244,2.7,1.39,ink)\n     mark(c,94,-255,128,-261,'#fff3b9',1.54)\n   },3.1)\n   const lower=plate(112,66,c=>{\n     c.translate(-69,280)\n     fill(c,'M85 -239L165 -265Q122 -246 87 -226Z',beak,[82,-272,96,57],-.34,897,2.6,1.47,ink)\n   },3.1)\n   function legs(c,pose,big){\n      const {leg=0,raise=0,sink=0,toe=0,back=0}=pose\n      const {left=[0,0,0],right=[0,0,0]}=pose\n      for(const d of [-1,1]){\n         const [sx,up,roll]=d\u003c0?left:right\n         const hip=big?75:44,w=big?5.5:3.93,ax=(big?17:12)*d-(big?1:4)\n         const x=ax+(big?d*3:0)+sx+(leg*d),yy=-up-raise*(d>0?1:0)-toe\n         const [A,B]=rotate(ax,-(big?14:11),pose.tilt||0)\n         const bx=(A+x)*.5-3-.26*up\n         const by=(-hip+sink+yy)*.51\n         const shape=`M${A+back} ${-hip+sink+B}L${bx} ${by}L${x} ${yy}`\n         line(c,shape,w,ink)\n         c.save();c.translate(x,yy);c.rotate(roll)\n         line(c,big?'M-12 2L-1 -2L19 3M-1 -2L10 7':'M-3 0H14M0 0L8 4',w*.94,ink)\n         c.restore()\n      }\n   }\n   function body(c,x,y,height,pose,big){\n     const {t=0,dx=1,dy=0,blink=0,turn=1,tilt=0,open=0,sink=0,fan=0}=pose\n     const H=big?265:143,hip=big?75:44,r=height/H\n     const u=rng((big?516:114)+Math.floor(t*7)%6)\n     c.save();c.translate(x,y);c.scale(r*turn,r)\n     legs(c,pose,big)\n     c.translate(0,-hip+sink);c.rotate(tilt);c.translate(0,hip)\n     const [gx,gy]=rotate(turn*dx,dy,-tilt)\n     if(big){\n        c.save();c.translate(86,-239);c.rotate(.68*open);lower(c,-17,-41);c.restore()\n        upper(c,69,-281)\n        plum(c,-96,-279)\n        c.save();c.translate(22,-189);c.rotate(fan*.85);wing(c,-123,-35);c.restore()\n        for(let j=0;j\u003c142;j++){\n          const h=u()*143+82,a=-22+.694*(h-100)+(u()-.6)*(h\u003c188?47:33)\n          if(a>77)continue\n          mark(c,a,-h,a+3+u()*7,-h-6-u()*9,j%4?'#f7dba382':'#071541ba',.77+u()*1.11)\n        }\n        eye(c,68,-241,12.1,gx,gy,blink,1.024)\n     }else{\n        flat(c,'M32 -128L73 -127L40 -118Z','#fdaf1b',2.4,ink)\n        c.save();c.translate(40,-119);c.rotate(open*.66);flat(c,'M-7 6L33 -8L2 -1Z','#fdaf1b',2.3,ink);c.restore()\n        gold(c,-85,-151)\n        for(let j=0;j\u003c56;j++){\n          const h=u()*65+43,a=u()*33+18-(105-h)*.62\n          mark(c,a,-h,a-4*u(),-h+6*u(),j%3?'#fff3cdb3':'#d876158f',.68+u()*.96)\n        }\n        eye(c,27,-125,10.35,gx,gy,blink,1.04)\n     }\n     c.restore()\n     return spot(big?'blue':'yellow',x,y,height,pose)\n   }\n   function seed(c,x,y,r,crack=0,t=0,tilt=0,gap=0){\n     c.save();c.translate(x,y);c.rotate(tilt);c.scale(r/58,r/58)\n     stone(c,-67,-66)\n     if(r>12){\n        const u=rng(473+Math.floor(t*9)%7)\n        for(let i=0;i\u003c32;i++){\n            const a=(u()-.5)*68,b=(u()-.5)*57\n            mark(c,a,b,a+u()*9,b-u()*12,i%3?'#0915399d':'#d0e6df8a',1+rng(i)())\n        }\n     }\n     if(crack>0){\n        const p=[[-52,-24],[-38,-22],[-29,-15],[-20,-19],[-5,-2],[13,1],[24,-4],[42,10],[54,8]]\n        const v=crack*(p.length-1)\n        const list=p.slice(0,Math.floor(v)+1)\n        if(v\u003cp.length-1){\n          const [x,y]=list.at(-1),[a,b]=p[list.length]\n          list.push([x+(a-x)*(v%1),y+(b-y)*(v%1)])\n        }\n        const d='M'+list.map(j=>j.join(' ')).join('L')\n        line(c,d,5.37,'#0e1222')\n        line(c,d,2.14,'#ffedbd')\n        if(crack>.55){line(c,'M-5 -2L-4 11L-13 20',3,'#161528');line(c,'M-5 -2L-4 11L-13 20',1.3,'#f5cf92')}\n        if(gap>.001){\n           const f=list.map(([x,y])=>[x,y+gap*10*sin(PI*(x+52)/106)])\n           flat(c,d+'L'+f.reverse().map(j=>j.join(' ')).join('L')+'Z','#211727',2,ink)\n        }\n     }\n     c.restore()\n   }\n   return {blue:(c,x,y,h,p={})=>body(c,x,y,h,p,true),yellow:(c,x,y,h,p={})=>body(c,x,y,h,p,false),seed}\n }\n return {make,spot,grip,rotate,ink,red,sapphire}\n})()\n\n;\n/* 没睡的山。蓝粒落在哪儿、落得有多重，取决于本次实际的飞行。\n   位置和发声时刻在同一条 120 Hz 的时间线上，可反复重演。 */\nconst HushPlayScore=(()=>{\n const {abs,max,min,round,hypot}=Math\n const clamp=(x,a,b)=>max(a,min(b,x))\n const rate=120,dt=1/rate,radius=25,bed=681,start=[316,110],span=132\n const rails=[[-10,264,347,340],[393,490,735,415]]\n const rests=['苔藓','屋顶','河面']\n const residents=[[7,'伊芙','省下的一口气'],[26,'奈特','多出来的一只眼'],[12,'汐亚','水开了']]\n // Index = 2 * landing + whether the shell opened.\n const leaves=[\n  ['把晚安说长一点','伊芙把左耳留给「晚」，右耳留给「安」。蓝粒轻轻落在中间，没响。','她把两只耳朵分得远了一点。送信的露米，又陪她站了一会儿。'],\n  ['少了一个署名','左耳收下鸟鸣的开头，右耳收下结尾。伊芙把两边凑近，听见中间夹着一个极小的嗝。','她把信寄回山上。打嗝的那一位，也得签个名。'],\n  ['星星也有床了','蓝粒安安静静地躺在纸窝里。旁边还空着一点。','奈特试着合上了最后一只眼睛。星星落在空位上。他们一起睡到了天亮。'],\n  ['留一只值班','屋瓦啾了一声。奈特留一只眼睛守着星星，其余六只都往檐下找鸟。','又一声。最后一只也忍不住去看了。头顶上忽然重了一点。'],\n  ['慢一点的船','汐亚把没摔响的蓝粒，装进一只大泡泡。岸边的小船都在等她开口。','她闭上嘴，游过第一个弯。再回头，那几只船还在慢慢地跟着。'],\n  ['捎回山上','一声鸟鸣钻进鳞片。汐亚翻了个身，河面冒出一长串啾啾叫的泡泡。','还剩一个。她贴着水面，把它轻轻吹回了山上。']\n ]\n const duration=5.65\n function init(){\n   return {x:start[0],y:start[1],vx:0,vy:0,t:0,a:0,crack:0,held:true,drift:0,rail:-1,arrive:0,place:-1,split:false}\n }\n function roll(){\n   const s=init(),frames=[{...s}],notes=[],contacts=[]\n   let weight=0,nextPaper=0,motion=0,index=-1,ready=false\n   function note(t,k,p,d,v,pan=0){\n     notes.push({t,k,p,d,v,pan:clamp(pan,-.84,.84),key:2047+round(t*96)})\n   }\n   function touch(i,x,y,power){\n     const pan=x/360-1,t=s.t\n     contacts.push({t,x,y,i,power})\n     if(i===0){\n       note(t,'dip',186,.24,.135*power,pan)\n       note(t+.014,'page',491,.21,.18*power,pan)\n     }else{\n       note(t,'pier',291+55*pan,.39,.16*power,pan)\n       note(t+.081,'echo',268,.41,.043*power,-pan)\n     }\n   }\n   function ending(j){\n     const pan=s.x/360-1,t=s.t,v=t+.76\n     let loud=.28+min(1,weight/500)*.72\n     if(s.place===0)touch(0,s.x,bed,loud)\n     if(s.place===1)touch(1,s.x,bed,loud)\n     if(s.place===2){\n       contacts.push({t,x:s.x,y:bed,i:2,power:loud})\n       note(t,'splash',681,.48,.25*loud,pan)\n       note(t+.03,'pop',349,.21,.14*loud,pan)\n     }\n     if(s.split){\n       note(t+.035,'bone',1050,.15,.096,pan)\n       note(t+.085,'trill',1233,.26,.115,pan)\n       note(t+.304,'trill',1571,.17,.092,pan)\n     }\n     const rustle=(when,pan)=>note(v+when,'page',460,.38,.093,pan)\n     if(j===0){rustle(.42,-.35);rustle(2.14,.4)}\n     if(j===1){\n       note(v+.19,'trill',1241,.31,.064,-.58)\n       note(v+.76,'trill',1563,.205,.052,.6)\n       rustle(1.52,0)\n       note(v+2.42,'spring',479,.147,.102)\n       rustle(2.62,.22)\n     }\n     if(j===2){\n       rustle(2.19,.36)\n       note(v+2.49,'dip',148,.248,.085,.48)\n       note(v+2.52,'page',396,.29,.096,.48)\n     }\n     if(j===3){\n       note(v+1.67,'trill',1233,.26,.12,.55)\n       note(v+1.90,'trill',1571,.17,.1,.5)\n       note(v+2.65,'dip',127,.245,.188)\n       note(v+2.7,'echo',226,.5,.062)\n     }\n     if(j===4){\n       note(v+.38,'slip',630,.86,.105,-.17)\n       note(v+2.02,'slip',567,1.28,.085,.36)\n       note(v+3.55,'slip',502,.95,.074,.05)\n     }\n     if(j===5){\n       note(v+.3,'slip',610,1.63,.125,.17)\n       ;[.86,1.29,1.78,2.23].forEach((u,k)=>{\n         note(v+u,'pop',490+87*k,.153,.131,.6-.21*k)\n         note(v+u+.027,'trill',[1158,1384,1463,1678][k],.177,.075,.6-.21*k)\n       })\n       note(v+3.35,'slip',866,.43,.074,-.4)\n     }\n     notes.sort((a,b)=>a.t-b.t)\n   }\n   // The red paper sails in front of both branches. When released it folds\n   // away, letting the seed roll along any branch it reaches from above.\n   function tick(hold,target){\n     if(ready)return\n     s.t=frames.length*dt\n     if(!s.arrive){\n       if(hold!==s.held||frames.length===1){\n         if(s.t>=nextPaper){note(s.t,'page',607,.205,.115,s.x/360-1);nextPaper=s.t+.23}\n         s.held=hold\n       }\n       const x0=s.x,y0=s.y\n       s.drift=clamp(s.drift+dt*(hold?-11:5.5),0,1)\n       if(hold){\n         const wanted=clamp((clamp(target,48,672)-s.x)*8,-488,488)\n         s.vx+=(wanted-s.vx)*dt*13\n         s.vy+=(99-s.vy)*dt*12\n       }else{\n         s.vy=min(563,s.vy+dt*620)\n         s.vx*=.999\n       }\n       s.x+=s.vx*dt;s.y+=s.vy*dt\n       if(s.x\u003c29||s.x>691){s.x=clamp(s.x,29,691);s.vx*=-.42}\n       s.rail=-1\n       if(!hold)for(let i=0;i\u003c2;i++){\n         const [x,y,X,Y]=rails[i],slope=(Y-y)/(X-x),l=hypot(1,slope)\n         const dy=X0=>y+(X0-x)*slope-radius*l\n         const contact=s.x-radius*slope/l\n         if(contact\u003cx||contact>X||s.vy\u003c=s.vx*slope||y0>dy(x0)+.21||s.y\u003cdy(s.x))continue\n         const un=(s.vy-slope*s.vx)/l,ut=(s.vx+slope*s.vy)/l\n         let vn=un>(i?62:74)?-un*(i?.335:.147):0\n         let vt=ut*(vn?.93:.998)\n         if(un>72){\n           touch(i,contact,dy(s.x)+radius/l,min(1,un/385))\n           s.crack=min(.88,s.crack+un*.00078)\n         }\n         s.y=dy(s.x)\n         s.vx=(vt-vn*slope)/l;s.vy=(vt*slope+vn)/l\n         if(!vn)s.rail=i\n       }\n       motion+=(s.rail>=0?(s.x-x0)/radius:(s.x-x0)*.0051)\n       s.a=motion\n       if(s.y>=bed-radius){\n         weight=abs(s.vy)+abs(s.vx)*.13\n         s.y=bed-radius;s.place=clamp(Math.floor(s.x/240),0,2)\n         s.split=weight>[260,219,238][s.place]\n         s.crack=s.split?1:min(.89,s.crack)\n         s.arrive=s.t;index=s.place*2+Number(s.split)\n         ending(index)\n       }\n     }else if(s.t>=s.arrive+.76+duration)ready=true\n     frames.push({...s})\n   }\n   return {s,frames,contacts,notes,tick,get done(){return ready},get result(){return index}}\n }\n const render=n=>TideEar.one(n.k,n.p,n.d,n.key)\n function wav(track){\n   // Identical cues, including paper rustles and actual impact locations.\n   const sr=48000,n=Math.ceil((track.s.t+.16)*sr)\n   const samples=[new Float32Array(n),new Float32Array(n)]\n   for(const e of track.notes){\n     const w=render(e),start=round(e.t*sr)\n     for(let j=0;j\u003c2;j++){\n       const channel=samples[j],amp=e.v*Math.sqrt(.5*(1+(j?e.pan:-e.pan)))\n       for(let i=0;i\u003cw.length&&i+start\u003cn;i++)channel[i+start]+=w[i]*amp\n     }\n   }\n   const bytes=new Uint8Array(44+n*4),v=new DataView(bytes.buffer)\n   const text=(p,s)=>[...s].forEach((x,i)=>bytes[p+i]=x.charCodeAt(0))\n   const word=(p,i)=>v.setUint16(p,i,true),long=(p,i)=>v.setUint32(p,i,true)\n   text(0,'RIFF');long(4,n*4+36);text(8,'WAVEfmt ');long(16,16)\n   word(20,1);word(22,2);long(24,sr);long(28,sr*4);word(32,4);word(34,16)\n   text(36,'data');long(40,n*4)\n   for(let i=0;i\u003cn;i++)for(let j=0;j\u003c2;j++)v.setInt16(44+4*i+2*j,round(32767*clamp(samples[j][i]*1.8,-1,1)),true)\n   return new Blob([bytes],{type:'audio/wav'})\n }\n return {init,roll,render,wav,rate,radius,start,bed,rails,span,rests,residents,leaves,duration}\n})()\n\n;\n/* 纵断面。纸上两只喙夹住纸窝的边，纸从两条树枝前面过。\n   三个住处始终从左到右，表面接点与滚动模型共用。 */\nconst HushPlayArt=(()=>{\n const {plate,line,flat,fill}=LostArt,{mark,rng,ring}=LensBlink.brush\n const {sin,cos,PI,max,min,hypot,abs}=Math,{ease:E,eye}=BowBird\n const {start,bed,rails,radius,span}=HushPlayScore\n const dark='#251c26',milk='#ffedc7',red='#d03a24',ash='#243152',jade='#184f4e'\n const plum=['#ac8ab0','#664c80','#dbb0c0'],pine=['#196d56','#113e44','#489965']\n const soot=['#272120','#181d28','#493535'],cloud=['#ffe7bb','#efb577','#fff3cd']\n const leaf=['#aaa747','#607333','#ebcc69'],wood=['#953e28','#642e23','#cb6538']\n const blue=['#276881','#193651','#3a968b']\n const blink=(t,a,d=.164)=>E(a,a+d*.42,t)*(1-E(a+d*.57,a+d,t))\n function field(c,pal,seed=163,weight=.56){\n   const p=new Path2D();p.rect(-5,-5,733,856)\n   fill(c,p,pal,[-5,-8,738,858],-.51,seed,0,weight)\n }\n // Broken chalk lip on distant mountain ridges.\n function ridge(c,s,y,amplitude,colors,end=855){\n   const r=rng(s),p=new Path2D(),above=[]\n   p.moveTo(-6,end)\n   for(let x=-6;x\u003c744;x+=5){\n     const yy=y+amplitude*(.62*sin(x/124+s)+.32*cos(x/36+s)+.13*sin((x+s)/17))+(r()-.5)*13\n     p.lineTo(x,yy);above.push([x,yy])\n   }\n   p.lineTo(743,end);p.closePath()\n   fill(c,p,colors,[-5,y-amplitude-16,745,end-y+amplitude+20],-.84,s,0,.84)\n   for(const [x,y] of above){\n     mark(c,x-5,y+7,x+r()*12,y-r()*7,colors[r()\u003c.25?1:0],r()*9+1)\n   }\n }\n function paperSky(c){\n   field(c,cloud,129,.59)\n   const r=rng(7003)\n   for(let i=0;i\u003c24;i++){\n     let x=r()*800-70,y=63+r()*357\n     for(let j=0;j\u003c5;j++){\n       mark(c,x+r()*48,y+r()*12,x+36+r()*83,y+r()*11-6,'#fff6d699',2+r()*4)\n     }\n   }\n }\n function sunlight(c,x,y,r){\n   fill(c,ring(x,y,r,r*.99,2.5),['#f77b50','#d24130','#fbaa64'],[x-r-3,y-r-3,2*r+7,2*r+8],-.78,163,0,1.2)\n }\n function pineWood(c,x,y,h,base=jade,light='#43856b',seed=14){\n   const r=rng(seed)\n   mark(c,x,y,x+2,y-h,base,h*.046)\n   for(let k=0;k\u003c34;k++){\n     const f=r()*.94+.035,w=h*.321*f*(.48+r()*.65)\n     let v=y-h+f*h*.78,s=k%2?-1:1\n     mark(c,x+s*w,v+w*(.4+r()*.4),x+1,v-w*.3,base,h*(.041+r()*.038))\n     if(k%4===2)mark(c,x+s*w,v+w*.76,x+s*w*.46,v+w*.1,light,h*.024)\n   }\n }\n function branch(c,i){\n   const [x,y,X,Y]=rails[i],sg=i?-1:1\n   c.save();c.translate(i?X:x,i?Y:y);c.scale(sg,1)\n   const run=X-x,fall=sg*(Y-y),slope=fall/run\n   const p=`M-7 -12 L81 ${80*slope-4} Q${run*.66} ${fall*.7} ${run-2} ${fall} Q${run+10} ${fall+12} ${run-6} ${fall+19} L${run-39} ${fall+20} Q105 57 -23 96 Z`\n   fill(c,p,['#7a452f','#412435','#bb6830'],[-12,-10,run+30,141],.13,726+i,4,.96)\n   const r=rng(976-i)\n   for(let j=0;j\u003c42;j++){\n      let a=r()*(run-56),b=a*slope+8+r()*(47-40*a/run),len=14+r()*31\n      mark(c,a,b,a+len,b+len*(slope-.063)+r()*4,j%3?'#2e1627a1':'#ffce7894',1+r()*2.4)\n   }\n   if(!i){\n     const tuft=new Path2D();tuft.moveTo(-6,-2)\n     for(let j=0;j\u003crun;j+=6)tuft.lineTo(j,slope*j-r()*11+3)\n     for(let j=run;j>=0;j-=5)tuft.lineTo(j,slope*j+8+12*sin(j/37)**2+r()*9)\n     tuft.closePath()\n     fill(c,tuft,leaf,[-7,-12,run+12,fall+37],-.82,718,2,.96,'#43502e')\n     for(let j=0;j\u003c95;j++){\n       const a=r()*(run-16),b=a*slope\n       mark(c,a,b+r()*11,a+3+r()*6,b-2-r()*13,j%2?'#8e9832':'#f1ca58',r()*3+1)\n     }\n   }else{\n      line(c,`M32 ${32*slope+7}Q143 ${158*slope+8} ${run-4} ${fall+4}`,4,'#d99859')\n      for(const a of [85,249]){\n        flat(c,ring(a,a*slope+14,6,5,.65),'#312026',2)\n        line(c,ring(a,a*slope+14,18,8,.54),1.9,'#432326')\n      }\n   }\n   c.restore()\n }\n function perch(c,x,y,flip){\n   c.save();c.translate(x,y);c.scale(flip,1)\n   fill(c,'M-182 -28 Q-91 -10 -47 -4 Q12 1 82 1 L74 21 Q-65 36 -174 98Z','bark',[-184,-24,280,124],-.1,635,3.8)\n   const r=rng(flip+100)\n   for(let j=0;j\u003c37;j++){\n     const a=-156+r()*184,b=(r()-.2)*(28-a*.08)\n     mark(c,a,b,a+14+r()*42,b+4*r(),j%3?'#28182aba':'#e89d53c0',1+3*r())\n   }\n   line(c,'M-147 -16 Q-63 4 5 1L81 0',4.3,'#2b1a24')\n   c.restore()\n }\n function spray(c,x,y,scale=1,flip=1,hue=pine){\n   c.save();c.translate(x,y);c.scale(scale*flip,scale)\n   for(let i=0;i\u003c4;i++){\n     c.save();c.rotate(-.52+i*.478)\n     const h=[80,129,111,79][i]\n     fill(c,`M0 0Q-35 -43 5 -${h}Q30 -51 0 0Z`,hue,[-17,-h,40,h],-1.33,717+i,2.5,.96)\n     mark(c,-1,-8,2,-h*.78,'#f8dda599',2.25)\n     c.restore()\n   }\n   c.restore()\n }\n function landscape(c){\n   paperSky(c)\n   sunlight(c,580,137,98)\n   ridge(c,78,342,68,['#ecc092','#cd8f7c','#fee7ac'],497)\n   ridge(c,93,402,79,['#be8790','#975a6d','#e6b7a3'],556)\n   ridge(c,118,485,52,['#705778','#392a52','#ba7e84'],628)\n   const r=rng(489)\n   for(let i=0;i\u003c35;i++){\n     let x=r()*720\n     pineWood(c,x,645+51*sin(x/122),58+126*r(),'#314263','#675673',i+10)\n   }\n   ridge(c,133,575,56,['#2a4160','#102740','#3c6a6d'])\n   for(let i=0;i\u003c26;i++){\n     let x=r()*720\n     pineWood(c,x,733+43*sin(x/72),95+110*r(),gdeep,'#397367',i+26)\n   }\n   ridge(c,121,636,38,['#134542','#0b2131','#266252'])\n   // Two sloping crooks grow from the same trunks as the beaks' perches.\n   fill(c,'M-7 -9 L33 -4 Q13 100 37 203 Q30 334 -10 472Z','bark',[-10,-6,52,487],1.51,803,4)\n   fill(c,'M738 -6L674 -7Q659 205 615 333Q685 238 694 129L714 516L749 556Z','bark',[611,-6,138,572],-1.33,433,4.2)\n   branch(c,0);branch(c,1)\n   spray(c,18,255,.43);spray(c,701,426,.55,-1)\n   // Small yellow bird is at the end of a long side branch.\n   c.save();c.translate(572,189)\n   fill(c,'M-192 2 Q-16 -2 181 -21 L180 56 Q28 5 -186 24Z','bark',[-194,-25,406,91],-.12,884,4)\n   line(c,'M-184 12Q-17 5 175 28',3,'#351d25')\n   c.restore()\n   perch(c,84,192,1)\n   spray(c,699,165,.71,-1);spray(c,660,26,.68,1)\n   spray(c,25,61,.62)\n   for(let i=0;i\u003c8;i++){\n     const x=r()*710,y=560+r()*91\n     mark(c,x,y,x+2,y-5,'#fec65ca2',4.4)\n   }\n   // One destination per third. The lip is shared with the collision solver.\n   fill(c,'M-10 689 L243 684 L255 845 H-8Z',['#316445','#113636','#709342'],[-12,676,274,185],-.66,672,3)\n   fill(c,'M232 680 L482 679 L490 858L224 848Z','bark',[226,673,261,182],1.33,723,4)\n   fill(c,'M465 692 L722 687 L741 851L467 849Z',blue,[461,677,273,182],-.13,553,2.8)\n   for(let i=0;i\u003c3;i++){\n     let x=120+240*i\n     flat(c,`M${x-88} 855 C${x-98} 659 ${x+95} 660 ${x+89} 851Z`,[gdeep,'#38222c','#123851'][i],2.7)\n   }\n   for(let j=0;j\u003c47;j++){\n     const x=484+r()*214,y=688+r()*132\n     if(y>716&&x>512&&x\u003c681)continue\n     mark(c,x,y,x+7+r()*37,y-r()*4,'#91cdbbd4',1.7+r()*3.4)\n   }\n   fill(c,'M-9 685 Q30 662 68 679 Q117 666 166 680 Q211 673 243 681 L243 701 L197 702 Q170 712 142 706 L81 714 Q63 727 8 719 L-10 701Z',leaf,[-11,655,268,74],-.76,862,2.4)\n   fill(c,'M239 680 Q286 675 325 682 Q403 683 478 677 L485 702 Q402 712 239 701Z','wood',[236,674,260,49],-.06,970,3.6)\n   for(const a of [256,452])flat(c,ring(a,692,4,4,.37),'#361e29')\n   line(c,'M473 685Q498 677 527 683T585 682T659 681T735 679',6,'#9cd4c6')\n   for(let j=0;j\u003c33;j++){\n     const a=10+r()*222,b=683+r()*9\n     mark(c,a,b,a+4+r()*6,b-10-r()*10,j%4?'#95ac3c':'#e9cc6b',2+r()*3.3)\n   }\n }\n const gdeep='#102e38'\n function make(){\n   const ink=HushInk.make()\n   const left=HushInk.grip('blue',47,192,186,start[0]-span/2,start[1])\n   const right=HushInk.grip('yellow',550,190,108,start[0]+span/2,start[1])\n   const mountain=plate(720,840,landscape)\n   const origami=plate(168,66,c=>{\n     c.translate(84,7)\n     fill(c,'M-66 1 Q-29 31 0 26Q35 27 66 0Q49 39 7 45Q-33 49 -66 1Z',HushInk.red,[-72,-2,147,53],-.2,665,3.5)\n     line(c,'M-50 18Q-16 41 26 31',2.3,'#ff9b66')\n   },2)\n   function birds(c,t,s){\n     let flight=s.t,drop=E(0,.25,flight)*(1-.7*E(.42,.97,flight))\n     const d=s.y-(start[1]-56)\n     for(const [l,small,Y,H] of [[left,false,192,186],[right,true,190,108]]){\n       const dx=s.x-l.x,div=max(1,hypot(dx,d))\n       ink[small?'yellow':'blue'](c,l.x,Y,H,{...l,t,\n         tilt:l.tilt+drop*(small?.39:.245),dx:dx/div,dy:d/div,\n         blink:blink(t%5.43,small?.63:2.36),open:.32*E(0,.12,flight)*(1-E(.13,.34,flight))\n       })\n     }\n   }\n   function paper(c,s,x,y){\n     const turn=s.drift\n     if(turn>.998)return\n     c.save();c.translate(x,y);c.rotate(sin(s.t*12)*turn*.6-.00031*s.vx)\n     const f=E(626,656,s.y)\n     c.translate(0,12*f);c.scale(1-.72*turn,(1-.65*f)*(1-turn*.73));c.globalAlpha=1-turn**2\n     origami(c,-84,-7);c.restore()\n   }\n   function sparks(c,x,y,t,power,type){\n     const r=rng(104+type)\n     for(let j=0;j\u003c10;j++){\n        const a=r()*PI*.77+.13*PI,q=t*(90+r()*174)*power\n        const u=x+cos(a)*q,v=y-q*sin(a)+280*t*t\n        if(v>=y-2||t>.72)continue\n        const col=[j%3?'#ffce75':'#a0bf47','#ffcc8f','#b5e6dc'][type]\n        mark(c,u,v,u+cos(a)*7,v-sin(a)*6,col,1.7+r()*4)\n     }\n   }\n   function wake(c,frames,k,small=false){\n     if(!k)return\n     const first=frames[0]\n     let a=first\n     for(let j=1;j\u003c=k&&j\u003cframes.length;j++){\n       const b=frames[j],d=hypot(a.x-b.x,a.y-b.y)\n       if(d\u003c(small?24:20)||b.t>frames[k].t-.073)continue\n       const u=small?.91:.22+.65*E(frames[k].t-1.8,frames[k].t,b.t)\n       c.save();c.globalAlpha=u\n       const X=a.x+.51*(b.x-a.x),Y=a.y+.51*(b.y-a.y)\n       if(!small)mark(c,a.x,a.y,X,Y,ash,3.5)\n       mark(c,a.x,a.y,X,Y,small?(b.held?'#d33b26':ash):b.held?'#ff8061':milk,small?10.9:2.45)\n       c.restore();a=b\n     }\n   }\n   const actors=HushPlayDream.actors(ink)\n   \n   function stage(c,t,s,track,k){\n     mountain(c)\n     birds(c,t,s)\n     actors.windows(c,t,s)\n     if(track){\n       wake(c,track.frames,k)\n       for(const hit of track.contacts)if(hit.t\u003c=s.t&&hit.t+.72>s.t)sparks(c,hit.x,hit.y,s.t-hit.t,hit.power,hit.i)\n     }\n     const u=s.arrive?s.t-s.arrive:0,pop=u>0&&s.split\n     const dy=pop?-[8,16,4][s.place]*sin(PI*E(0,.38,u)):0\n     let yy=s.y+dy\n     if(s.place===2)yy+=11*E(.1,.56,u)\n     if(pop){\n       for(let j=0;j\u003c2;j++)for(let side of [-1,1]){\n         const f=E(.04+j*.16,.46+j*.16,u)\n         if(f===0||f===1)continue\n         c.save();c.translate(s.x,yy);c.scale(side,1);c.globalAlpha=sin(PI*f)\n         let x=33+49*f,y=18+26*f\n         line(c,`M${x} -${y} Q${x+20} -${y/2} ${x+19} -3`,4.7,milk)\n         c.restore()\n       }\n     }\n     paper(c,s,s.x,yy)\n     flat(c,ring(s.x,yy,radius+2,radius+2,.63),milk)\n     ink.seed(c,s.x,yy,radius,s.crack,t,s.a,pop?sin(PI*E(.045,.55,u)):0)\n     if(s.place===2&&u>.04){\n       const q=s.x,n=bed+3\n       for(let j=0;j\u003c3;j++){\n         let h=10+27*E(0,.47,u)+j*7\n         line(c,`M${q-h} ${n+j*4} Q${q} ${n+7+j*4} ${q+h} ${n-1+j*4}`,3.9,j===0?'#a3d6c7':'#287487')\n       }\n     }\n   }\n   return {stage,ink,wake,dream:actors.dream}\n }\n return {make,field,ridge,paperSky,sunlight,pineWood,spray,blink,\n   dark,milk,ash,jade,plum,pine,soot,cloud,leaf,wood,blue}\n})()\n\n;\n/* 三处住户。窗中的小像和落地后的近景使用同一套绘稿。 */\nconst HushPlayDream=(()=>{\n const {plate,line,flat,fill}=LostArt,{mark,rng,ring}=LensBlink.brush\n const {sin,cos,PI,max,min,hypot,abs}=Math,{ease:E,eye,stages}=BowBird\n const {dark,milk,ash,jade,plum,pine,soot,cloud,leaf,wood,blue}=HushPlayArt\n const {field,ridge,paperSky,sunlight,pineWood,spray,blink}=HushPlayArt\n const night=['#173e68','#162449','#455e84']\n const lavender=['#9472a0','#603e75','#bd98bc']\n const red='#bf3628'\n function flutter(c,x,y,f,s=1,color=milk){\n    if(f\u003c=0||f>=1)return\n    c.save();c.translate(x,y);c.scale(s,s);c.globalAlpha=sin(PI*f)\n    const a=13+54*f\n    line(c,`M${a} -27Q${a+21} 1 ${a-3} 25`,4.3,color)\n    line(c,`M${a+16} -37Q${a+43} 1 ${a+13} 36`,3.7,color)\n    c.restore()\n }\n function mountainMail(c){\n    paperSky(c)\n    sunlight(c,593,223,81)\n    ridge(c,64,390,132,['#eb997a','#cc645d','#ffca94'],665)\n    ridge(c,275,481,127,['#ad6d7f','#6e435e','#d68d83'],662)\n    ridge(c,921,573,76,['#4d4469','#212d53','#936580'])\n    fill(c,'M-9 415L23 451 Q84 547 158 548 Q222 560 273 677 L239 870 L-9 870Z','pine',[-5,423,298,452],-.62,889,0)\n    fill(c,'M730 563L610 495L484 565L416 566L340 854H738Z','pine',[336,486,407,390],-.76,790,0)\n    fill(c,'M-12 729 Q170 733 390 712 L737 699 L747 850 L-15 857Z',leaf,[-9,701,756,158],-.5,2,0)\n    fill(c,'M-2 743 Q140 731 366 739 Q627 745 729 719L745 856L-5 855Z',cloud,[-5,715,748,146],-.15,440,0)\n    const r=rng(830)\n    for(let i=0;i\u003c160;i++){\n      let x=r()*712,y=743+r()*93\n      mark(c,x,y,x+13+r()*31,y+r()*5-7,'#d07c4b4c',1+r()*3.4)\n    }\n    for(let i=0;i\u003c2;i++){\n      c.save();c.translate(i?720:0,i?57:0);c.scale(i?-1:1,1)\n      line(c,'M-15 21 Q50 86 169 28 Q201 10 239 -12',4.56)\n      for(let [x,y,a] of [[48,51,.1],[135,41,-.26]]){\n        c.save();c.translate(x,y);c.rotate(a)\n        fill(c,'M-34 0 L33 2 L31 49 L-35 48Z',i?'coral':'chalk',[-37,-1,74,51],.12,99,2.8)\n        line(c,'M-34 1L-2 32L32 3',2.7)\n        mark(c,0,-13,-3,7,dark,5.7)\n        c.restore()\n      }\n      c.restore()\n    }\n    spray(c,22,773,.81)\n    spray(c,696,751,1.08,-1)\n }\n function roof(c){\n    field(c,night,634,.97)\n    const r=rng(94)\n    for(let i=0;i\u003c69;i++){\n      const x=r()*720,y=r()*410\n      mark(c,x,y,x+1,y+3, i%3?'#fbdf9e':'#fd9553',1+4*r())\n    }\n    ridge(c,137,376,74,['#134252','#132238','#287573'])\n    for(let i=0;i\u003c24;i++)pineWood(c,r()*734,558+r()*135,112+r()*186,'#141d31','#2c4146',i)\n    ridge(c,129,551,96,['#162134','#0c1924','#154154'])\n    fill(c,'M404 357L750 330V851H461L502 526Z','bark',[404,325,361,539],1.52,863,4)\n    fill(c,'M390 338 Q621 329 747 295L764 384L387 407Z','wood',[376,284,385,152],-.11,146,5)\n    line(c,'M441 357 Q512 342 747 328 M471 381 Q619 375 704 351',3.2,'#622c23')\n    flat(c,ring(690,352,9,8,1),'#351827')\n    for(let i=0;i\u003c5;i++)line(c,`M${461+i*50} 410 L${503+i*46} 853`,3,'#342324')\n    fill(c,'M-7 763Q113 731 719 750L751 869H-11Z','wood',[-13,731,768,147],-.23,982,3)\n }\n function river(c){\n    field(c,['#f6d18b','#ebab6e','#ffe4a4'],742,.7)\n    sunlight(c,569,107,68)\n    ridge(c,868,194,62,['#828778','#406066','#b6a475'],323)\n    ridge(c,830,230,33,['#3a6b67','#1b414d','#6f9581'],311)\n    fill(c,'M-12 240 Q213 232 358 250L731 226 L737 864L-8 869Z',['#6db4ac','#348382','#b4d5b0'],[-2,225,745,659],-.077,775,0,1)\n    fill(c,'M-12 482 Q117 468 399 491 L737 447L736 870L-12 846Z',blue,[-6,451,746,421],-.078,113,0,.83)\n    const r=rng(22)\n    for(let i=0;i\u003c240;i++){\n      let x=r()*770-24,y=236+r()*538\n      mark(c,x,y,x+r()*65+3,y-r()*3,r()>.5?'#236a7c8c':'#ffecb880',.6+r()*3.5)\n    }\n    line(c,'M-8 238Q24 243 110 241M124 241Q182 240 276 245 M509 240L721 228',5,milk)\n    spray(c,686,278,.58,-1)\n }\n function makeEars(){\n    // The grain on the ears remains still through the two hand-shaped curves.\n    const pigment=plate(634,861,c=>{\n      c.translate(317,307)\n      fill(c,'M-283 -292H284V548H-283Z',plum,[-283,-290,568,855],-1.4,348,0,1.14)\n    })\n    return function ears(c,t,x,y,size,a,b,gx,gy,shut=0){\n      c.save();c.translate(x,y);c.scale(size,size)\n      const A=-39+a,B=67+b\n      const h=-223+.00126*a*a,L=-197+.00154*b*b\n      const d=`M-167 473 Q-151 187 -112 81Q-97 23 -73 9 Q${A-21} ${h+23} ${A-3} ${h}Q${A+19} ${h-8} -24 -1Q-2 -7 30 0 Q${B-17} ${L+16} ${B+3} ${L} Q${B+37} ${L-12} 83 18Q116 48 130 167Q147 278 164 478 L166 549L-179 550 Z`\n      let p=new Path2D(d)\n      c.save();c.clip(p);pigment(c,-317,-307)\n      line(c,`M-54 -26 Q${A-6} ${h+61} ${A-3} ${h+21}M55 -9L${B} ${L+16}M-113 82L-136 367 M-50 173L-86 403 M94 98L116 344`,3.2,'#60496ba1')\n      const r=rng(360+Math.floor(t*7)%7)\n      for(let j=0;j\u003c229;j++){\n        let x=r()*252-126,y=r()*561-140\n        mark(c,x,y,x+3*r(),y-7-r()*19,j%3?'#fce4be94':'#4b274fb2',.74+r()*1.85)\n      }\n      c.restore()\n      line(c,p,5.5)\n      eye(c,-43,78,34,gx,gy,shut,1.06)\n      eye(c,38,76,32,gx,gy,shut,1.08)\n      line(c,'M-14 177 Q-9 137 -4 128Q1 119 1 131L6 177M-11 158L4 158',4.8)\n      c.restore()\n      return [[x+A*size,y+h*size],[x+B*size,y+L*size]]\n    }\n }\n function blackFur(){\n    const r=rng(742)\n    let p=new Path2D()\n    p.moveTo(-220,611)\n    for(let i=0;i\u003c=58;i++){\n      let f=i/58,x=-211+422*f,y=232-219*Math.sqrt(max(0,1-(x/211)**2))\n      p.lineTo(x,y+r()*22);p.lineTo(x-8+15*r(),y-15-r()*18)\n    }\n    p.lineTo(226,603);p.closePath()\n    return plate(519,727,c=>{\n      c.translate(253,58)\n      fill(c,p,soot,[-226,-36,470,646],-1.36,156,5.3,.95)\n      for(let j=0;j\u003c185;j++){\n        const y=r()*340+182,x=197+r()*11+(y-182)*.029,sign=j%2?-1:1\n        mark(c,x*sign,y,(x+22*r())*sign,y+18+r()*34,soot[j%2],3+r()*7)\n      }\n      for(let j=0;j\u003c320;j++){\n        const x=394*r()-197,y=229-209*Math.sqrt(max(0,1-(x/205)**2))-r()*19\n        const s=x>0?1:-1\n        mark(c,x,y,x-s*(1+r()*26),y+r()*57,j%4?'#251c21':'#121827',2+r()*6)\n      }\n    })\n }\n function scaleBody(c){\n    c.translate(48,71)\n    const d='M-36 -55H696V609H-36Z'\n    fill(c,d,['#1a8258','#07503d','#55a662'],[-31,-61,731,689],-.93,889,0)\n    c.save();c.clip(new Path2D(d))\n    for(let row=0;row\u003c5;row++)for(let col=0;col\u003c6;col++){\n      let x=277+row*77-col*30,y=38+row*28+col*77\n      if(x\u003c159&&y\u003c161)continue\n      line(c,`M${x} ${y} q30 59 -45 63`,8.9,milk)\n      line(c,`M${x+7} ${y+2} q20 66 -47 67`,2.7,'#103538')\n    }\n    c.restore()\n    line(c,'M28 22Q62 22 78 37 M94 46L84 37',6,milk)\n    flat(c,ring(77,38,5.6,4.4,.5),dark)\n }\n function actors(ink){\n    const ear=makeEars(),fur=blackFur(),skin=plate(789,681,scaleBody)\n    const plume=plate(170,169,c=>{\n      c.translate(85,84)\n      fill(c,'M4 -70L23 -18L76 -11L34 20L47 71L2 39L-53 72L-33 17L-73 -19L-18 -20Z','gold',[-76,-71,159,151],-1.14,716,4)\n      line(c,'M-14 -16L-3 -30L4 -55',4.1,milk)\n    })\n    const cabin=plate(178,77,c=>{\n      fill(c,'M4 11Q61 25 157 2L131 62L41 68Z','chalk',[1,-1,167,71],-.37,126,3)\n      line(c,'M4 11L83 32L157 2M83 32L80 65',3.2)\n      fill(c,'M48 22L78 6L119 21L83 33Z','chalk',[44,4,82,34],.08,777,3.2)\n      line(c,'M78 6L83 33',2.4)\n    })\n    const stars=[[5,66],[-102,140],[109,147],[2,207],[-108,297],[119,284],[-2,367]]\n    function guard(c,t,x,y,z,look){\n      c.save();c.translate(x,y);c.scale(z,z);fur(c,-253,-58)\n      let r=rng(415+Math.floor(t*7)%8)\n      for(let j=0;j\u003c196;j++){\n        const a=r()*374-189,b=r()*432+17+a*a*.0038\n        mark(c,a,b,a+5+r()*8,b-9-r()*16,j%3?'#100d16aa':'#ffe5b373',1+r()*1.65)\n      }\n      stars.forEach(([a,b],i)=>eye(c,a,b,[34,37,34,37,34,35,34][i],...look(i,a,b),1.038))\n      c.restore()\n    }\n    function fish(c,t,x,y,z,angle,opening,dx,dy,shut){\n      c.save();c.translate(x,y);c.rotate(angle);c.scale(z,z)\n      const gap=opening,q=29+105*gap\n      const D=`M14 8 C175 -12 385 44 490 121 Q642 218 712 507L736 604 L151 593 Q171 ${q+134} 9 ${q+13}Q-2 ${q+6} 11 ${q+1}Q58 ${q+26-36*gap} 112 145 Q65 60 11 24Q1 15 14 8Z`\n      if(gap>.092)flat(c,`M8 22Q45 36 119 146L40 ${q+14}Q13 ${q-9} 6 32Z`,'#c6382a',4.4)\n      c.save();c.clip(new Path2D(D));skin(c,-48,-71)\n      line(c,`M14 ${q+7}Q56 ${q+31-36*gap} 96 149`,3.5,milk)\n      c.restore();line(c,D,5.6)\n      const r=rng(517+Math.floor(t*8)%6)\n      for(let j=0;j\u003c145;j++){\n        const a=r()*233+180,b=r()*284+64+(a-180)*.32\n        mark(c,a,b,a+r()*8,b-r()*17-7,j%3?'#fae8bc8f':'#132d29b8',1.2+r())\n      }\n      eye(c,176,77,37,dx,dy,shut,1.011)\n      c.restore()\n    }\n    const views=[mountainMail,roof,river],paper=[]\n    function windows(c,t,s){\n      for(let i=0;i\u003c3;i++){\n        let x=120+240*i\n        c.save()\n        c.clip(new Path2D(`M${x-87} 855 C${x-97} 659 ${x+94} 660 ${x+88} 851Z`))\n        const u=s.place===i?s.t-s.arrive:-1\n        let rise=E(.01,.32,u),dx=(s.x-x)/400,dy=-.84\n        if(i===0)ear(c,t,x,787-19*rise,.292,-12,26,dx,dy,blink(t%4,1.35))\n        if(i===1)guard(c,t,x,733-14*rise,.286,k=>[dx,dy,u\u003c0&&k>0?1:0])\n        if(i===2)fish(c,t,x-49,750-18*rise,.276,-.19,.91,dx,dy,blink(t%5,3.24))\n        c.restore()\n      }\n    }\n    function envelope(c,x,y,s,a){\n      c.save();c.translate(x,y);c.rotate(a);c.scale(s,s)\n      flat(c,'M-95 -49L82 -51L88 46L-91 50Z',milk,3.5)\n      line(c,'M-95 -49L-8 13L82 -51 M-91 50 L-29 1 M88 46L14 -3',3)\n      flat(c,ring(-5,13,11,11,.63),red,2)\n      c.restore()\n    }\n    function letter(c,t,split){\n      const close=E(1.42,2.25,t)*(1-E(2.49,2.88,t))\n      const part=E(2.08,3.66,t)\n      const center=[372,325],a=split?-64*E(0,.43,t)+92*close-42*E(2.45,2.62,t):3-122*part\n      const b=split?43*E(.53,.8,t)-75*close+28*E(2.45,2.65,t):14+69*part\n      const x=center[0],y=center[1]+(split?21*blink(t,2.41,.5):0)\n      const [L,R]=ear(c,t,x,y,1,a,b,split?-.77+.99*E(.35,.93,t)-.27*close : -.14-.86*part,\n        -1+E(2.84,3.91,t)*1.9,blink(t,1.57)+(split?blink(t,2.37,.35):blink(t,4.6)))\n      let seedY=53+232*E(0,.76,t),seedX=x+4\n      if(split){\n        flutter(c,L[0]-18,L[1]+60,E(.16,.88,t),-1,ash)\n        flutter(c,R[0]+17,R[1]+42,E(.75,1.46,t),1,ash)\n        flutter(c,x+38,y-70,E(2.39,2.96,t),.71,red)\n        flutter(c,x-42,y-70,E(2.39,2.96,t),-.71,red)\n      }\n      const poses={dx:1,dy:-.81+.85*part,tilt:.06+E(2.8,3.49,t)*.21,t,blink:blink(t,2.5),open:split?0:.17*blink(t,2.9,.6)}\n      const beak=ink.yellow(c,102,751,154,poses)\n      if(split){\n         const tx=beak[0]+.69*(94*cos(.27)-48*sin(.27)),ty=beak[1]+.69*(94*sin(.27)+48*cos(.27))\n         const [x1,y1,s1,a1]=stages(t,[[0,x,295,.38,.07],[2.69,x,295,.38,.07],[3.02,296,285,.54,-.23],[3.88,tx,ty,.69,.27]])\n         envelope(c,x1,y1,s1,a1)\n         if(t\u003c3.28)ink.seed(c,x1,y1-3,26*(1-E(2.65,3.3,t)),1,t,.3)\n      }else{\n         ink.seed(c,seedX,seedY,36,.18,t,.04)\n      }\n    }\n    function star(c,t,split){\n      const drop=split?2.1:1.91\n      const [sx,sy]=split?stages(t,[[0,245,123],[2.09,243,117],[2.65,255,282],[2.76,258,254],[2.91,260,280]]):\n        stages(t,[[0,550,107],[1.91,550,107],[2.49,567,279],[2.68,565,267],[2.84,562,279]])\n      let sink=split?14*blink(t,2.58,.33):0\n      guard(c,t,242,343+sink,1,(i,a,b)=>{\n         if(!split)return [1,-.93,E(i?(.16+(6-i)*.19):1.62,i?(.43+(6-i)*.19):1.93,t)]\n         const shift=i===0?E(1.84,2.11,t):E(.035+(6-i)*.11,.218+(6-i)*.11,t)\n         return [(1-shift)*.05+shift,-1+shift*.62,blink(t,2.55+.013*i,.368)]\n      })\n      const x=split?580:494\n      flat(c,'M429 298 Q533 351 654 291Q629 348 531 341 Q459 336 429 298Z',red,4)\n      line(c,'M457 316 Q550 349 631 308',2.7,'#ff896a')\n      flat(c,ring(x,289,34,34,.77),milk)\n      ink.seed(c,x,289,32,split?1:.14,t,-.21,split?.97*blink(t,1.61,.55):0)\n      if(split){\n        flutter(c,x+33,284,E(1.64,2.3,t),1)\n        flutter(c,x-33,284,E(1.64,2.3,t),-1)\n      }\n      c.save();c.translate(sx,sy);c.rotate(-.32+.54*E(drop,drop+.85,t))\n      let d=split?117:90\n      plume(c,-d/2,-d/2,d,d);c.restore()\n      if(split)for(let j=-1;j\u003c=1;j+=2){\n         flutter(c,248+57*j,277,E(2.62,3.17,t),j*.56)\n      }\n    }\n    function bubble(c,x,y,r,j=0){\n      if(r\u003c1)return\n      c.save();c.translate(x,y);c.scale(r/60,r/60)\n      flat(c,ring(0,0,60,58,1.6),'#d3fcf337',6.2,ash)\n      line(c,ring(0,0,57,55,1.4),3.4,milk)\n      line(c,'M-44 -16Q-40 -35 -21 -40 M-17 -43L-10 -44',5.6,'#fffbdb')\n      line(c,'M16 49 Q33 44 39 36',3.2,milk)\n      c.restore()\n    }\n    function crossing(c,t,split){\n      const chase=E(.17,3.84,t)\n      if(!split){\n        for(let j=1;j>=0;j--){\n          const u=E(.96+j*.44,5.22,t),x=454-197*u+178*j,y=267-15*j+4*sin(t*2+j*2)\n          c.save();c.translate(x,y);c.rotate(sin(t*2+.89*j)*.08)\n          cabin(c,-75,-30,175-21*j,76-9*j)\n          line(c,'M-69 24Q-42 32 -3 25M21 26L127 24',4,milk)\n          c.restore()\n        }\n      }\n      let x=split?134-42*E(1.6,3.4,t):225-144*chase\n      const y=split?433+19*sin(t*2.17):461+12*sin(t*1.84)\n      const tilt=split?-.11+.17*sin(t*3.13):-.12+.148*chase\n      const look=E(2.72,3.72,t)\n      let opening=split?.97-.62*E(1.94,2.47,t)+.62*E(2.93,3.31,t):1-.979*E(1.15,2.09,t)\n      fish(c,t,x,y,1.02,tilt,opening,split?-.94: -1+1.84*look,-.76,blink(t,1.26))\n      if(!split){\n        let xx=x+23-7*cos(t*1.96),yy=y-24-101*E(0,1.16,t)\n        bubble(c,xx,yy,69)\n        ink.seed(c,xx,yy+28,34,.19,t,.82)\n      }else{\n        for(let i=0;i\u003c4;i++){\n          const end=[.86,1.29,1.78,2.23][i],u=E(end-.775,end,t)\n          const xx=552-67*i-42*u,yy=559-i*19-(295-i*12)*u\n          if(t\u003cend&&u)bubble(c,xx,yy,15+26*u,i%2)\n          if(t>=end){\n             for(let side of [-1,1])flutter(c,xx,yy,E(end,end+.46,t),side*.71,ash)\n          }\n        }\n        const f=E(2.32,4.93,t)\n        const xx=x+47+94*f,yy=(433+19*sin(2.32*2.17)+78)*(1-f)+75*f\n        if(t>=2.32){\n          bubble(c,xx,yy,45*E(2.32,2.77,t))\n          if(t>2.41)ink.seed(c,xx,yy+15,22*E(2.33,2.82,t),1,t,-.66)\n        }\n      }\n      for(let i=0;i\u003c3;i++){\n        let q=new Path2D(),u=sin(t*1.4+.79*i)*14\n        q.moveTo(-18,755+i*35)\n        for(let j=0;j\u003c9;j++)q.quadraticCurveTo(49+j*97+u,694+i*35,79+j*97,744+i*35)\n        q.lineTo(732,851);q.lineTo(-6,850);q.closePath()\n        flat(c,q,['#266b7f','#21506c','#173a5c'][i],3.5,i===0?'#83bfb2':'#3e8385')\n      }\n      const q=rng(519+Math.floor(t*7)%6)\n      for(let j=0;j\u003c306;j++){\n        let x=q()*740,y=739+q()*122\n        mark(c,x,y,x+3+q()*27,y+q()*3-5,'#e6e5c059',.5+q()*2.5)\n      }\n    }\n    function dream(c,j,t){\n      const id=j>>1,split=j%2\n      if(!paper[id])paper[id]=plate(720,840,views[id])\n      paper[id](c)\n      ;[letter,star,crossing][id](c,t,split)\n    }\n    return {windows,dream}\n }\n return {actors}\n})()\n\n;\n/* 《替山保管一声》. No requests, no microphone. A kept run consists only of\n   changes to the red paper (frame, held or released, horizontal position). */\nconst HushPlay=(()=>{\n const {init,roll,rate,rests,residents,leaves,render,wav}=HushPlayScore\n const {mark,ring}=LensBlink.brush,{line,flat}=LostArt\n const solo=()=>document.body.classList.contains('hpSolo')\n let clean=()=>{}\n const ctrl=(id,label,style='')=>`\u003cbutton type=\"button\" data-hp=\"${id}\" class=\"${style}\">${label}\u003c/button>`\n const storage='grumo-hush-roll-2'\n const receiver=i=>residents[i>>1][1]\n const place=i=>rests[i>>1]+'　·　'+(i%2?'响了':'没响')\n const shortSec=t=>Number(t).toFixed(1)+' 秒'\n function html(){\n    return `\u003csection class=\"hpRoom\" aria-label=\"替山保管一声\">\u003cdiv class=\"hpWrap\">\n     \u003cdiv class=\"hpMast\">\n      \u003cdiv>\u003cb>GRUMO\u003c/b>\u003ci>\u003c/i>\u003cspan>没睡的山\u003c/span>\u003c/div>\n      \u003cdiv class=\"hpMini\">${solo()?'':'\u003ca href=\"#watch/hush\">▷ 看前篇\u003c/a>'}\u003cbutton type=\"button\" data-hp=\"sound\" aria-pressed=\"true\">● 声音开\u003c/button>\u003c/div>\n     \u003c/div>\n     \u003cdiv class=\"hpSpread\">\n       \u003cdiv class=\"hpStage\">\n         \u003ccanvas class=\"hpArt\" role=\"application\" width=\"1080\" height=\"1260\" aria-label=\"按住画面托住纸片，左右拖动，松开让蓝粒滚落。键盘可用空格和左右键。\" tabindex=\"0\">\u003c/canvas>\n         \u003cdiv class=\"hpNames\">\u003c/div>\n       \u003c/div>\n       \u003cdiv class=\"hpEditor\">\n         \u003cdiv class=\"hpText\" aria-live=\"polite\">\u003c/div>\n         \u003cdiv class=\"hpExtra\" tabindex=\"-1\" hidden>\u003c/div>\n       \u003c/div>\n     \u003c/div>\n     \u003cdiv class=\"hpCabinet\">\u003c/div>\n     \u003cdiv class=\"hpEnd\">${solo()?'\u003cspan>格鲁莫　/　替山保管一声\u003c/span>\u003cspan>声音与画片都能离线保存\u003c/span>':'\u003ca href=\"#watch/tide\">下一场 · 去半拍码头看露米 →\u003c/a>\u003ca href=\"#play\">回互动剧场\u003c/a>\u003ca download=\"替山保管一声.html\" href=\"替山保管一声.html\">带走这座山\u003c/a>'}\u003c/div>\n    \u003c/div>\u003c/section>`\n }\n const resultArtTime=[4.14,4.32,3.37,3.21,3.78,4.1]\n function card(kit,track){\n   // Large postcard, not a screen capture. The small red-and-blue line is\n   // the actual path of this delivery. Hold/release changes the colour.\n   const n=track.result,leaf=leaves[n],canvas=document.createElement('canvas')\n   canvas.width=1080;canvas.height=1854\n   const c=canvas.getContext('2d'),paper='#fff0d4',ink='#20263b',carmine='#aa3928'\n   c.lineCap=c.lineJoin='round';c.fillStyle=paper;c.fillRect(0,0,1080,1854)\n   const serif='\"FZShuSong-Z01\",\"Songti SC\",\"STSong\",\"SimSun\",\"Noto Serif CJK SC\",\"Microsoft YaHei\",serif'\n   const font='\"PingFang SC\",\"Microsoft YaHei\",\"Noto Sans CJK SC\",sans-serif'\n   c.fillStyle=ink;c.font='800 30px '+font;c.fillText('GRUMO    /    没睡的山',58,75)\n   c.textAlign='right';c.font='600 28px '+font;c.fillStyle=carmine\n   c.fillText('替山保管一声    ·    0'+(n+1),1020,75);c.textAlign='left'\n   c.save();c.translate(60,116);c.scale(4/3,4/3)\n   const p=new Path2D();p.rect(0,0,720,840);c.clip(p)\n   kit.dream(c,n,resultArtTime[n]);c.restore()\n   line(c,'M60 116 L1020 116 L1020 1236 L60 1236 Z',2,ink)\n   c.font='bold 28px '+font;c.fillStyle=carmine\n   c.fillText(receiver(n)+'    /    '+place(n),61,1318)\n   c.fillStyle=ink;c.font='bold 70px '+serif;c.fillText(leaf[0],55,1414)\n   c.save();c.translate(813,1249);c.scale(.251,.251)\n   kit.wake(c,track.frames,Math.round(track.s.arrive*rate),true)\n   flat(c,ring(track.s.x,656,21,21,1.5),carmine,2.2)\n   c.restore()\n   c.font='bold 22px '+font;c.fillText(shortSec(track.s.arrive),864,1447)\n   c.fillStyle=ink;c.font='38px '+serif\n   let y=1515\n   for(let s of leaf.slice(1)){\n     if(c.measureText(s).width>928){\n       let stop=0,score=1e6\n       for(let i=2;i\u003cs.length-2;i++){\n          if(c.measureText(s.slice(0,i)).width>932||c.measureText(s.slice(i)).width>932)continue\n          if(/[、，。！？…」]/.test(s[i]))continue\n          let cost=Math.abs(i-s.length/2)-(/[。！？]/.test(s[i-1])?50:/[，、]/.test(s[i-1])?23:0)\n          if(cost\u003cscore){score=cost;stop=i}\n       }\n       c.fillText(s.slice(0,stop),58,y);y+=56\n       c.fillText(s.slice(stop),58,y)\n     }else c.fillText(s,58,y)\n     y+=67\n   }\n   mark(c,60,1755,1018,1755,'#5939356f',2)\n   c.fillStyle=ink;c.font='bold 26px '+font\n   c.fillText('鲁音 × '+receiver(n),60,1810)\n   c.textAlign='right';c.font='24px '+font\n   c.fillText('纸托住的路是红的，自由落下的路是蓝的。',1021,1810)\n   return canvas\n }\n function parcel(){\n   if(typeof HushPlayParcel!=='undefined')return HushPlayParcel\n   const core=document.getElementById('hpCore'),style=document.getElementById('hpStyle')\n   return core&&style?{core:core.textContent,style:style.textContent}:null\n }\n function post(n,route){\n   const data=parcel()\n   if(!data)return\n   // The recipient opens a fresh copy. No DOM snapshot, URL, storage,\n   // pointer IDs, timestamps, recordings or film bytes enter this envelope.\n   const trip=JSON.stringify({n,route}).replaceAll('\u003c','\\\\u003c')\n   const text=`\u003c!doctype html>\u003chtml lang=\"zh-Hans\">\u003chead>\u003cmeta charset=\"utf-8\">\n    \u003cmeta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover\">\n    \u003ctitle>格鲁莫 · 来自没睡的山\u003c/title>\u003cmeta name=\"theme-color\" content=\"#fff2d8\">\n    \u003cstyle id=\"hpStyle\">${data.style}\u003c/style>\u003c/head>\u003cbody class=\"hpSolo\">\u003cmain>\u003c/main>\n    \u003cscript id=\"hpCore\">${data.core}\u003c\\/script>\n    \u003cscript type=\"application/json\" id=\"hpTrip\">${trip}\u003c\\/script>\n    \u003cscript>document.querySelector('main').innerHTML=HushPlay.html();HushPlay.mount()\u003c\\/script>\u003c/body>\u003c/html>`\n   return new Blob([text],{type:'text/html;charset=utf-8'})\n }\n function retrace(n,a){\n    if(!Number.isInteger(n)||n\u003c0||n>5||!Array.isArray(a)||!a.length||a.length>7200)return null\n    const record=roll()\n    let h=0,x=316,j=0\n    for(let i=0;i\u003c7200&&!record.done;i++){\n      if(a[j]){\n        const v=a[j]\n        if(!Array.isArray(v)||v.length!==3||!v.every(Number.isFinite)||!Number.isInteger(v[0])||v[0]\u003ci||v[0]>=7200||![0,1].includes(v[1])||v[2]\u003c0||v[2]>720)return null\n        if(v[0]===i){h=v[1];x=v[2];j++}\n      }\n      record.tick(!!h,x)\n    }\n    return record.done&&record.result===n&&a.length===j?record:null\n }\n function archive(){\n   try{\n     const a=JSON.parse(localStorage.getItem(storage)||'{}')\n     const valid={}\n     for(let n=0;n\u003c6;n++)if(Array.isArray(a[n])&&a[n].length\u003c=7200&&a[n].every((v,j)=>Array.isArray(v)&&v.length===3&&v.every(Number.isFinite)&&v[0]>=0&&v[0]\u003c(120*60)&&(!j||v[0]>a[n][j-1][0])&&[0,1].includes(v[1])))valid[n]=a[n]\n     return valid\n   }catch{return {}}\n }\n function mount(){\n    clean()\n    const root=document.querySelector('.hpRoom'),q=s=>root.querySelector(s)\n    const board=q('canvas'),names=q('.hpNames'),panel=q('.hpText'),extra=q('.hpExtra'),drawer=q('.hpCabinet')\n    const kit=HushPlayArt.make(),c=board.getContext('2d',{alpha:false})\n    c.lineCap=c.lineJoin='round';c.scale(1.5,1.5)\n    const AC=window.AudioContext||window.webkitAudioContext\n    const reduced=window.matchMedia('(prefers-reduced-motion:reduce)').matches\n    const sound=q('[data-hp=sound]')\n    let incoming=null,ac,mix,want=!!AC,held=false,pointer=-1,key=0,aim=316,controls=[],book=archive(),memory=true\n    let lastTime=performance.now(),raf=0,then=-100,alive=true,seen='',track=null,k=0,next=0,phase='ready',clock=0,t=0\n    const basic=init()\n    function refreshSound(){\n       sound.textContent=!AC?'声音不可用':(want?'● 声音开':'○ 声音关')\n       sound.disabled=!AC;sound.setAttribute('aria-pressed',String(want))\n       if(mix)mix.gain.setTargetAtTime(want?1.21:0,ac.currentTime,.014)\n    }\n    function connect(){\n       if(!AC||!want)return\n       try{\n         if(!ac){\n           ac=new AC();mix=ac.createGain();mix.connect(ac.destination);refreshSound()\n         }\n         if(ac.state!=='running')ac.resume().catch(()=>{})\n       }catch{want=false;refreshSound()}\n    }\n    function hush(){\n       if(mix){\n         try{mix.disconnect()}catch{}\n         mix=ac.createGain();mix.gain.value=want?1.21:0;mix.connect(ac.destination)\n       }\n    }\n    function soundOne(note){\n       if(!ac||!want||document.hidden||!mix)return\n       const a=render(note),b=ac.createBuffer(1,a.length,48000)\n       b.getChannelData(0).set(a)\n       const node=ac.createBufferSource(),gain=ac.createGain()\n       gain.gain.value=note.v;node.buffer=b\n       node.connect(gain)\n       if(ac.createStereoPanner){\n         const pan=ac.createStereoPanner();pan.pan.value=note.pan\n         gain.connect(pan);pan.connect(mix)\n       }else gain.connect(mix)\n       node.start()\n    }\n    function saveRun(){\n       book[track.result]=controls\n       try{localStorage.setItem(storage,JSON.stringify(book))}catch{memory=false}\n       shelf()\n    }\n    function shelf(){\n       let keys=Object.keys(book).map(Number)\n       if(!keys.length){drawer.hidden=true;return}\n       drawer.hidden=false\n       drawer.innerHTML=`\u003cdiv class=\"hpBookline\">\u003cb>山里的回信　${keys.length} / 6\u003c/b>\u003cspan>${memory?'只存在此浏览器':'只在这一页里'} · 点一封重放\u003c/span>\u003c/div>\n         \u003cdiv class=\"hpIndex\">${keys.map(n=>ctrl('leaf'+n,`\u003csmall>${receiver(n)} · ${n%2?'响了':'没响'}\u003c/small>\u003cb>${leaves[n][0]}\u003c/b>`,'hpLetter')).join('')}\u003c/div>`\n    }\n    function setPhase(p){\n       phase=p;board.dataset.hpPhase=p;seen=''\n       panel.dataset.phase=p;drawer.toggleAttribute('inert',p==='fly'||p==='repeat')\n       extra.innerHTML='';extra.hidden=true\n    }\n    function reset(){\n       incoming=null;hush();held=false;pointer=-1;aim=316;track=null;controls=[];k=0;clock=0;t=0;key=0;next=0\n       setPhase('ready');show();paint()\n    }\n    function start(repeat=false){\n       if(phase!=='ready'&&!repeat)return\n       hush();connect()\n       if(!repeat){track=roll();controls=[]}\n       clock=0;k=0;next=0;lastTime=performance.now()\n       setPhase(repeat?'repeat':'fly')\n       show();paint()\n    }\n    function log(){\n       const last=controls.at(-1),x=Math.round(aim*10)/10\n       if(!track.s.arrive&&(!last||last[1]!==+held||held&&last[2]!==x))controls.push([k,+held,x])\n       return x\n    }\n    function pull(n){\n       let a=book[n]\n       if(!a||!a.length)return\n       const candidate=retrace(n,a)\n       if(!candidate){delete book[n];shelf();return}\n       track=candidate;controls=a;start(true)\n    }\n    function posture(){\n       const s=track?track.frames[k]:basic\n       return [s,s.arrive?s.t-s.arrive-.76:-1]\n    }\n    function show(){\n      const [s,take]=posture(),n=track?.result\n      const current=phase+':'+(s.arrive?'land':s.held?'hold':'free')+':'+(take>=0?'dream':'slope')\n      if(current===seen)return\n      seen=current\n      const status=s.arrive?receiver(n)+'　·　'+place(n):''\n      const fields=rests.map((r,i)=>`\u003cspan>${r}\u003cb>${residents[i][1]}\u003c/b>\u003c/span>`).join('')\n      names.innerHTML=take>=0?`\u003cdiv class=\"hpStamp\">${status}　 /　${shortSec(s.arrive)} 落地\u003c/div>`:fields\n      board.setAttribute('aria-label',take>=0?receiver(n)+'的回信，'+leaves[n][0]:'按住画面托住纸片，左右拖动，松开让蓝粒滚落。键盘可用空格和左右键。')\n      if(phase==='mail'){\n         panel.innerHTML=`\u003cdiv class=\"hpTag\">来自没睡的山\u003c/div>\u003ch1>有一声，给你。\u003c/h1>\n         \u003cp>有人托着一张红纸，送了一颗蓝粒下山。这封信记得它一路碰过的东西。\u003c/p>\n         \u003cdiv class=\"hpButtons\">${ctrl('open','拆开这封回信　→','hpHot')}\u003c/div>\n         \u003csmall class=\"hpHint\">看完以后，也能送一声回去。\u003c/small>`\n         board.setAttribute('aria-label','等待拆开的回信。请使用拆开这封回信按钮。')\n      }else if(phase==='ready'){\n         panel.innerHTML=`\u003cdiv class=\"hpTag\">鲁音把这一粒交给你\u003c/div>\u003ch1>替山保管一声\u003c/h1>\n          \u003cp>有一声鸟鸣，睡在这颗蓝粒里。\u003cbr>轻轻放下，它就不会醒。\u003c/p>\n          \u003cp class=\"hpGuide\">\u003cstrong>按住画面\u003c/strong>托住红纸，左右拖到一扇窗。\u003cbr>\u003cstrong>松手\u003c/strong>，蓝粒就会沿树枝滚下去。\u003c/p>\n          \u003cdiv class=\"hpButtons\">${ctrl('go','让它自己滚　↓','hpHot')}\u003c/div>\n          \u003csmall class=\"hpHint\">三扇窗，各有两种回信。\u003cspan>　键盘用空格托住，← → 移动。\u003c/span>\u003c/small>`\n      }else if(phase==='done'){\n         const [title,first,end]=leaves[n],who=residents[s.place]\n         panel.innerHTML=`\u003cdiv class=\"hpTag\">回信 0${n+1}　 /　${receiver(n)}\u003c/div>\u003ch1>${title}\u003c/h1>\n           \u003cp>${first}\u003c/p>\u003cp>${end}\u003c/p>\n           \u003cdiv class=\"hpButtons\">${ctrl('again','再送一声','hpHot')}${ctrl('replay','↻ 重放这次','hpSoft')}\u003c/div>\n           \u003cdiv class=\"hpSave\">${ctrl('save','保存画片　↓')}${ctrl('wav','保存声音　↓')}${parcel()?ctrl('letter','带走会动的回信　↓'):''}\u003c/div>\u003csmall class=\"hpSent\" hidden>\u003c/small>\n           \u003csmall class=\"hpHint\">${s.split?'试试一路托到底，别让它响。':'再试一次，到下半山松手。'}\u003c/small>\n           \u003cdiv class=\"hpRead\">${typeof window.openHushLetter==='function'?ctrl('tomorrow','第二天，信到了 →'):solo()?'':`\u003ca href=\"听山纸戏.html#reply/${n}\" target=\"_blank\" rel=\"noopener\">第二天，信到了 →\u003c/a>`}${solo()?ctrl('door','读'+who[1]+'的原篇《'+who[2]+'》 →'):`\u003ca href=\"#read/${who[0]}\">读${who[1]}的原篇《${who[2]}》 →\u003c/a>`}\u003c/div>`\n      }else{\n         const replay=phase==='repeat'\n         let title=take>=0?leaves[n][0]:s.arrive?(s.split?'这一声醒了。':'这一声还睡着。'):s.held?'托住了。':'它在往下滚。'\n         let line=take>=0?leaves[n][1]:s.arrive?'落在'+rests[s.place]+'上了。':s.held?'红纸从树枝前飘过。左右拖，就能换一扇窗。一直按到落地，或试着松一松手。':'按住画面，红纸还能接住它。'\n         if(replay&&!s.arrive)line='红纸托过的路，和它自己滚下来的路。'\n         panel.innerHTML=`\u003cdiv class=\"hpTag\">${replay?'重放中':take>=0?receiver(n)+'的回信':'没睡的山　 /　送声途中'}\u003c/div>\u003ch1>${title}\u003c/h1>\u003cp>${line}\u003c/p>\n         \u003cdiv class=\"hpButtons\">${ctrl('again','重新送','hpSoft')}${replay?ctrl('finish','看回信'):''}\u003c/div>`\n      }\n    }\n    function paint(){\n      const [s,take]=posture()\n      if(take>=0)kit.dream(c,track.result,take)\n      else kit.stage(c,phase==='ready'?t:s.t,s,track,k)\n    }\n    function finish(){\n      if(!track?.done)return\n      if(phase==='fly')saveRun()\n      k=track.frames.length-1\n      setPhase('done');show();paint()\n    }\n    function loop(now){\n      if(!alive)return\n      let d=Math.min(.083,Math.max(0,(now-lastTime)/1000));lastTime=now\n      if(!document.hidden){\n        if(phase==='fly'||phase==='repeat'){\n           clock+=d\n           const stop=Math.floor(clock*rate)\n           while(k\u003cstop){\n              if(phase==='fly'&&!track.done){\n                if(key)aim=Math.max(36,Math.min(684,aim+key*420/rate))\n                track.tick(held,log())\n              }\n              if(!track.frames[k+1])break\n              k++\n           }\n           while(track.notes[next]?.t\u003c=track.frames[k].t)soundOne(track.notes[next++])\n           show()\n           if(track.done&&k>=track.frames.length-1)finish()\n           else if(now-then>=20){paint();then=now}\n        }else if(phase==='ready'&&!reduced&&now-then>=79){\n           t+=Math.min(.2,(now-then)/1000);paint();then=now\n        }\n      }\n      raf=requestAnimationFrame(loop)\n    }\n    function reveal(){\n       const b=board.getBoundingClientRect()\n       if(b.top\u003c52||b.bottom>window.innerHeight)board.scrollIntoView({block:'start',behavior:'instant'})\n    }\n    function save(type){\n       if(!track?.done)return\n       let a=document.createElement('a'),i=track.result,url\n       a.download='格鲁莫 · '+leaves[i][0]+'.'+type\n       if(type==='html'||type==='wav'){\n         url=URL.createObjectURL(type==='html'?post(i,controls):wav(track));a.href=url\n         if(type==='html')a.download='格鲁莫 · 山里来信 0'+(i+1)+'.html'\n       }\n       else a.href=card(kit,track).toDataURL('image/png')\n       document.body.append(a);a.click();a.remove()\n       if(url)setTimeout(()=>URL.revokeObjectURL(url),26000)\n    }\n    function original(){\n       if(!solo()||!track?.done||typeof HushPlayBook==='undefined')return\n       let who=HushPlayBook[track.s.place]\n       extra.hidden=!extra.hidden\n       if(extra.hidden)return\n       extra.innerHTML=`\u003cdiv class=\"hpTag\">${who.name}　 /　${who.place}\u003c/div>\u003ch2>${who.title}\u003c/h2>${who.story.split('\\n').map(p=>'\u003cp>'+p+'\u003c/p>').join('')}${ctrl('again','陪它再走一趟 →')}`\n       extra.focus();extra.scrollIntoView({block:'nearest'})\n    }\n    root.onclick=e=>{\n       const el=e.target.closest('[data-hp]')\n       if(!el)return\n       const op=el.dataset.hp\n       if(op==='sound'){\n          want=!want;refreshSound();connect()\n          if(want)soundOne({t:0,k:'page',p:452,d:.27,v:.181,pan:0,key:217})\n       }\n       if(op==='go'){start();reveal();board.focus({preventScroll:true})}\n       if(op==='again'){reset();reveal();board.focus({preventScroll:true})}\n       if(op==='replay'){start(true);reveal()}\n       if(op==='finish'&&phase==='repeat'){hush();finish()}\n       if(op==='open'&&incoming){track=incoming.track;controls=incoming.a;incoming=null;start(true);reveal()}\n       if(op==='save')save('png')\n       if(op==='letter'){\n          save('html');const msg=q('.hpSent');msg.hidden=false\n          msg.textContent='用浏览器打开这封 HTML 回信，就能重看这一趟路，再送一声回去。'\n       }\n       if(op==='wav')save('wav')\n       if(op==='door')original()\n       if(op==='tomorrow'&&track?.done&&typeof window.openHushLetter==='function')window.openHushLetter(track.result)\n       if(op.startsWith('leaf')){pull(+op.slice(-1));reveal()}\n    }\n    function follow(e){\n      const rect=board.getBoundingClientRect()\n      aim=Math.min(688,Math.max(32,720*(e.clientX-rect.left)/rect.width))\n    }\n    board.onpointerdown=e=>{\n       if((phase!=='ready'&&phase!=='fly')||pointer!==-1||e.button!==0||track?.s.arrive)return\n       e.preventDefault();board.setPointerCapture(e.pointerId);pointer=e.pointerId\n       board.focus({preventScroll:true});held=true;follow(e);start()\n    }\n    board.onpointermove=e=>{if(pointer===e.pointerId)follow(e)}\n    board.onpointerup=board.onpointercancel=board.onlostpointercapture=e=>{\n       if(pointer!==e.pointerId)return\n       pointer=-1;held=false\n    }\n    board.onkeydown=e=>{\n       if(!['ArrowLeft','ArrowRight',' ','Enter'].includes(e.key))return\n       e.preventDefault()\n       if((phase!=='ready'&&phase!=='fly')||track?.s.arrive||e.repeat)return\n       if(e.key!=='Enter')held=true\n       if(e.key.startsWith('Arrow'))key=e.key==='ArrowLeft'?-1:1\n       start()\n    }\n    board.onkeyup=e=>{\n       if(e.key===' ')held=false\n       if(e.key.startsWith('Arrow'))key=0\n    }\n    board.onblur=()=>{if(pointer===-1){held=false;key=0}}\n    const vis=()=>{\n       lastTime=performance.now()\n       if(document.hidden)ac?.suspend().catch(()=>{})\n       else if(want&&ac)ac.resume().catch(()=>{})\n    }\n    document.addEventListener('visibilitychange',vis)\n    clean=()=>{\n       if(!alive)return\n       alive=false;cancelAnimationFrame(raf);document.removeEventListener('visibilitychange',vis)\n       ac?.close().catch(()=>{});root.onclick=null\n       board.onpointerdown=board.onpointermove=board.onpointerup=board.onpointercancel=board.onlostpointercapture=null\n       board.onkeyup=board.onkeydown=board.onblur=null\n    }\n    refreshSound();shelf();reset()\n    const letter=document.getElementById('hpTrip')\n    if(solo()&&letter)try{\n      const {n,route}=JSON.parse(letter.textContent)\n      const candidate=retrace(n,route)\n      if(candidate){incoming={track:candidate,a:route};setPhase('mail');show()}\n    }catch{}\n    lastTime=performance.now();raf=requestAnimationFrame(loop)\n }\n return {html,mount,unmount:()=>clean(),card}\n})()\n\n;const HushPlayBook=[{\"name\":\"伊芙\",\"title\":\"省下的一口气\",\"story\":\"伊芙等着修伊开口。等了半天，听见书架背后很轻的一声吸气，接着是合书声。她用耳尖把掉在地上的橘红圆片卷起来，包住中间那一点安静。\\n瑞德来收件，把纸片贴在胸前，一动也不动。忽然，纸片鼓了个小包，噗地吹散了他头顶的碎毛。\\n伊芙一听就知道。书架后面那个小家伙，忍了这么久，原来是想笑。\",\"place\":\"倒着长的邮局\"},{\"name\":\"奈特\",\"title\":\"多出来的一只眼\",\"story\":\"天上那颗星，一眼没看好就往下掉。奈特想了个办法。他把费兹弄丢的圆片翻到奶白的一面，往上粘了一颗黑草籽，别进自己的毛里。\\n蒂洛从左边数到右边，老觉得多了一只眼。趁他们低头再数，奈特一口气把真眼睛全闭上了。\\n咚。星星掉在头顶，假眼睛飞进草里。他只好睁开一只真眼。草里也睁着一只，正好对着他。奈特盯了半天，悄悄眨一下。它连动也没动。\",\"place\":\"没睡的山\"},{\"name\":\"汐亚\",\"title\":\"水开了\",\"story\":\"汐亚驮着金吉的圆浮子，要给芦苇间那两只绿眼睛看一场好戏。她吸足一肚子气，鳞片底下鼓鼓囊囊。\\n刚要翻身，两只眼睛沉下去了。她憋住。眼睛升起来，她把头一昂，眼睛又沉下去。\\n第三回，她闭紧了嘴，赌气翻了个身。河面从头开到尾，圆片挣脱了松线圈，啪地盖住沐澄的一只眼睛。另一只眼睛看完了全场。\",\"place\":\"白纸河\"}];\n","style":"body.hpSolo{margin:0;background:#fff2d8;color:#21243a;font:16px/1.55 \"PingFang SC\",\"Microsoft YaHei\",sans-serif}\n.hpRoom{--c:#21253c;--p:#fff2d8;--r:#a73625;--border:#61493841;--dim:#655549;--serif:\"FZShuSong-Z01\",\"Songti SC\",\"STSong\",\"SimSun\",\"Noto Serif CJK SC\",\"Microsoft YaHei\",serif;color:var(--c);background:var(--p);line-height:1.66;min-height:84svh;padding:clamp(12px,2.5vh,28px) clamp(18px,4vw,64px) 42px;box-sizing:border-box}\n.hpRoom *{box-sizing:border-box}\n.hpRoom [hidden]{display:none!important}\n.hpWrap{max-width:min(1120px,calc(60vh + 530px));margin:0 auto}\n.hpRoom button,.hpRoom a{background:none;color:var(--c);font:inherit;font-size:15px;font-weight:680;letter-spacing:normal;line-height:1.4;text-decoration:none;cursor:pointer;border:0;border-radius:0;outline-offset:4px;touch-action:manipulation;margin:0;padding:0;display:inline-block}\n.hpRoom button:focus-visible,.hpRoom a:focus-visible,.hpRoom canvas:focus-visible{outline:2px dashed var(--r);outline-offset:4px}\n.hpMast,.hpMast>div,.hpEnd,.hpButtons,.hpSave,.hpBookline{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px}\n.hpMast{font-size:14px;letter-spacing:.11em;font-weight:700;padding-bottom:13px;margin-bottom:clamp(15px,2.8vh,30px);border-bottom:1px solid var(--border)}\n.hpMast b{color:var(--r);font-weight:900;letter-spacing:.13em}\n.hpMast i{height:1px;width:30px;background:var(--r);transform:rotate(-9deg)}\n.hpMast .hpMini{gap:22px}\n.hpMini button,.hpMini a{font-size:14px;padding:7px 0}\n.hpMini button[aria-pressed=true]{color:var(--r)}\n.hpSpread{display:grid;grid-template-columns:minmax(0,min(53%,calc(80svh * .858 - 12px))) minmax(0,1fr);align-items:center;column-gap:clamp(30px,5.6vw,88px)}\n.hpStage{align-self:start;position:sticky;top:78px;min-width:0;max-width:580px}\n.hpArt{width:100%;height:auto;display:block;aspect-ratio:6/7;scroll-margin-top:82px;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;background:#f7ddad}\nbody.hpSolo .hpArt{scroll-margin-top:12px}\n.hpRoom canvas[data-hp-phase=ready],.hpRoom canvas[data-hp-phase=fly]{touch-action:none;cursor:grab}\n.hpRoom canvas[data-hp-phase=fly]:active{cursor:grabbing}\n.hpNames{display:flex;min-height:42px;gap:0;justify-content:space-around;align-items:center;font-size:13px;color:var(--dim);line-height:1.48;padding:11px 0;border-bottom:1px solid var(--border)}\n.hpNames span{width:33.33%;text-align:center}\n.hpNames span+span{border-left:1px solid var(--border)}\n.hpNames b{color:var(--c);font-weight:780;margin-left:.46em}\n.hpStamp{font-weight:680;letter-spacing:.055em}\n.hpEditor{min-width:0;max-width:452px;padding:16px 0 22px}\n.hpTag,.hpBookline b{font-size:13px;letter-spacing:.16em;color:var(--r);font-weight:750}\n.hpRoom h1,.hpRoom h2{font:700 clamp(30px,3.9vw,53px)/1.26 var(--serif);letter-spacing:.02em;color:var(--c);margin:16px 0 27px;padding:0;text-wrap:balance}\n.hpRoom h2{font-size:30px}\n.hpRoom p{text-wrap:pretty;color:var(--c);font-size:clamp(16px,1.32vw,19px);line-height:1.86;letter-spacing:.02em;margin:0 0 16px}\n.hpRoom .hpGuide{font-size:16px;margin:24px 0 0;padding-top:20px;border-top:1px dashed var(--border)}\n.hpGuide strong{color:var(--r);font-weight:800}\n.hpButtons{justify-content:flex-start;gap:18px;margin:27px 0 16px}\n.hpRoom .hpHot,.hpRoom .hpSoft{font-size:16px;padding:12px 24px;min-height:50px;border:1px solid var(--c);background:var(--c);color:var(--p)}\n.hpRoom .hpSoft{background:transparent;color:var(--c)}\n.hpRoom .hpHot:hover,.hpRoom .hpSoft:hover{background:var(--r);border-color:var(--r);color:var(--p)}\n.hpSent{display:block;border-left:2px solid var(--r);padding-left:12px;margin:0 0 10px;color:var(--r)}\n.hpHint,.hpBookline span{display:block;font-size:13px;color:var(--dim);line-height:1.77;letter-spacing:.01em}\n.hpSave{justify-content:flex-start;gap:4px 16px;margin:0 0 12px}\n.hpSave button{font-size:14px;padding:6px 0;color:var(--r)}\n.hpRead{display:flex;gap:12px 20px;flex-wrap:wrap;padding-top:16px;margin-top:18px;border-top:1px solid var(--border)}\n.hpRead a,.hpRead button,.hpExtra button{color:var(--r)}\n.hpRead a+a,.hpRead button+button,.hpRead button+a{color:var(--dim);font-weight:550}\n.hpExtra{margin-top:24px;padding:22px;background:#f7e4c1;scroll-margin-top:70px}\n.hpExtra p{font-size:16px}\n.hpCabinet{margin:30px 0}\n.hpBookline{border-top:1px solid var(--border);padding:16px 0}\n.hpIndex{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:11px}\n.hpIndex .hpLetter{text-align:left;border-left:3px solid var(--r);padding:12px 17px;background:#f5e5c9}\n.hpLetter small{display:block;font-size:12.5px;margin:0 0 4px;color:var(--dim)}\n.hpLetter b{display:block;font:700 19px/1.55 var(--serif);letter-spacing:.03em}\n.hpLetter:hover{background:#f1d7aa}\n.hpEnd{border-top:1px solid var(--border);margin-top:clamp(25px,4vh,44px);padding-top:18px;gap:8px 20px}\n.hpEnd a,.hpEnd span{color:var(--dim);font-size:14px;padding:6px 0}\n.hpEnd a:first-child{color:var(--r)}\n.hpRoom a:hover,.hpMini button:hover,.hpSave button:hover,.hpRead button:hover{text-decoration:underline;text-underline-offset:4px}\n@media(pointer:coarse){.hpHint span{display:none}}\n@media(max-width:880px){.hpSpread{column-gap:25px}.hpRoom .hpGuide{font-size:15px}.hpRoom .hpSoft,.hpRoom .hpHot{padding:11px 15px}.hpRoom p{font-size:16px}.hpRoom h1{margin:12px 0 18px}.hpNames{font-size:12px}}\n@media(max-width:740px){\n .hpRoom{padding:10px 16px 34px}\n .hpWrap{max-width:480px}\n .hpMast{margin-bottom:12px;padding-bottom:9px;font-size:12px;letter-spacing:.03em}\n .hpMast b{letter-spacing:.07em}\n .hpMast>div,.hpMast .hpMini{gap:9px}\n .hpMast i{width:14px}\n .hpMast button,.hpMast a{font-size:12px;padding:6px 0}\n .hpSpread{display:block}\n .hpStage{position:static;margin:auto;max-width:min(100%,calc(58svh * .858))}\n .hpNames{min-height:34px;padding:8px 0}\n .hpEditor{padding:15px 1px 0;max-width:none}\n .hpRoom h1{font-size:clamp(26px,7.5vw,34px);margin:5px 0 11px}\n .hpTag{font-size:12px;letter-spacing:.125em}\n .hpRoom p{font-size:16px;line-height:1.65;margin-bottom:11px}\n .hpRoom .hpGuide{line-height:1.75;border:0;padding-top:0;margin:8px 0}\n .hpButtons{gap:13px;margin:15px 0 11px}\n .hpButtons .hpSoft,.hpButtons .hpHot{min-height:45px;font-size:15px}\n .hpCabinet{margin:20px 0}.hpBookline{gap:3px;padding:12px 0}\n .hpBookline b,.hpBookline span{font-size:12px;letter-spacing:.015em}\n .hpIndex{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}\n .hpLetter b{font-size:15px}\n .hpIndex .hpLetter{padding:10px}\n .hpEnd{font-size:12px;gap:5px 15px;justify-content:flex-start}\n .hpEnd a,.hpEnd span{font-size:12px}\n}\n@media(max-width:360px){\n .hpRoom{padding-left:12px;padding-right:12px}\n .hpMast,.hpMini button,.hpMini a{font-size:11px}\n .hpNames{font-size:11.5px}\n .hpRoom .hpGuide{font-size:14px}\n .hpRoom p{font-size:15px}\n .hpIndex .hpLetter{padding:7px 5px}\n}\n"};

;
/* 无需联网的动态索引。横屏看影集，竖屏可直接看每位的表演。 */
const Relay=(()=>{
 let stop=()=>{}
 function html(){
   return `<div class="night"><section class="ryOpen">
    <div class="ryTop"><div><span>格鲁莫世界　 /　六地影集</span><h1>换我上场</h1></div>
    <p>35 位居民，轮到谁，谁就有四秒。<br>按下暂停，留在他那一篇里。</p></div>
    <div class="ryTheatre">
     <div class="ryScreen"><video playsinline preload="metadata" src="https://grumo-world.netlify.app/media/b33207655c34453c21.mp4" poster="../../18/格鲁莫世界/assets/relay.webp" aria-label="格鲁莫居民出场选段"></video>
     <button class="ryMovie" aria-label="播放影集"><span>▶</span></button></div>
     <div class="ryInfo"><div class="ryOutside"><div class="ryClue"></div><h2></h2><p></p><span></span></div>
     <div class="ryPaths"></div></div>
    </div>
    <div class="ryKeys"><button data-q="go">播放</button>
    <output>0:00</output><input type="range" aria-label="换我上场放映进度" value="0" min="0" max="140" step=".04">
    <button data-q="voice" aria-label="静音">有声</button><button data-q="large">全屏</button></div>
    <div class="ryChapters">${districts.map(([place])=>`<div><div>${place}</div><div>${lineUp.filter(v=>v.place===place).map(v=>`<button data-actor="${v.id}">${v.name}</button>`).join('')}</div></div>`).join('')}</div>
    <div class="ryBack"><a class="arrow" href="https://grumo-world.netlify.app/media/b33207655c34453c21.mp4" download="格鲁莫 · 换我上场.mp4">保存 2′20″ 横屏影集</a>${link('cast','翻开居民册')}${link('cinema','看完整影片')}</div>
   </section></div>`
 }
 function mount(id){
   stop()
   const parent=$('.ryOpen'),vid=parent.querySelector('video')
   const q=s=>parent.querySelector(s),tag=n=>q('[data-q="'+n+'"]')
   const range=q('input'),button=q('.ryMovie')
   const time=t=>Math.floor(t/60)+':'+p2(Math.floor(t%60))
   let current=-1,raf=0,hold=false,wait=false
   function show(n){
      if(n===current)return
      current=n
      const a=lineUp[n],f=film(a.movie)
      q('.ryClue').textContent=p2(n+1)+' / 35　'+a.place
      q('h2').textContent=a.name
      q('.ryOutside p').textContent=a.voice
      q('.ryOutside span').textContent='选自《'+a.title+'》'
      const location=a.movie==='snap'?({21:'上格',29:'中格',12:'下格'}[a.id]):''
      q('.ryPaths').innerHTML=`<span>${location?location+'　/　':''}${a.name}</span>${link('watch/'+a.movie+'/'+a.at,'从此处看原片','ryContinue')}${link('read/'+a.id,'读《'+get(a.id).title+'》')}${link('person/'+a.id,'居民档案')}`
      $$('.ryChapters button').forEach(b=>{if(+b.dataset.actor===a.id)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')})
   }
   function tick(){
      const t=vid.currentTime||0
      show(Math.min(34,Math.floor(t/4)))
      if(!hold)range.value=t
      q('output').textContent=time(t)
      range.setAttribute('aria-valuetext',time(t)+' / 2:20')
   }
   function animate(){tick();if(!vid.paused&&!vid.ended)raf=requestAnimationFrame(animate)}
   const play=()=>vid.play().catch(()=>{button.querySelector('span').textContent='▶'})
   function pause(){
     parent.classList.remove('ryRunning')
     tag('go').textContent=vid.ended?'重放':'播放'
     button.setAttribute('aria-label','播放影集')
     cancelAnimationFrame(raf);tick()
   }
   button.onclick=tag('go').onclick=()=>vid.paused?play():vid.pause()
   vid.onplay=()=>{
     parent.classList.add('ryRunning')
     tag('go').textContent='暂停'
     button.setAttribute('aria-label','暂停影集')
     cancelAnimationFrame(raf);animate()
   }
   vid.onpause=vid.onended=pause;vid.onseeked=tick
   tag('voice').onclick=()=>{
     vid.muted=!vid.muted
     tag('voice').textContent=vid.muted?'静音':'有声'
     tag('voice').setAttribute('aria-label',vid.muted?'打开声音':'静音')
   }
   tag('large').onclick=async()=>{
     try{
       if(document.fullscreenElement){await document.exitFullscreen();return}
       vid.controls=true
       if(vid.requestFullscreen)await vid.requestFullscreen()
       else if(vid.webkitEnterFullscreen)vid.webkitEnterFullscreen()
       else throw Error('no')
     }catch{vid.controls=false;window.open(asset('relay','mp4'),'_blank','noopener')}
   }
   const normal=()=>{if(!document.fullscreenElement)vid.controls=false}
   document.addEventListener('fullscreenchange',normal);vid.addEventListener('webkitendfullscreen',normal)
   range.oninput=()=>{vid.currentTime=Number(range.value);tick()}
   range.onpointerdown=()=>{hold=true;wait=!vid.paused;vid.pause()}
   const resume=()=>{if(!hold)return;hold=false;if(wait)play();wait=false}
   range.onchange=range.onlostpointercapture=range.onpointerup=range.onpointercancel=resume
   const go=(num,start=true)=>{
      const n=Math.max(0,lineUp.findIndex(u=>u.id===Number(num)))
      if(start||n>0)vid.currentTime=n*4
      show(n);tick()
      if(start)play()
   }
   $$('.ryChapters button').forEach(b=>b.onclick=()=>{
     go(b.dataset.actor)
     if(q('.ryScreen').getBoundingClientRect().top<0)q('.ryTheatre').scrollIntoView({block:'start'})
   })
   const init=()=>go(id,false)
   if(vid.readyState>=1)init();else{show(0);vid.onloadedmetadata=init}
   stop=()=>{
     vid.onloadedmetadata=vid.onpause=vid.onended=vid.onplay=vid.onseeked=null
     document.removeEventListener('fullscreenchange',normal)
     vid.removeEventListener('webkitendfullscreen',normal)
     cancelAnimationFrame(raf);vid.pause();stop=()=>{}
   }
 }
 return {html,mount,unmount:()=>stop()}
})()

;
/* Entries are indexed by a role in the audience. Keep the first read spoiler free. */
const Playhouse=(()=>{
 const pages={pass:'../../18/格鲁莫世界/你先过.html#hall',rift:'../../18/格鲁莫世界/替我吹一声.html#hall/pen',rub:'../../18/格鲁莫世界/一张票的背面.html#hall/select',kite:'../../18/格鲁莫世界/第100张凭条.html#hall',beam:'../../18/格鲁莫世界/替我值一晚.html#hall',wheel:'../../18/格鲁莫世界/画里的那位请入座.html#hall',postclub:'../../18/格鲁莫世界/倒着长的邮局.html#write',patch:'../../18/格鲁莫世界/补一轮落日.html',fifthway:'../../18/格鲁莫世界/第五条路.html',bank:'../../18/格鲁莫世界/白纸河加映场.html',book:'../../18/格鲁莫世界/河的另一面.html',weather:'../../18/格鲁莫世界/雨落在了别处.html',mime:'../../18/格鲁莫世界/替我演一遍.html',slit:'../../18/格鲁莫世界/两毫米的戏.html'}
 const stops=[
  ['rub','一张票的背面','替朋友排一场戏','从每个地方各选一位，排进六个座位。三十六秒以后，收票人来决定把哪一页翻到背面。','开始留座',pic('rub','一版九格小戏'),'<a class="arrow" href="../../18/格鲁莫世界/一张票的背面.html#hall">从第一幕看</a>'],
  ['pass','你先过','把日出让给另一个人','两个人各按住桥的一边。谁先松开，山上的天气就听谁的。选一只没睡的眼睛，把一小场雨寄出去。','开始双人放映',pic('pass','蒂洛和第三位乘客'),'<a class="arrow" href="../../18/格鲁莫世界/你先过.html#hall/paper">我拿到了桥票</a>'],
  ['rift','走调','一人画风，一人收信','在八个点之间连一笔。把八位口令或会动的信交给另一个人，由他选一只眼睛接信。四只眼睛，四种相遇。','画出第一声',pic('rift','瑞德和维洛'),'<a class="arrow" href="../../18/格鲁莫世界/替我吹一声.html#hall/open">读一封信</a>'],
  ['wheel','画里的那位，请入座','到第一排客串一回','画一位同伴，坐进两位老朋友中间。风把它吹走了。再见到它时，连你也未必认得出来。','画一笔，放映七幕',pic('wheel','鹤岚与斯尼一起封信'),'<a class="arrow" href="../../18/格鲁莫世界/wheel.pdf" target="_blank" rel="noopener">看八页小书</a>'],
  ['kite','第100张凭条','替失物画一阵风','半张寻人单从柜台里探出一个角。手指从左往右，送它去一根晾衣绳，送上石阶，或者干脆送回起点。','从第一张看起',pic('kiteEven','洛尼与柯奇在半山腰相遇'),'<a class="arrow" href="../../18/格鲁莫世界/纸龙走起来.html#hall">用双手舞一条纸龙</a>'],
  ['beam','替我值一晚','把两场梦接起来','正片散场，三位居民都睡着了。上半夜，你把灯留给谁？下半夜，朋友的梦里会多出一样东西。','看《再往左一点》',pic('beam','格鲁把一轮缺了角的太阳投到诺眠身上'),'<a class="arrow" href="../../18/格鲁莫世界/借一盏纸灯.html">抽拉纸剧场</a>'],
  ['postclub','一会儿有多长？','给一个人寄信','按住红纸，等你心里的一会儿过去。另一位有自己的一会儿。两个答案差在哪儿，信就落在哪儿。','寄信',pic('airdesk','竖起耳朵等一会儿'),'<a class="arrow" href="../../18/格鲁莫世界/倒着长的邮局.html">先看两部戏</a>'],
  ['patch','补一轮落日','到窗台底下帮个忙','海景图册里有个圆洞。试试蓝纸，再换一张。最后，转一转那片红纸。','去补书',pic('mend','赛拉带来有缺口的红纸'),'<a class="arrow" href="../../18/格鲁莫世界/mend.pdf" target="_blank" rel="noopener">取走纸样</a>'],
  ['fifthway','第五条路','往身后看','拉动红纸，让四只眼睛看同一个地方。身后的小路只出现一会儿。','去岔路口',pic('road','眼睛聚在一起时，欧泊悄悄滚过去'),link('read/2','读维洛的故事')],
  ['bank','白纸河加映场','两个人来排片','放映《水开了》。第一位观众决定水上水下各留几只眼，第二位决定红纸给谁。片单当场就换了。','进放映场',pic('oneEye','被一张红纸隔开的河面和河底'),'<a class="arrow" href="../../18/格鲁莫世界/借一只眼睛.html" target="_blank" rel="noopener">只玩接力</a>'],
  ['book','河的另一面','把书掉个头','从两面封面各读一回。到两个人碰面的地方，试着在叶子上敲几下，听听谁会回话。','翻一翻',pic('banks','黄叶上和黄叶下的两个演奏者'),'<a class="arrow" href="../../18/格鲁莫世界/banks.pdf" target="_blank" rel="noopener">取双向纸书</a>'],
  ['mime','替我演一遍','做一场动作导演','给费兹画一笔。卷毛会学走这个动作。把演出留给另一个人，等他画回第二笔，再看两个演员互换动作。','我来画一笔',pic('echoTop','费兹看着卷毛一跃而起'),link('watch/echo','先看电影')],
  ['slit','两毫米的戏','推一推纸剧场','一张透明片，给两扇窗换动作。向左推或向右推，先跳起来的就换了人。停下时，会有东西从画里掉出来。','推一推',pic('echoSeats','奈特目不转睛地看费兹表演'),'<a class="arrow" href="../../18/格鲁莫世界/echo.pdf" target="_blank" rel="noopener">带走双层纸样</a>'],
  ['weather','雨落在了别处','留一扇窗听雨','先擦亮四扇窗。最后一扇窗里，哪个怪物会听见下雨？可以把这场雨留给第二个人，请他来选结局。','去擦窗',pic('rain','奎因和倒伞边的索尔'),link('watch/rain','看《第五把伞》')+'<a class="arrow" href="../../18/格鲁莫世界/第五把伞画册.html" target="_blank" rel="noopener">翻页读画</a>'],
  ['keep','替山保管一声','托住鲁音的歌','按住红纸，替蓝粒减速。落在谁家，响不响，决定今晚谁做哪一场梦。','上山接一声',pic('hush','鲁音与露米衔着红纸走过午睡的山洞'),link('watch/hush','看《小心轻放》')+'<a href="../../18/格鲁莫世界/hush.pdf" target="_blank" rel="noopener" class="arrow">双人纸戏</a>'],
  ['cove','把水位借给我','替小鱼开升降机','岸上的楼房没有楼梯。帮三条鱼把东西送到窗前。水每升一层，敲开的是另一篇故事。','接一位乘客','<canvas id="pyCove" width="720" height="760" role="img" aria-label="悠娜低下长脖子，水面托着一位乘客"></canvas>',link('watch/tide','看末班船')],
  ['cut','从这儿拆','借斯尼的嘴','给一封信剪出一条路。剪口怎么拐，信里的世界就怎么长。三种拆法，三枚剧照邮票。','挑一条纸路','<canvas id="pyCut" width="960" height="900" role="img" aria-label="斯尼沿着山脊拆信"></canvas>',link('watch/bloom','先看前篇')],
  ['lost','失物坡晚班','当一晚柜员','三件失物，三位主人。试着把蓝袜子交给欧泊。等柜员下班，看看袜子里还剩多少昨晚。','拼一张凭条','<canvas id="pyLost" width="840" height="700" role="img" aria-label="齐格看守三件失物"></canvas>','<a class="arrow" href="../../18/格鲁莫世界/lost.pdf" target="_blank" rel="noopener">剪开玩</a>'],
  ['camera','白纸河照相馆','给怪物照张相','先拍一位快要眨眼的客人。再拍两张，翻过来读相纸背面的事。换个次序，收到照片的人也会变。','按下快门','<canvas id="pyRiver" width="840" height="630" role="img" aria-label="菲娅正在拍照"></canvas>','<a class="arrow" href="../../18/格鲁莫世界/river.pdf" target="_blank" rel="noopener">纸上拍照</a>'],
  ['dock','半拍码头','听一听木头','木阶总比露米的脚步慢半拍。等它回上一声，再敲下一块。到了对岸，留一段你编的回声。','往河边走',pic('p30','河中央的木阶'),link('read/30','露米的故事')],
  ['ticket','返场回信','替空座留点东西','散场后，一直空着的座位上多了一样东西。把它留给一位居民，跟着去读他的回信。','挑一位收信人',pic('rc','悬在两席之间的金吉'),'<a class="arrow" href="../../18/格鲁莫世界/tickets.pdf" target="_blank" rel="noopener">纸票</a>'],
  ['flip','轮到你眨眼','给星星放个慢镜头','手指翻过四十八页，山上才过了两秒。翻到第几页，奈特就再也躲不过那颗星星？','翻开拇指书',`<img alt="奈特仰头看星星" src="${asset('thumb41','jpg')}">`,'<a class="arrow" href="../../18/格鲁莫世界/flip.pdf" target="_blank" rel="noopener">装订纸样</a>']
 ]
 function html(){
   return `<section class="wrap data pyHouse">${head('格鲁莫世界　 /　互动剧场','把故事交到你手里','想给怪物拍照，还是替他们值晚班？选一件小事做，看看明天谁会来。')}
    <div class="pyShelf">${stops.map(([route,title,part,lead,label,art,extra],i)=>`<article>
       <a class="pyScene" ${pages[route]?'href="'+pages[route]+'" target="_blank" rel="noopener"':'href="#'+route+'"'} aria-label="${title}">${art}</a>
       <div class="pySheet"><div class="eyebrow">${p2(i+1)}　 /　${part}</div>
       <h2><a ${pages[route]?'href="'+pages[route]+'" target="_blank" rel="noopener"':'href="#'+route+'"'}>${title}</a></h2><p>${lead}</p>
       <div class="actions">${pages[route]?'<a class="solid" href="'+pages[route]+'" target="_blank" rel="noopener">'+label+'</a>':link(route,label,'solid')}${extra}</div></div>
     </article>`).join('')}
     <div class="pyLast"><div class="eyebrow">纸上剧场　 /　邀请两个人</div><h2>请背对背画。</h2>
       <p>一人画怪物捡到的东西，一人画结局。把两幅画拼在一起，缺的那一段，你们一人补一句。</p>
       <a class="arrow" href="../../18/格鲁莫世界/lost.pdf" target="_blank" rel="noopener">取走失物坡第四页</a></div>
    </div>
   </section>`
 }
 function mount(){
   const top=$('#pyCove').getContext('2d');top.lineCap=top.lineJoin='round';top.translate(0,-86)
   TideCove.setup().house(top,1.58,1,2)
   BowCuts.make()($('#pyCut').getContext('2d'),1,.581,0,null,1.69)
   const c=$('#pyLost').getContext('2d')
   c.scale(.875,.875)
   LostDesk.make(LostArt.makeKit()).draw(c,3.06,{pick:1,stage:0,phase:'desk'})
   const view=PhotoRoom.album.view([0,105],840)
   $('#pyRiver').getContext('2d').drawImage(view,0,0)
 }
 return {html,mount}
})()

;
let playlist=false
const extPics=['gaze','plant','clock']
function visit(i){
 i=Math.min(5,Math.max(0,i||0))
 const c=city[i]
 return `<section class="wrap data">${head('来访人间　 /　空间篇','各忙各的','他们偶尔来到人类的城市。六个场景取材于上海的日常，均为布展概念图。现场条件与实物效果待验证。')}
 <div class="tabs">${city.map((c,j)=>link('city/'+j,c[2],i==j?'on':'')).join('')}</div>
 <div class="split scene">${pic('city'+i,c[1])}<article><div class="eyebrow">${p2(i+1)}　/　06</div><h2>${c[1]}</h2><p>${c[3]}</p><small>${c[4]}</small>${faces([c[0]])}${link('city/'+((i+1)%6),'下一处')}</article></div>
 <div class="sub"><h2>视角模拟</h2><small>动态演示，非现场实拍</small></div><div class="demos">${['gaze','turn','clock'].map((n,j)=>`<article><video playsinline preload="none" controls poster="${asset(extPics[j])}" src="${asset(n,'mp4')}"></video><h3>${['书格里的视线','转个弯，又一只','三座城的作息'][j]}</h3></article>`).join('')}</div></section>`
}
function ticketPage(id,reply){
 const c=get(id)||get(ticketId)||get(1),j=Number(reply),r=returns[j]
 ticketId=c.id;save()
 return `<section class="wrap data">${head('返场　 /　把空位留给谁','这里还有一个位置','挑一位同伴，给椅子留一样东西。翻开票背，读到这一次的回信。可把票存为图片，请另一个人接着选。')}
 <div class="ticketgrid"><div>
 <div class="paperTicket"><div class="stub"><span>格鲁莫戏院</span><b>${p2(idx(c)+1)}</b><em>座</em></div>
 <div class="tickBody">${personImage(c.id)}<div><div class="eyebrow">${c.place}</div><h3>${c.name}</h3><p>为你留一个位置。</p><small>${r?r.token:'待回信'}</small></div></div></div>
 <div class="row pick"><label for="for">同伴</label><select id="for">${parts.map((p,index)=>`<option value="${p.id}" ${p.id==c.id?'selected':''}>${p2(index+1)}　${p.name}</option>`).join('')}</select>${link('person/'+c.id,'认识它')}</div>
 <div class="actions"><button class="solid" id="export">保存邀请票</button>${link('read/'+c.id,'读同伴的故事')}</div><small>阅读进度只存于本机，领票无需留下姓名。</small><div class="files"><a class="arrow" href="../../18/格鲁莫世界/tickets.pdf" target="_blank" rel="noopener">35 张双面票根 · PDF</a><small>用 A4 纸，实际大小，长边翻转。</small></div>
 </div>
 <article class="reply"><h3>散场时，在座位上留下……</h3><div class="tabs choices">${returns.map((v,i)=>link('ticket/'+c.id+'/'+i,v.token,i===j?'on':'')).join('')}</div>
 ${r?`<div class="letter"><div class="eyebrow">${r.who}的回信</div><h2>${r.name}</h2><p>${r.part}</p><p>${r.after}</p><small>${r.seed}</small><div class="actions">${link('after/'+j,'走进《'+afters[j].title+'》','solid')}${link('ticket/'+c.id,'换一封','plain')}</div></div>`:pic('open','空椅留给谁')}
 </article></div></section>`
}
async function exportTicket(){
 const c=get(ticketId),j=Number(location.hash.split('/')[2]),r=returns[j]
 const canvas=document.createElement('canvas');canvas.width=1680;canvas.height=900
 const g=canvas.getContext('2d'), paper='#fff5d9',ink='#0b3068',red='#d83920'
 const draw=(t,x,y,px,b=false,color=ink)=>{g.fillStyle=color;g.font=(b?'bold ':'')+px+'px "Microsoft YaHei","PingFang SC",sans-serif';g.fillText(t,x,y)}
 g.fillStyle=ink;g.fillRect(0,0,1680,900);g.fillStyle=paper;g.fillRect(42,42,1596,816)
 g.fillStyle=red;g.fillRect(42,42,300,816)
 g.fillStyle=ink;for(let y of [43,858]){g.beginPath();g.arc(342,y,35,0,Math.PI*2);g.fill()}
 draw('格鲁莫戏院',75,165,45,true,paper)
 draw(p2(idx(c)+1),80,505,174,true,paper);draw('座  位',109,625,51,false,paper);draw('GRUMO',102,790,44,true,paper)
 const [x,y,a,n='crowd',w=1122,h=1402]=coords[c.id],image=new Image(),size=Math.min(w,h,a)
 image.src=ticketArt[n];await image.decode()
 g.save();g.beginPath();g.arc(670,434,258,0,Math.PI*2);g.clip()
 g.drawImage(image,Math.max(0,Math.min(x-size/2,w-size)),Math.max(0,Math.min(y-size/2,h-size)),size,size,412,176,516,516);g.restore()
 draw(c.place,980,198,46,true,red);draw(c.name,974,343,83,true)
 draw('为你留一个位置。',980,464,51)
 draw(r?r.token:'想请你一起看一场戏。',980,591,42,true,red)
 draw('格鲁莫世界     /     多出来的那张票',437,789,38,true)
 draw(r?r.name:'第一卷',1130,789,36,false)
 const aTag=document.createElement('a');aTag.download='格鲁莫邀请票_'+c.name+'_'+(r?r.token:'入场')+'.png';aTag.href=canvas.toDataURL('image/png');aTag.click()
}
function business(){
return `<section class="wrap data pitch">
${head('GRUMO　 /　合作提案','把一张票交到下一个人手里','格鲁莫是一群生活在自己世界里的怪家伙。想有人陪、怕被看见、舍不得说再见，这些成年人熟悉的心事，会在它们身上变成看得见的怪事。')}
<div class="actions" style="margin:0 0 32px"><a class="solid" href="../../18/格鲁莫世界/一张票的背面.html#hall">从全员小剧场开始　/　3′30″</a><a href="../../18/格鲁莫世界/一张票的背面.html#hall/route">查 35 位角色、影像、互动和纸样</a><a href="../../18/格鲁莫世界/intro.pdf" target="_blank" rel="noopener">16 页合作读本</a></div><nav class="quickpitch" aria-label="合作提案目录"><span>跳读</span><button data-pitchgo=".rubpitch">全员巡演</button><button data-pitchgo=".passpitch">双人放映</button><button data-pitchgo=".riftpitch">哨信放映会</button><button data-pitchgo=".wheelpitch">七幕特别场</button><button data-pitchgo=".kitepitch">纸龙双人场</button><button data-pitchgo=".beampitch">夜场交班</button><button data-pitchgo=".postpress">书店双人场</button><button data-pitchgo=".riverpitch">白纸河选片</button><button data-pitchgo=".experience">观众如何回来</button><button data-pitchgo=".testscreen">试映观察</button><button data-pitchgo=".firstseason">合作与预算</button></nav><section class="pitchintro split rubpitch">${pic('rub','九幕小剧场组成的邮票版张')}<div><div class="eyebrow">一张票的背面　 /　线下试映</div><h2>散场以后，谁会收到下一张票？</h2>
<p>检票落下的圆纸片，在六处地方换了三十五个用处。每位居民演六秒。放映整卷只要三分半，也能选一地单看。</p>
<p>把暗号票的心事面朝上。请观众每地挑一句，翻面才认出六位演员。把六组号码带给没来的朋友，对方在封面输入票号，就能放映这 36 秒，翻返场故事，换一位演员再回赠。</p>
<p>六地分别有 6、6、6、6、5、6 位居民，能排出 38,880 种六人阵容。它们共用 35 幕原画。试映时请观察收票人愿不愿意换人、翻故事、再约别人。没有联网记录，也没有假定转化率。</p>
<div class="actions"><a class="solid" href="../../18/格鲁莫世界/一张票的背面.html#hall/select">亲手编一场</a><a href="../../18/格鲁莫世界/rub.pdf" target="_blank" rel="noopener">44 页返场故事集</a><a href="../../18/格鲁莫世界/rub-seats.pdf" target="_blank" rel="noopener">打印 36 张暗号票</a><a href="../../18/格鲁莫世界/一张票的背面.html" download>离线全卷</a></div></div></section>
<section class="pitchintro split passpitch"><div><div class="eyebrow">没睡的山　 /　书店试演提案</div><h2>一座桥，<br>三种日出。</h2><p>蒂洛谁也不肯先过桥。放映到第 44 秒，把手机递给相邻的两个人。两人各按一边，再松开。</p><p>先松左边，芦苇来帮忙。先松右边，靠一滴露水。两人一起让路，山里就升起两股雾。过了桥，下一部《天刚亮了一下》会沿用他们选出的天气。</p><p><strong>一张纸能把故事带出书店。</strong>带走同一张桥票，回家再看一次。散场后，观众选一只眼睛，为没来的人留一场雨。对方打开来信就能重看寄信人的版本。</p><p>试演时先观察两件事。没有提示，观众能否说出自己的动作改变了什么？收到信的人，会不会再约一位同伴过桥？</p>
<div class="actions"><a class="solid" href="https://grumo-world.netlify.app/media/4a7db2c51aa4e229e9.mp4" target="_blank" rel="noopener">先看 48 秒三屏演示</a><a href="../../18/格鲁莫世界/你先过.html#hall">双片连映　/　1′48″</a><a href="../../18/格鲁莫世界/你先过.html#hall/bridge">从第 44 秒试</a><a href="../../18/格鲁莫世界/pass-book.pdf" target="_blank" rel="noopener">合作读本 ↗</a><a href="../../18/格鲁莫世界/pass-stage.pdf" target="_blank" rel="noopener">双人纸剧场 ↗</a><a href="../../18/格鲁莫世界/pass-form.pdf" target="_blank" rel="noopener">试演记录单 ↗</a></div></div>
<a href="../../18/格鲁莫世界/你先过.html#hall" style="text-align:center">${pic('pass','蒂洛站在独木桥两侧').replace('<img ','<img style="display:inline-block;width:min(76%,357px);aspect-ratio:9/16;object-fit:cover;height:auto" ')}</a></section>
<section class="pitchintro split riftpitch"><a href="../../18/格鲁莫世界/替我吹一声.html#hall" style="display:block;text-align:center">${pic('rift','倒着长的邮局新作《走调》').replace('<img ','<img style="display:inline-block;height:auto;width:min(80%,363px);aspect-ratio:9/16;object-fit:cover;" ')}</a><div><div class="eyebrow">风口特别场　 /　银幕、纸卡与第二位观众</div><h2>一封信，走出放映厅。</h2>
<p>瑞德替别人传话，自己一开口就走调。电影里，维洛用四根茎回答他。灯亮以后，观众可以借走他那道黑缝，把自己的心事吹给一个没到场的人。</p>
<p><strong>现场演示约三分钟。</strong>先放 88 秒《走调》。一人随手画一条线，把八位口令抄到纸卡下联。另一人输入后，能听见同一串高低音。点不同的眼睛，欧泊会跑到失物窗口、岔路、河边或剧场。</p>
<p>四个结尾各引出一篇连载。回信时，前三个音仍认得出写信人，末五个音由刚才遇见的居民改写。没有第二台设备，也能把纸卡或一封可离线放映的小网页带走。</p>
<p><strong>书店或小型影展可先试一场。</strong>场地方提供屏幕、桌椅和纸卡印刷，创作方提供放映文件、四张纸样与离线收信页。现场可分别记录领卡、完成拆信和主动回信的组数，口令由观众保留。放映授权和纸品销售分开洽谈。</p>
<div class="actions"><a class="solid" href="https://grumo-world.netlify.app/media/2deb97e747110fb4a3.mp4" target="_blank" rel="noopener">先看 52 秒横屏演示</a><a href="../../18/格鲁莫世界/替我吹一声.html#hall">放一场《走调》</a><a href="../../18/格鲁莫世界/替我吹一声.html#hall/open">示范拆信</a><a href="../../18/格鲁莫世界/rift.pdf" target="_blank" rel="noopener">四封双人纸哨信</a><a href="../../18/格鲁莫世界/rift-host.pdf" target="_blank" rel="noopener">双人试演手册</a></div></div></section>
<div class="pitchintro split">${pic('map','六地故事地图')}<div><div class="eyebrow">第一卷　 /　多出来的那张票</div><h2>让配角接着演。</h2>
<p>一张红纸在山顶被当成太阳。到鲁音嘴上，它成了弹面包屑的跳板。下山时，两只鸟又用它抬一粒太重的歌。到了码头，鱼要拿它当船票。三个故事里，上一位主角的麻烦，恰好是下一位的机会。</p>
<p>鲁音唱，露米送，你来决定这一声落在哪儿。轻轻一放，奈特和星星可以一起睡个好觉。手一松，屋顶把它吵醒了。你可以把亲手送出的这一声带走，朋友拆开回信，会看见你刚才托纸的动作。</p>
<p>每一篇只改变一件小事。布莱的票掉了一个圆点，下一位却拿它当成了别的东西。35 位居民轮流当一次主角，最后一位又把故事交给第一位。</p>
<p>${link('relay','35 位居民的出场影集')}按故事顺序逐一放映，点名字能找到原片里的那一刻。放映室另列 ${nr} 段影像，含一段试剪。首轮合作建议先做一次试映，配一套双人纸戏，观察散场后观众会把哪位配角带回家。</p>
<div class="actions">${link('read/1','第一篇','solid')}${link('keep','直接进山')}<a href="../../18/格鲁莫世界/格鲁莫随身刊.html" target="_blank" rel="noopener">看第一期随身刊</a><a href="../../18/格鲁莫世界/格鲁莫随身刊.html" download>保存随身刊</a></div></div>
</div>
<section class="rnchain echopitch wheelpitch"><div class="echo_art"><a href="../../18/格鲁莫世界/画里的那位请入座.html#hall">${pic('wheel','观众画的小鱼被两只鸟当成了信封上的封口贴')}</a><div>${pic('wheelMorning','同一幅画后来成了太阳')}${pic('wheelRiver','最后它还钻进了菲娅的合影')}</div></div><div><div class="eyebrow">观众来演　 /　画里的那位，请入座</div>
<h2>一张票，能坐几个人？</h2>
<p>布莱和皮可之间有个空位。观众在票上画了一条鱼。风一吹，小鱼就跟着十二位居民演了七幕戏。在邮局，两只鸟想拿它封信。在山顶，谁也没想到它会准时升起。</p>
<p>散场后，选一个舍不得离开的地方。六个地方各有一封信。朋友在原画上添一笔浅色，两个人的画就会一起登台。回信揭开另一位居民的心事，再翻一页，轮到它当主角。</p>
<p>首场可以借书店的一张桌子。桌上放一支笔、一叠纸和一台能打印的电脑。请两位观众把合演的故事折成八页书，选一页当下次放映的邀请。记下他们选了哪一页，再看下一场有谁带着这本书回来。</p>
<div class="actions"><a href="../../18/格鲁莫世界/画里的那位请入座.html#hall" class="solid">进剧场画一笔</a><a href="../../18/格鲁莫世界/画里的那位请入座.html" download>带走离线剧场</a><a href="../../18/格鲁莫世界/wheel.pdf" target="_blank" rel="noopener">读八页小书</a><a href="../../18/格鲁莫世界/wheel-fold.pdf" target="_blank" rel="noopener">印一张 A4 折页</a><a href="../../18/格鲁莫世界/wheel-tickets.pdf" target="_blank" rel="noopener">六张双人散场票</a></div></div></section>
<section class="rnchain echopitch kitepitch"><div class="echo_art"><a href="../../18/格鲁莫世界/第100张凭条.html#hall">${pic('kite','凭条丢掉的半张，挂在洛尼头上')}</a><div>${pic('kiteSlip','齐格又开出一张寻人单')}${pic('kiteEven','洛尼和柯奇终于一样高')}</div></div><div><div class="eyebrow">失物坡　 ／　双幕动画与纸剧场</div>
<h2><span style="display:inline-block">丢了半张纸，</span><span style="display:inline-block">长出一条龙。</span></h2>
<p>柜员齐格每咬开一张凭条，就丢掉半张。补开的凭条也丢了半张。等他攒够一摞，柜台底下有个小家伙，头上长出了另外一摞。</p>
<p>80 秒里，一张凭条串起《丢了半张》和《长高一阵》。纸龙带着洛尼飞到山顶，终于和柯奇一样高。风小了，柯奇也往下走。看完的人用手指画一阵风，替齐格送出寻人单。风经过白羽毛、蓝声粒或草籽，捎上一件，再落到三处中的一处。落点决定看哪一段 8 秒动画，顺路捎的东西决定凭条背面读到哪一篇。三段小戏，九篇故事，保存的凭条上还有那条手画的路。</p>
<p>书店可以把柜台当成招领处。两位读者用一张 A4 纸做一条龙，一人拿头，一人拿尾，试着让两双眼睛一样高。散场时请他们带走一张纸样。下场凭纸龙上的红圆片参加《最轻的奖牌》，看多少组带它回来。屏上可以先试，纸样的耐折和手感还需打样。</p>
<div class="actions"><a href="../../18/格鲁莫世界/第100张凭条.html#hall" class="solid">看正片，再送一阵风</a><a href="../../18/格鲁莫世界/纸龙走起来.html#hall">双手舞纸龙</a><a href="../../18/格鲁莫世界/kite-paper.pdf" target="_blank" rel="noopener">印一张 A4</a><a href="../../18/格鲁莫世界/第100张凭条.html" download>带走影片与三场小戏</a>${link('read/5','接着读《最轻的奖牌》')}</div></div></section>
<section class="rnchain echopitch beampitch"><div class="echo_art"><a href="../../18/格鲁莫世界/替我值一晚.html#hall">${pic('beam','灯该摆在谁的正中间？')}</a><div>${pic('beamDisc','上半夜选了格鲁，珀恩的幕布下多了一轮纸太阳')}${pic('beamWhite','上半夜选了珀恩，月牙上开出了花')}</div></div><div><div class="eyebrow">散场以后　 /　再往左一点</div>
<h2>灯灭了，谁替他们值夜？</h2>
<p>三个人物的故事可以接成同一个夜晚。格鲁一心要把灯摆正，诺眠只想睡个好觉。等珀恩摸黑赶来，灯已经灭了。刚才还在抢地盘的诺眠，悄悄给他垫了一个枕头。</p>
<p>放完 96 秒正片，第一位观众挑一场梦。第二位接过离线信，能把第一场梦里的东西送进另一位的梦。先点格鲁，再点珀恩，台上的太阳不肯下班。先点珀恩，再点诺眠，月亮里会开花。三场短梦有六种交接次序，每种都带回一张不同的双人票和一篇后续故事。</p>
<p>可以和书店试办一场双人夜场。两个人各领一张抽拉纸灯，先在纸上替朋友选好灯的位置，散场再交换。观察有多少人能说出朋友留下了什么，有多少人主动去读下一篇。纸灯已有 A4 印样，裁切与拉动手感待实物试验。</p>
<div class="actions"><a href="../../18/格鲁莫世界/替我值一晚.html#hall" class="solid">点灯放映</a><a href="../../18/格鲁莫世界/替我值一晚.html" download>带走交班剧场</a><a href="../../18/格鲁莫世界/借一盏纸灯.html">试拉纸灯</a><a href="../../18/格鲁莫世界/beam-paper.pdf" target="_blank" rel="noopener">印一张 A4</a>${link('watch/bloom','接着看《晚到的一束花》')}</div></div></section>
<section class="rnchain echopitch postpress"><div class="echo_art"><a href="../../18/格鲁莫世界/倒着长的邮局.html">${pic('airdesk','耳朵交叉，纸书发出笑声')}</a><a href="../../18/格鲁莫世界/第五条路.html" target="_blank" rel="noopener">${pic('road','欧泊滚进了夜里')}</a></div>
<div><div class="eyebrow">书店双人场　 /　倒着长的邮局</div><h2>两个人的“一会儿”，会一样长吗？</h2>
<p>先放《涨潮了》和《省下的一口气》。修伊的书里掉出一轮落日，伊芙拿它包住了笑声。两场戏看完，观众接过同一片红纸。</p>
<p>两个人各等自己心里的一会儿。早拆、同时拆、迟拆，纸片会落在不同地方。两次松手能演出九个小故事，每一封都有下一位居民来收。缺少的那个人，可以晚几天再拆信。</p>
<p>书店可把修补铺的两张纸夹进阅读桌上的图册。请读者转动一轮有缺口的落日，领走缺口指向的那封信。下次见面，先听他讲这封信到了谁手里，再决定给哪位居民办下一场。</p>
<div class="actions"><a class="solid" href="../../18/格鲁莫世界/倒着长的邮局.html">进双人场</a><a href="../../18/格鲁莫世界/补一轮落日.html" target="_blank" rel="noopener">试补图册</a><a href="../../18/格鲁莫世界/第五条路.html" target="_blank" rel="noopener">走第五条路</a></div></div></section>
<section class="rnchain echopitch riverpitch"><div class="echo_art"><a href="../../18/格鲁莫世界/白纸河加映场.html">${pic('oneEye','沐澄把一只眼睛留在水底')}</a><a href="../../18/格鲁莫世界/河的另一面.html" target="_blank" rel="noopener">${pic('banks','从两头读到同一片黄叶')}</a></div><div><div class="eyebrow">两人选片　 /　白纸河加映场</div><h2>下一场，由两个人选。</h2>
<p>先让两个人一起看 72 秒的《水开了》。一人决定两只眼睛各留在水上还是水下，再把红纸交给同伴，挑菲娅的一只眼睛来接。试着只换最后一下，看看谁来演下一场。</p>
<p>四种视野、五处接纸位置，合出 20 篇小故事。每篇都把一位居民带到台前，选中一部他演过的片子。散场时能带走两场的节目单。单独保存的互动页也能交给下一位接着玩。</p>
<p>书店可以从《河的另一面》的两个封面各开一场朗读，读到同一片黄叶时交换书。可以先看同伴愿不愿意接纸、哪种结局让人留下看加映、过几天还记得谁，再决定下一本双面书的主角。</p>
<div class="actions"><a href="../../18/格鲁莫世界/白纸河加映场.html" class="solid">进去试演</a><a href="../../18/格鲁莫世界/两人排片.html">用纸卡排片</a>${link('watch/breath','只看短片')}<a href="../../18/格鲁莫世界/借一只眼睛.html" target="_blank" rel="noopener">借一只眼睛</a><a href="../../18/格鲁莫世界/河的另一面.html" target="_blank" rel="noopener">互动双面书</a></div>
<div class="actions"><a class="arrow" href="../../18/格鲁莫世界/banks.pdf" target="_blank" rel="noopener">A5 纸书双向版　/　后半倒印，请从两头读</a></div></div></section>
<section class="rnchain echopitch"><div class="echo_art"><a href="#watch/echo">${pic('echoTop','楼上，费兹看着自己掉下的卷毛先跳起来')}</a><a href="../../18/格鲁莫世界/两毫米的戏.html" target="_blank" rel="noopener">${pic('echoSeats','楼下，奈特在用眼睛鼓掌')}</a></div><div><div class="eyebrow">从银幕到手上　/　失物坡小剧团</div><h2>一根毛也能有自己的观众。</h2>
<p>在《别逗我》里，费兹靠一根会模仿自己的毛，挣到了第一笔演出费。到了《还有一个演员》，这位搭档忽然抢先跳了一下。费兹愣住，第一次轮到他学别人。</p>
<p>散场后请两位观众各画一笔。起初，费兹演你的动作，卷毛演朋友的。演到一半，它们换了过来。两人可以把这场独一份的小戏留在手机里。</p>
<p>同一组动作也能印成两层纸剧场。推一张透明片，楼上换演员，楼下七只眼睛跟着转。适合与独立书店、影展做随票小样，先核对打样的清晰度，再看拿到的人会不会把它交给旁边的人再推一次。</p>
<div class="actions">${link('watch/echo','看一分钟','solid')}<a class="arrow" href="../../18/格鲁莫世界/替我演一遍.html" target="_blank" rel="noopener">两人各画一笔</a><a class="arrow" href="../../18/格鲁莫世界/两毫米的戏.html" target="_blank" rel="noopener">试推纸片</a><a class="arrow" href="../../18/格鲁莫世界/echo.pdf" target="_blank" rel="noopener">A4 打样稿</a></div></div></section>
<section class="rnchain"><div class="eyebrow">放映之后　 /　两位观众接着演</div><h2>第一位留下雨，第二位选结尾。</h2>
<p>第一位观众在五扇窗里擦亮四扇，留下的那扇窗决定雨落在谁家。把小报交给另一位观众，奈特的一滴雨就有了两种去处。把草叶抬高，弥拉用睫毛接住整片星光。往下压，星星钻进蒂洛的条纹里。</p>
<p>五个雨天番外分出十个结尾，各自连到第一卷不同的居民故事。做一场试映时，可以记录第二个人有没有打开、选了哪一条路、读完后记住了谁。放映和阅读都能离线完成。</p>
<div class="actions"><a class="solid" href="../../18/格鲁莫世界/雨落在了别处.html" target="_blank" rel="noopener">试一次双人接力</a><a href="../../18/格鲁莫世界/第五把伞画册.html" target="_blank" rel="noopener">读红纸讲的故事</a><a href="../../18/格鲁莫世界/一声有多远.html" target="_blank" rel="noopener">去听声音特刊</a></div></section>
<div class="downloads"><a href="../../18/格鲁莫世界/一会儿有多长.html" download>一会儿有多长　/　独立纸戏　↓</a><a href="../../18/格鲁莫世界/第五条路.html" download>第五条路　/　离线版　↓</a><a href="../../18/格鲁莫世界/补一轮落日.html" download>修补铺　/　互动书　↓</a><a href="../../18/格鲁莫世界/mend.pdf" target="_blank" rel="noopener">修补铺　/　A4 图册和来信　↗</a><a href="../../18/格鲁莫世界/借一只眼睛.html" download>借一只眼睛　/　两人番外　↓</a><a href="../../18/格鲁莫世界/河的另一面.html" download>双面书和叶子鼓　↓</a><a href="../../18/格鲁莫世界/pairs.pdf" target="_blank" rel="noopener">两人排片　/　9 张纸卡 ↗</a><a href="../../18/格鲁莫世界/banks.pdf" target="_blank" rel="noopener">双向纸书　/　两头读 ↗</a><a href="../../18/格鲁莫世界/banks-fold.pdf" target="_blank" rel="noopener">双向纸书　/　A4 横向短边双面，6 张套折 ↗</a><a href="../../18/格鲁莫世界/替我演一遍.html" download>带走双人小剧团　↓</a><a href="../../18/格鲁莫世界/两毫米的戏.html" download>两毫米的戏　/　互动版　↓</a><a href="../../18/格鲁莫世界/echo.pdf" target="_blank" rel="noopener">底画与透明片　/　A4 ↗</a><a href="../../18/格鲁莫世界/雨落在了别处.html" download>保存三部曲与晴雨小报　↓</a><a href="../../18/格鲁莫世界/第五把伞画册.html" download>带走翻页画册　↓</a><a href="../../18/格鲁莫世界/rain.pdf" target="_blank" rel="noopener">第五把伞　/　16 页 A5 ↗</a><a href="../../18/格鲁莫世界/hush.pdf" target="_blank" rel="noopener">听山纸戏　/　3 张 A4 ↗</a><a href="../../18/格鲁莫世界/听山纸戏.html" target="_blank" rel="noopener">读次日来信　/　6 封 ↗</a><a href="https://grumo-world.netlify.app/media/b33207655c34453c21.mp4" target="_blank" rel="noopener noreferrer">打开横屏影集 ↗　/　2′20″</a><a href="../../18/格鲁莫世界/lost.pdf" target="_blank" rel="noopener">失物坡纸上游戏　↗</a><a href="../../18/格鲁莫世界/show.pdf" target="_blank" rel="noopener">首季试映手册　/　6 页 ↗</a><a href="../../18/格鲁莫世界/river.pdf" target="_blank" rel="noopener">照相馆纸上游戏　/　15 张卡 ↗</a><a href="../../18/格鲁莫世界/book.pdf" target="_blank" rel="noopener">多出来的那张票　/　56 页故事书 ↗</a><a href="../../18/格鲁莫世界/tickets.pdf" target="_blank" rel="noopener">格鲁莫戏院　/　35 张双面票根 ↗</a></div>
<section class="chapter experience"><div class="eyebrow">体验路径</div><h2>从第一次看见，到下一次回来</h2>
<div class="steps">${[
['01','看见一个动作','在几十秒的无对白短片里，先让观众看见一件不可能的事。放映页把主角和配角并排留给观众。','cinema','选片'],
['02','认识一位邻居','从片中角色翻到一篇独立故事。故事最后留下一个新问题，让配角把它带走。','person/26','看居民册'],
['03','把选择带回去','在票背留一样东西，读一封不同的回信。下载一张带角色和座号的票，邀请朋友换个选择。','ticket/26/1','开一张票'],
['04','故事再开场','读者走进回信，替主角做一次选择，迎来六种结局之一。现场另征集读者授权的故事，留给下一季。','after/1','试读《第三行》']
].map(a=>`<article><b>${a[0]}</b><h3>${a[1]}</h3><p>${a[2]}</p>${link(a[3],a[4])}</article>`).join('')}</div></section>
<section class="chapter"><div class="eyebrow">内容与创作边界</div><h2>同一个角色，换一种媒介</h2>
<div class="linkslist">${[
['原创角色','群像、原稿与居民册','已有人物沿用原有动作习惯。格鲁 Geruo 负责给六地的居民点灯，也常常忍不住替他们摆正东西。','cast'],
['叙事作品','$NR 段影像与 35 篇连载','三部已有短片、一段在研试剪及本轮新作分别标注。放映以动作和拟音推进，文字让观众在另一个时间点回到角色身边。','cinema'],
['互动游戏','半拍码头','按木板的回声送露米过河，抵达对岸后编写八声以内的新回音。试演可用触屏、键盘或静音图示。','dock'],
['声音特刊','一声有多远','《小心轻放》的结尾，一张红纸托着蓝粒，停在码头。《末班船只送到这儿》紧接着开场。两片连映后，观众接过纸片，落点和轻重改写三位居民的梦。可以把这一趟折成一封会动的回信，收信人打开就能重走一次。','../../18/格鲁莫世界/一声有多远.html'],
['一场放映会','半拍码头的夜航','在《末班船只送到这儿》里，三条小鱼搭船回家。散场后，观众挑一位乘客，再替它升降水位。同一件行李送到三扇不同的窗，变出三则新故事。九条航线都能带走一张画片。','cove'],
['短片的下一幕','剪信邮局','《晚到的一束花》里，送信的人终于收到了自己的信。观众剪开的信封会变成三幕小戏。舞台能印在一张纸上，三种挂法的先后次序又会带回六封不同的返场信。','cut'],
['互动剧场','失物坡晚班','四段动画合成 53 秒晚班。凭牙印认领失物，拼错会多一篇故事。观众最后一次错领，决定第二天早晨谁会来。六种误会接六份带插图的晨报，也能把它们带走。','lost'],
['互动摄影','白纸河照相馆','在三段循环的手绘表演里按下快门。时机改变底片和题注，顺序决定六则短篇中的一则。每卷三联照可以带走，每则结尾又请出下一位主角。','camera'],
['出版与衍生','故事书和角色票根','一本贯穿六地的故事书可以分成六次读书会。每位读者带走一张角色票，背面留出自己的故事。先用可打印样张试用。','ticket'],
['纸本实验','四十八格拇指书','让观众亲手控制那颗星星掉落的速度。动画中连续的两秒，排成四张可打印的纸样。','flip'],
['公众参与','返场回信与二次创作','现场把票分成两联。读者保留票根，另一联画下空座上留下的东西。参与、展出和改编分开征求许可。','ticket/1/0'],
['空间合作','格鲁莫来访人间','角色保持原有习惯，换一个场所就会产生新的误会。现有六处上海办公室场景仅为一种可能的演绎。','city']
].map(a=>`<a href="${a[3].endsWith('.html')?a[3]:'#'+a[3]}" ${a[3].endsWith('.html')?'target="_blank" rel="noopener"':''}><b>${a[0]}</b><strong>${a[1].replace('$NR',nr)}</strong><span>${a[2]}</span><i>↗</i></a>`).join('')}</div></section>
<section class="chapter"><div class="eyebrow">拟议首季排期　 /　八周</div><h2>每周留一个没讲完的问题</h2>
<p>短视频平台先发动作，图文平台给出另一位的视角。周末在故事书和主题放映会碰头。每次都留一条回到下篇的路。</p>
<div class="actions" style="margin-bottom:28px">${link('season','首季的 12 张海报与文案','solid')}${link('post/8','看一组声音游戏推广样张')}<a class="arrow" href="../../18/格鲁莫世界/一声有多远.html" download>保存声音特刊</a><a class="arrow" href="../../18/格鲁莫世界/夜场节目单.html" target="_blank" rel="noopener">六页放映会节目单</a><a class="arrow" href="../../18/格鲁莫世界/夜航.html" target="_blank" rel="noopener">夜航 · 随身放映与九则番外</a><a class="arrow" href="../../18/格鲁莫世界/letters.html" target="_blank" rel="noopener">读四封物件来信</a><a class="arrow" href="../../18/格鲁莫世界/pocket.html" target="_blank" rel="noopener">口袋戏院 · 一分钟看完再拆信</a></div><div class="season">${releases.map((r,j)=>`<details ${j===0?'open':''}><summary><b>${r[0]}</b>${r[1]}</summary><div><p>${r[2]}</p><blockquote>${r[3]}</blockquote><small>观察　 ${r[4]}</small></div></details>`).join('')}</div></section>
<section class="chapter testscreen"><div class="eyebrow">验证方式　 /　首场试映</div><h2>谁愿意跟着配角多走一站？</h2>
<p>找两组没读过剧本的观众，先静音看，再开声看。第一组先选布莱或格鲁，第二组先读《多打一张》。两分钟后交换任务。使用同样的放映时长和提示，匿名记录选择，分组复盘。</p>
<div class="steps smallsteps">${[['看懂','首看能独立复述起因与结尾的人数 ÷ 同意记录的首看人数','若观众反复误认谁在做什么，先重排镜头。'],['继续','自主再读一篇的人数 ÷ 读完首篇人数','若读者停在第一篇，检查交接物和角色关系。'],['带走','读完首篇且主动领票人数 ÷ 读完首篇人数','对比三种票背选择，安排下一轮样张。'],['回来','带回的不同流水号数 ÷ 前场发出有效票根数','试映时另盖匿名流水号。角色座号会重复，只作收藏。']].map(a=>`<article><h3>${a[0]}</h3><p>${a[1]}</p><small>${a[2]}</small></article>`).join('')}</div>
<p class="quiet">上述为试映设计。当前离线版本不上传访问记录，没有将参与意愿、播放量或销售额当作已验证数据。没有有效样本时保留空白。</p></section>
<section class="chapter firstseason"><div class="eyebrow">合作范围　 /　先验证一季</div><h2>先给一场放映和一册小书留预算</h2>
<div class="deal"><article><h3>创作与放映</h3><p>创作方交付动画母版、海报、分镜和放映单。合作方提供试映渠道与现场执行。先看盲测反馈，再决定下一批角色和集数。</p></article>
<article><h3>出版与实物</h3><p>先打样故事书、票根和回信页。按现场预订与实际报价决定首印数量。印装、渠道折扣、物流、退换和稿酬分开核算。</p></article>
<article><h3>授权与联合开发</h3><p>按角色、媒介、地区、期限、独家范围及改编权限拆分。原稿、音效、生成辅助素材与投稿逐项核验来源，商业使用前完成权利审查。</p></article></div>
<details class="calc"><summary>纸本小批量测算　 /　填入实报成本</summary>
<p>单册净回款指渠道折扣和税费之后的实际收入。固定投入包含设计与打样。单册变动成本需计入制作、版税与配送。</p>
<div class="inputs">${['固定投入（元）','单册净回款（元）','单册变动成本（元）','预计售出（册）'].map((s,i)=>`<label>${s}<input id="v${i}" min="0" type="number" step="${i===3?'1':'0.01'}"></label>`).join('')}</div>
<output id="estimate" aria-live="polite">待填写四项数据。本页只做情景测算。</output></details>
</section>
<div class="finish"><img src="../../18/格鲁莫世界/assets/g3.png" alt="格鲁莫"><div><h3>首轮希望共同确认</h3><p>一场能做两组盲测的放映、一轮纸本与票根打样、一位联合制作联系人。由双方依报价和测试结果分别决定下一笔投入。</p></div></div></section>`
}
function updateCalc(){
 let inputs=$$('.inputs input'),el=$('#estimate')
 if(inputs.some(n=>!n.value||!n.validity.valid||!Number.isFinite(+n.value)))return el.textContent='请填入非负数，册数用整数。'
 const [fixed,net,cost,n]=inputs.map(n=>+n.value),one=(Math.round(100*net)-Math.round(100*cost)),f=Math.round(100*fixed)
 el.textContent=`每册可分摊 ¥${(one/100).toFixed(2)}。${one>0?'售出 '+Math.ceil(f/one).toLocaleString()+' 册可覆盖固定投入。':'当前单册收入不足以产生正贡献。'}按填写的销量计算，结余 ¥${((n*one-f)/100).toFixed(2)}。${n} 册为输入情景。`
}
function render(autoPlay=false){
 let [page,a,b]=location.hash.slice(1).split('/'),old=$('#main').dataset.page
 if(page==='main'){ $('#main').focus();return }
 if(!['frame','lamp','more','archive','atlas','cast','person','read','cinema','watch','ticket','business','city','after','dock','season','post','preview','flip','camera','lost','cut','cove','play','keep','relay'].includes(page))page='home'
 for(let v of document.querySelectorAll('#main video')){v.pause();v.removeAttribute('src');v.load()} GeruoHall.leave();if(old==='dock')Dock.unmount()
 if(old==='relay')Relay.unmount()
 if(old==='keep')HushPlay.unmount()
 if(old==='cove')TideRoom.unmount()
 if(old==='cut')BowRoom.unmount()
 if(old==='lost')LostFound.unmount()
 if(old==='camera')PhotoRoom.unmount()
 if(page!=='watch')playlist=false
 const key=({relay:'cinema',keep:'play',cove:'play',cut:'play',lost:'play',camera:'play',dock:'play',watch:'cinema',preview:'cinema',flip:'play',person:'cast',after:'read',season:'business',post:'business',city:'business'})[page]||page,c=get(a)||get(page==='lamp'?11:1)
 $('#links').innerHTML=links.map(([n,t])=>link(n,t,key===n?'active':'')).join('')
 $('#main').innerHTML=({home:GeruoHall.home,archive:home,more:GeruoHall.more,lamp:()=>GeruoHall.lamp(c),frame:GeruoHall.frame,play:Playhouse.html,relay:Relay.html,keep:HushPlay.html,cove:TideRoom.html,cut:BowRoom.html,lost:LostFound.html,camera:PhotoRoom.html,flip:flip,preview:reel,season:season,post:()=>post(a),dock:Dock.html,atlas:()=>atlas(+a),cast:residents,person:()=>about(c),read:()=>a?read(c):library(),cinema,watch:()=>watch(a),ticket:()=>ticketPage(a,b),business,city:()=>visit(+a),after:()=>extra(+a,b)})[page]()
 $('#main').dataset.page=page;document.title='格鲁莫世界 · '+($('#main h1')?.innerText.replaceAll('\n','')||'多出来的那张票')
 if(!(['city','ticket'].includes(page)&&page===old))window.scrollTo(0,0)
 GeruoHall.mount(page,c,a);
   // Older experiences have their own home button. Keep this edition open on return.
   for(const link of document.querySelectorAll('a:is([href^="../../18/格鲁莫世界/"],[href^="../../19/"]):not([download]):not([target])')){
     if(link.pathname.endsWith('.html')){ link.target='_blank';link.rel='noopener' }
   }
   for(const link of document.querySelectorAll('#main a[href^="#watch/"]'))link.classList.add('gMovie');
   if(page==='dock')Dock.mount()
 if(page==='camera')PhotoRoom.mount(+a)
 if(page==='relay')Relay.mount(a)
 if(page==='keep')HushPlay.mount()
 if(page==='cove')TideRoom.mount(a,b)
 if(page==='cut')BowRoom.mount()
 if(page==='lost')LostFound.mount(a)
 if(page==='play')Playhouse.mount()
 if(page==='post'){
   const target=$('.pressShow a[download]')
   if(!target.href.startsWith('blob:'))target.onclick=async e=>{
    e.preventDefault()
    if(!window.postcards)await new Promise((ok,bad)=>{let f=document.createElement('script');f.src="../../18/格鲁莫世界/posters.js";f.onload=ok;f.onerror=bad;document.head.append(f)})
    const click=document.createElement('a');click.download=target.download;click.href=window.postcards[(+a||1)-1];click.click()
   }
 }
 if(page==='flip')turnPages()
 if(page==='cast'){
  $('#search').oninput=e=>{const q=e.target.value.trim();let n=0;$$('.directory .chip').forEach((a,i)=>{const d=get(a.hash.split('/')[1]);a.hidden=![d.name,PublicNames[d.id-1].en,...(PublicNames[d.id-1].members||[]).flat(),d.place,d.habit,d.rule,d.want,d.title,d.space].join(' ').toLowerCase().includes(q.toLowerCase());if(!a.hidden)n++});$('#count').textContent=n?'找到 '+n+' 位':'这次没找到，换个词试试。'}
 }
 if(page==='ticket'){
   $('#for').onchange=e=>{location.hash='ticket/'+e.target.value+(b!==undefined?'/'+b:'')}
   $('#export').onclick=e=>exportTicket().then(()=>{e.target.textContent='再存一张'}).catch(()=>e.target.textContent='请使用浏览器保存页面')
   if(b!==undefined&&innerWidth<=760&&old==='ticket')$('.reply').scrollIntoView({block:'start'})
 }
 if(page==='business'){
   $$('.inputs input').forEach(q=>q.oninput=updateCalc)
   $$('.quickpitch [data-pitchgo]').forEach(q=>q.onclick=()=>{
     const section=$(q.dataset.pitchgo),title=section.querySelector('h2')
     if(title){title.tabIndex=-1;title.focus({preventScroll:true})}
     section.scrollIntoView({block:'start'})
   })
 }
 if(page==='preview'){
   const v=$('video'),btn=$('#reelplay')
   const play=()=>v.play().catch(()=>btn.textContent='点击播放')
   btn.onclick=()=>v.paused?play():v.pause()
   v.onplay=()=>btn.textContent='暂停';v.onpause=()=>btn.textContent='继续播放'
   v.onended=()=>btn.textContent='再看一次'
   if(autoPlay)play()
 }
 if(page==='watch'){
  let v=$('video'),btn=$('#play'),j=films.indexOf(film(a))
  $('#auto').checked=playlist;$('#auto').onchange=e=>playlist=e.target.checked
  const play=()=>v.play().catch(()=>{btn.textContent='点击播放'})
  btn.onclick=()=>v.paused?play():v.pause()
  v.onplay=()=>btn.textContent='暂停';v.onpause=()=>btn.textContent='继续播放'
  if(!['pop','mirror','quiet','geruo'].includes(a))v.onended=()=>{btn.textContent='再看一次';if(playlist){if(j<films.length-1)location.hash='watch/'+films[j+1][0];else{playlist=false;$('#auto').checked=false}}}
  if(b!==undefined&&Number.isFinite(+b)&&+b>=0){
    v.currentTime=+b
    play()
  }else if(playlist||autoPlay)play()
 }
 if(page==='city')$$('video').forEach(v=>v.onplay=()=>$$('video').forEach(z=>{if(v!==z)z.pause()}))
}
let requestPlay=false
document.addEventListener('click',e=>{const a=e.target.closest('a'); requestPlay=!!a&&(a.matches('.poster,.gMovie')||a.hash==='#preview')})
window.addEventListener('hashchange',()=>{render(requestPlay);requestPlay=false})
window.addEventListener('keydown',e=>{
 if(e.target.matches('input,select,button,textarea,video')||e.metaKey||e.ctrlKey||e.altKey)return
 const [page,id]=location.hash.slice(1).split('/')
 if(e.key==='Escape'&&page==='watch')location.hash='cinema'
 if(page==='read'&&id&&['ArrowLeft','ArrowRight'].includes(e.key))location.hash='read/'+parts[(idx(get(id))+(e.key==='ArrowLeft'?34:1))%35].id
})
render(location.hash==='#watch/pop')
