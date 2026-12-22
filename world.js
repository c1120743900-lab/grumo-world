(()=>{'use strict'
const {cast,films}=window.CATALOG28, root='work/27/格鲁莫世界/',home=root+'index.html#',wrap='work/27/',release='work/releases/'
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s))
const make=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n}
const art=(s,lazy=true)=>{const a=make('img');a.alt='';if(lazy)a.loading='lazy';a.decoding='async';a.src=s;return a}
const actor=id=>'art/actor'+id+'.webp',name=id=>cast[id-1].cn
const a=(to,css,label)=>{let x=make('a',css,label);x.href=to;if(x.hostname==='grumo-world.nice-bow-9789.chatgpt.site'){x.target='_blank';x.rel='noopener noreferrer'}return x}
function btn(label,cls,act){let n=make('button',cls,label);n.type='button';n.onclick=act;return n}
const label={image:'画页',text:'故事',video:'影片',audio:'声音',html:'互动'}
let extras=[]
const [books,zones]=[[null,{"id":1,"habit":"检票前总把长嘴擦得锃亮，散场后，还要弯下腰看一遍座椅底下。","story":"今天的戏，布莱想看很久了。给最后一张客票打好孔，他把售票窗往下一拉。里面又传来两声，笃，笃。他买了两张红票。\n第二张放在右边的黄椅子上。打下来的小圆片挨着票，一面橘红，一面奶白。铃一响，风把圆片吹上格鲁的灯罩。\n第三声铃响，空椅啪地折起，他忙用长嘴压住。台上开演了。布莱歪着头，给一个还没来的人占座。","title":"多打一张","cn":"布莱","en":"Brel","place":"幕布林","line":["布莱往月亮上，","咔嚓，打了个孔。","今晚，月光也有票了。"]},{"id":2,"habit":"四只眼睛各管一个方向，听见有趣的响动，四根细茎就悄悄拧在一起。","story":"一张圆纸片停在草尖，维洛的眼睛头一次凑得这样近。从东看是红的，从西看是白的，从南看薄得像一根线。\n北边那只眼闭上了，纸片正贴在它脸上。就在这时候，背后响起一阵滚动声。欧泊顺着刚长出来的第五条路滚下坡，带起的风掀走了纸片。\n四只眼睛一起转过去。路已经不见了，远处有一大一小两个橘色的点。","title":"第五条路","cn":"维洛","en":"Velo","place":"倒着长的邮局","line":["维洛难得把","四只眼望向一处。","背后的小路趁机溜走了。"]},{"id":3,"habit":"五只眼睛轮流看天，只要还有一只没看清，他就把出门的脚步再拖一拖。","story":"那轮纸太阳落进晒场上的一把倒伞里。奎因的四只眼已经攒够了蓝天。最后一只里还在下雨。\n他正要眨眼，瞧见索尔在那一点雨底下，仰着小圆嘴接水。每接一滴，就吹出一颗泡泡。雨只剩一滴了。奎因瞪着那只眼，瞪得直流泪。索尔接到一滴，又一滴。\n下午，晒场上收走了四把干伞。剩下那把倒撑着，伞里养了一小池水，水上还漂着一轮有缺口的纸太阳。","title":"局部有雨","cn":"奎因","en":"Quin","place":"没睡的山","line":["奎因闭了五次眼。","雨停了。","第六次，替月亮眨的。"]},{"id":4,"habit":"每掉一根毛就偷偷跟上一段，想看看离开了自己的毛能混出什么名堂。","story":"费兹把挣来的橘红圆片藏进毛里，打算天亮就去看一场正经的戏。夜里他翻了个身。圆片找不到了。\n他抖一抖，一根毛带着圆片滚出来，学他刚才的样子，把钱藏进一团更黑的毛里。那团黑毛睁开一只眼。又一只。又一只。\n费兹怔在原地。那根毛立刻也学他怔在原地。这一晚，奈特头一次看了一出有两位演员的戏。","title":"一张票的收入","cn":"费兹","en":"Fizz","place":"失物坡","line":["费兹抖了抖。","一根毛飘进月亮。","现在，月亮也有了刘海。"]},{"id":5,"habit":"和人并排走路，遇到一高一低的台阶，自己先往下站，再偷偷向上比一比。","story":"第一届轻东西大赛，柯奇把红圆片搁上秤盘。芬恩往另一边放了一根细毛。天平纹丝不动。\n柯奇悄悄朝细毛呵气，把细毛吹下去，对面的空盘立刻升到最高。空盘得了第一。柯奇不服，把圆片也挑掉。两只空盘打成平手。\n等裁判们争完，芬恩已经把圆片衔在两颗牙之间，像挂了块奖牌。柯奇低下头。天平底下，那根毛还在一点点往回爬。","title":"最轻的奖牌","cn":"柯奇","en":"Kitch","place":"失物坡","line":["柯奇把月亮","挑在最高的刺上。","第一名，有点儿重。"]},{"id":6,"habit":"朋友要走了，他就替人理理这里，拢拢那里，把一场道别拖得很长。","story":"莫里捏着那片没挡住一只眼睛的红纸，上了船。皮可来送行。莫里一只手挥呀挥，另一只攀着岸边的木桩。纸船漂出一条胳膊远，打了半个转，又回来了。\n皮可踮着脚，等那只手挥完。莫里放下手，一根刺伸进他湿漉漉的指缝，轻轻挑走了那枚圆纸片。他把蓝围巾铺到膝头，给皮可腾了个座。\n皮可摇摇头，顶着纸片往前走了两步。这次是他先走。莫里终于松开木桩，坐在船里，沿岸送了他好远。","title":"岸边还有一只手","cn":"莫里","en":"Mori","place":"白纸河","line":["莫里把围巾","一头搭上月亮。","鱼游了半宿，来问路。"]},{"id":7,"habit":"一只耳朵听送来的话，另一只留给说完话还舍不得走的人。","story":"伊芙等着修伊开口。等了半天，听见书架背后很轻的一声吸气，接着是合书声。她用耳尖把掉在地上的橘红圆片卷起来，包住中间那一点安静。\n瑞德来收件，把纸片贴在胸前，一动也不动。忽然，纸片鼓了个小包，噗地吹散了他头顶的碎毛。\n伊芙一听就知道。书架后面那个小家伙，忍了这么久，原来是想笑。","title":"省下的一口气","cn":"伊芙","en":"Eve","place":"倒着长的邮局","line":["伊芙把月亮","夹在两只耳朵中间。","嘘，能听见它慢慢变圆。"]},{"id":8,"habit":"张着蓝嘴穿过晾信巷，遇上飘起来的纸角，总得先问上一句“能剪吗？”","story":"鹤岚请斯尼替她拆信。有一条规矩，信封上的旧折痕，一道也不能剪坏。他把信举到窗前。阳光一照，折痕东一道西一道，连成一座小迷宫。\n窗下的赛拉等得睡着了。咔嚓，咔嚓。斯尼沿着迷宫里唯一一条通路，拐过十七个弯，轻轻一抖。\n信封展开，垂成一道长梯。橘红纸花沿着旧折痕，一级一级蹦下去。到最后一级，稳稳地挂在赛拉的尖嘴上。","title":"咔嚓","cn":"斯尼","en":"Snip","place":"倒着长的邮局","line":["斯尼剪下一弯月。","两头都尖尖的。","正好，给信封画个笑脸。"]},{"id":9,"habit":"隔着河就想凑近看个清楚，等长长的脖子拐回来，常常忘了自己原先站在哪边。","story":"悠娜的脑袋坐船回来了，嘴里还衔着那张潮湿的圆票。她舍不得吐掉，低头向水里的自己炫耀。倒影嘴里也有一张。\n金吉从桥洞里甩出细线，钩住水面上那一点红。她把脖子往上一提。金吉跟着提竿。她一偏头，金吉便沿着倒影一路小跑似的游。\n她玩得兴起，张嘴笑了。扑通。金吉的线还在半空，票已经趴在它脑袋顶上。","title":"回程票","cn":"悠娜","en":"Yuna","place":"半拍码头","line":["悠娜弯一弯脖子。","桥下有两个月亮。","水上那个，先过。"]},{"id":10,"habit":"看人先看脸，再看对方带了什么吃的，最后看看脚边有没有悄悄跟来的小家伙。","story":"提奥挨着乔恩坐下。最上一只眼看见他摘掉线上的红圆片。中间那只看见他把圆片搁在水上。\n最底下一只，瞧见水底有张蓝色大嘴，正张得老大。提奥急得往前一探，三只眼全没进了水里。巴洛吓了一跳，赶紧把嘴合上。\n提奥贴着白牙，一眼对准一条缝。缝里，三条小鱼正稳稳当当地坐着。每条都衔着一张船票。","title":"水下那位","cn":"提奥","en":"Teo","place":"半拍码头","line":["提奥看见","三种月色。","最下面那种，尝起来有点凉。"]},{"id":11,"habit":"替别人点完灯，还要站到最后一排，挨个检查前排的角有没有挡住谁。","story":"格鲁合上灯罩的小圆盖，咔哒，从粘在玻璃上的红纸片边缘咬走一弯小月牙。灯光把一轮缺了角的太阳印在诺眠的肚子上。\n偏了。他把灯往左挪。诺眠也往左挪。再往左，诺眠还往左。好不容易居中了，他靠着木墩打了个盹。\n诺眠睁开一只眼，用身下的波浪边轻轻蹭了蹭灯座。那轮纸太阳转了个弯，刚好罩住格鲁露在外面的一只毛脚。","title":"再往左一点","cn":"格鲁","en":"Geruo","place":"幕布林","line":["月亮，","借我一下。","格鲁提着灯。还有谁醒着？"]},{"id":12,"habit":"每次浮到水面都张着大嘴，等水上的人全趴下来看她，她才小小地吐出一个泡。","story":"汐亚驮着金吉的圆浮子，要给芦苇间那两只绿眼睛看一场好戏。她吸足一肚子气，鳞片底下鼓鼓囊囊。\n刚要翻身，两只眼睛沉下去了。她憋住。眼睛升起来，她把头一昂，眼睛又沉下去。\n第三回，她闭紧了嘴，赌气翻了个身。河面从头开到尾，圆片挣脱了松线圈，啪地盖住沐澄的一只眼睛。另一只眼睛看完了全场。","title":"水开了","cn":"汐亚","en":"Sia","place":"白纸河","line":["汐亚一翻身，","小月亮全跑了。","一颗，一颗，又浮到水面。"]},{"id":13,"habit":"走过房檐总要昂一昂头，试试今天能不能把晾在上面的袜子挑下来。","story":"风把挂在洛尼头上的纸龙吹起来，连他一起提离地面，升到屋檐那么高。经过一排袜子，他昂起头，头一回挑下一只。经过高树，挑下两只旧风筝。再往上，他终于能和站在山尖上的柯奇平视了。\n柯奇盯着他看了很久，忽然往低处挪了一步。洛尼还没来得及生气，风就小了。\n他往下沉一尺，柯奇便下一级台阶。直到落地，两双眼睛始终在同一个高度。风一停，纸龙那只橘红的眼睛掉下来，正落在柯奇头顶。","title":"长高一阵","cn":"洛尼","en":"Roni","place":"失物坡","line":["洛尼拴牢两根线。","风筝呢？","头一回，放走了一轮月亮。"]},{"id":14,"habit":"看见有什么往下掉，她先闭眼接住，过一阵子才慢慢睁眼，猜自己接到了什么。","story":"弥拉接住圆纸片的那一瞬，山上起了雾。她的眼皮颤了三下，听见奎因在对岸数日出。一，二，三。\n哪来这么多太阳？她把眼睛睁开一条小缝。一线橘红从睫毛间漏出来。四！她一惊，又闭上眼。\n奎因等啊等，眼看第五声要憋不住了。弥拉把睫毛一下抬到最高，橘红圆片借着风升起来。这回，奎因的五只眼睛全看见了。","title":"天刚亮了一下","cn":"弥拉","en":"Mira","place":"没睡的山","line":["弥拉悄悄","开了一条缝。","月光挤进来，把门推大了。"]},{"id":15,"habit":"习惯替别人挑开信封的胶边，拆完还把旧折痕一条不差地按回去。","story":"赛拉从喙上取下圆片，想递回窗里去。抬头看，鹤岚早已飞远了。\n修伊把倒着的图册从架子后面推过来，要补一张海景。纸页中间烂了个圆洞。赛拉试着垫进一片蓝。修伊摇头。再换片白。还是摇头。\n两只小手偷偷伸过来，挑走了那片有缺口的橘红。海上多了一轮残缺的落日。赛拉把胶水盖好了，没舍得粘死。","title":"漏下来的红","cn":"赛拉","en":"Sela","place":"倒着长的邮局","line":["赛拉顺着折痕","把月亮捋平。","啊，里面还藏着半个白天。"]},{"id":16,"habit":"每次出门都要选头顶最长的一根刺，穿过树荫，回头看看它有没有勾住什么好东西。","story":"皮可赶到幕布林，布莱已经歪着头看完三场戏。每到散场，客人就换一批。右边那把黄椅子始终由他的长嘴压着。\n皮可一低头，刺上的纸片落回了原处。它还带着点河水，牢牢粘在票孔上，只漏出一弯小月牙。布莱抬嘴衔起票。椅子要弹起来，皮可一跳，刚好坐住。\n第四场，格鲁还没熄灯。一线光从红票漏下去。两位观众脚边，一小团刺在那弯月牙里慢慢舒展开来。","title":"有人坐吗","cn":"皮可","en":"Pico","place":"白纸河","line":["皮可向前一步。","影子慢了半拍。","这次，他回去陪它等。"]},{"id":17,"habit":"看戏时把两只宽手掌紧紧贴在胸前，等大家散光了才肯鼓掌。","story":"珀恩一觉醒来，错过了整场戏。掌心里搁着一枚小纸片。他也没细看，两掌一合，急忙抄近路，从台板底下穿过去。\n空台上，艾芮正在练谢幕，刚弯下腰，珀恩恰好松了一根指头。地板底下，啪！\n艾芮又鞠一躬。底下安安静静。攒的那一下已经用完了。珀恩看看空空的指缝，把圆纸片从板缝里顶上去。艾芮收下了这束全世界最扁的花。","title":"迟到的掌声","cn":"珀恩","en":"Pern","place":"幕布林","line":["珀恩把手松开。","漏出一声掌声。","月亮听见了，又出来一次。"]},{"id":18,"habit":"只在散场后登台，把别人落下来的花和鞠躬，一样一样地重新排演。","story":"艾芮得了一朵纸花。花瓶太深，掉进去，只看得见一个小小的红点。浅碟太平，一阵风就带着花走了。\n鹤岚来收最后一班信，看见他把花夹在一根短芒上，对着水洼转来转去。一会儿是领花，一会儿是帽花。水洼干了，他还没选好。\n鹤岚衔着一只空信封，把喙伸过去。艾芮郑重地鞠了一躬。花落进她的信封里，鹤岚成了第二个收到花的人。","title":"花瓶","cn":"艾芮","en":"Eri","place":"幕布林","line":["艾芮一鞠躬。","夜露从刺尖滚落。","每一滴，都带走一轮小月亮。"]},{"id":19,"habit":"一张嘴就想吹泡泡。每吹圆一颗，先把自己满身的尖刺往后躲一躲。","story":"天一亮，鲁音想喝一口水，伞沿上坐着索尔，伞里的水上还浮着一个索尔。她啄了下面那个一口，呸，纸的。\n上面那个气坏了，朝她吹了一颗大泡泡。泡泡在尖刺上破了，剩下半截水膜，恰好把纸片扣在鸟嘴上。鲁音甩不开，只好张着嘴吃早饭。\n圆纸片跟着上喙一抬一落。索尔也张开小嘴，隔着一把伞，准时吃到了每一粒弹出来的面包屑。","title":"两份早饭","cn":"索尔","en":"Sol","place":"没睡的山","line":["索尔吹了个泡泡。","跟月亮一样圆。","他把刺收了收，往后挪了挪。"]},{"id":20,"habit":"挑睡处先看苔藓有多厚，再用身下的一圈波浪边把好地方全试一遍。","story":"灯罩一凉，圆纸片掉了，轻飘飘落到诺眠身边。两只蓝手从木墩背后伸来，先摸左边，再摸右边。\n诺眠把一圈白边往下一压，连苔藓也不给摸了。珀恩缩回手，在光秃秃的树桩上蜷成一团。\n过了好一会儿，诺眠掀起一角，把纸片往珀恩那边扇。再掀一角，自己也悄悄挪过去一点。等纸片落在珀恩手心，诺眠那圈最软的白边，刚好垫到了他脸底下。","title":"最软的那一块","cn":"诺眠","en":"Nomi","place":"幕布林","line":["一只眼看月亮。","两只眼接着睡。","明晚换班。"]},{"id":21,"habit":"每次看戏都要留一只眼看旁边的观众，回家以后，倒是观众的表情记得最清楚。","story":"菲娅正要拍一张五只眼睛全睁着的照片。河里送来一只眼罩。莫里替他举起纸片。要挡哪只？\n第一只眨了眨。纸片才到，第二只也想试试。长手在他脸上左扑右挡。快门响了。\n洗出来的照片上，一张安静的橘脸，五只眼睛全闭着。旁边两根长胳膊还忙成一团。菲娅挑了个最大的相框，连那两只手也一起裱了进去。","title":"眨眼合照","cn":"菲娅","en":"Fia","place":"白纸河","line":["五道目光","打了一个结。","菲娅索性把月亮系在上面。"]},{"id":22,"habit":"各自把对方当作尺子，一路伸长脖子比条纹。两双眼睛数着数着就串到隔壁去。","story":"草里的假眼睛看了一整夜。蒂和洛一左一右，把它托起来，夹在两颗脑袋中间。向左，三位都向左。向右，三位都向右。\n到了独木桥，两位为谁先过争了起来。照例把对方往前推，推了半天谁也没过去。\n中间那位先过去了。一粒黑草籽被吹掉，白纸片沿桥面打着滚。蒂洛争先恐后去追。桥那头，弥拉的睫毛一垂，拦住了它。","title":"中间那位","cn":"蒂洛","en":"Tilo","place":"没睡的山","line":["蒂和洛各守一边，","把月亮兜住了。","谁笑了？月亮又滑过去了。"]},{"id":23,"habit":"每逢有人在坡上喊丢了东西，他就先站定，听听对方形容的像不像自己。","story":"欧泊滚进失物招领处，跟着他滚进来的还有一张橘红圆片。齐格从柜台后探出眼柄，对照墙上一张旧画像。橘色，圆脑袋，全对。\n欧泊赶紧把身子缩到木板底下。画像上只有一个小黑点，他有两只眼睛。他闭起一只。齐格也缩回一根眼柄。\n画像下露出一行小字。“寻一支掉了柄的橘子味棒冰。”欧泊走了。圆片留下，替他排队。","title":"认领","cn":"欧泊","en":"Opal","place":"失物坡","line":["欧泊滚下坡。","月亮也往下滚。","他停了。月亮还没学会。"]},{"id":24,"habit":"白天在失物柜台撕凭条，夜里把没人来取的两半拼起来，逐个核对。","story":"齐格给橘红纸片开了张招领凭条。刚咬成两半，左半张丢了。只得给丢掉的半张再开一张，咔，左半张又丢了。\n咬到第九十九次，柜台底下响了个喷嚏。洛尼钻出来，两只角上各挂着一长串半张凭条。齐格挨个配好，用胶水粘成一条长长的纸龙，把圆片贴上去当眼睛。\n一阵大风。齐格仰着头，咬下第一百张凭条。寻洛尼一位。","title":"丢了半张","cn":"齐格","en":"Zig","place":"失物坡","line":["齐格咬了一口。","月牙缺了一小块。","明天凭牙印，来领回你的圆。"]},{"id":25,"habit":"收信时把长喙伸得老远，不往里面看。每过一座桥，都得重新数一遍信封。","story":"鹤岚把冠羽上的信一一分送完，嘴里还衔着一只信封。里面装着艾芮送的橘红纸花。她到了邮局，停在自己的小房门前，退回巷口，沿原路再走一遍。\n第三遍，斯尼正伸着长嘴打哈欠。她把信轻轻搁在他嘴里，飞奔回家，关上门。\n咚，咚。她等到第三下才开。斯尼举着那封信。她装出很意外的样子，头顶的白羽一根根站了起来。","title":"收信人","cn":"鹤岚","en":"Harlan","place":"幕布林","line":["鹤岚的嘴里","又多了一封信。","月光照透信纸。写给自己的。"]},{"id":26,"habit":"天黑后把眼睛一只只睁开，最下面那只留到后半夜，专看草丛里晚归的东西。","story":"天上那颗星，一眼没看好就往下掉。奈特想了个办法。他把费兹弄丢的圆片翻到奶白的一面，往上粘了一颗黑草籽，别进自己的毛里。\n蒂洛从左边数到右边，老觉得多了一只眼。趁他们低头再数，奈特一口气把真眼睛全闭上了。\n咚。星星掉在头顶，假眼睛飞进草里。他只好睁开一只真眼。草里也睁着一只，正好对着他。奈特盯了半天，悄悄眨一下。它连动也没动。","title":"多出来的一只眼","cn":"奈特","en":"Nite","place":"没睡的山","line":["最后一只眼","坚持到现在。","奈特刚打盹，星星就下班了。"]},{"id":27,"habit":"唱完一段就低头数数脚边有几颗蓝粒。要出远门，会挑一颗最轻的随身带着。","story":"鲁音今天唱得很轻。最后一个音落下来，竟有蓝莓那么大。她试着用嘴衔，硬壳上立刻多了一道细纹。\n树下，露米把那张从她嘴上掉下来的圆纸片摊平。两只鸟一左一右，各叼住一边。那颗蓝粒稳稳地坐在中间。她们就这样横着往山下走。\n经过一排午睡的洞口，两只鸟同时放轻了脚。纸片上，那道裂纹悄悄张开，打了个极小的嗝。","title":"小心轻放","cn":"鲁音","en":"Rune","place":"没睡的山","line":["鲁音叫了一声。","蓝点落在月亮上。","等它滚回来，再听一遍。"]},{"id":28,"habit":"收到太长的话，他便安静地站直，等对方顺着自己脸上的黑线往下说。","story":"瑞德一声不响地送了半辈子口信。今天他想留住刚从圆纸片里漏出来的那声笑。\n他吸足气，黑缝收紧。咿。维洛齐刷刷回了头。他又试一次，咿呀。四根绿茎开始打拍子。\n他不服气，把圆片贴住黑缝，憋到浑身发颤。噗！圆片飞上草尖。他终于笑出了声。这一次维洛倒没回头，四只眼睛全忙着看那张纸往哪儿飞。","title":"走调","cn":"瑞德","en":"Reid","place":"倒着长的邮局","line":["瑞德含了一口风。","月亮从缝里钻过。","只剩一根细细的哨音。"]},{"id":29,"habit":"水面上先冒出左眼，转一圈。确认没人招呼，右眼才慢吞吞地升起来。","story":"沐澄戴着那片红纸游了很远。闭上露在外面的眼睛，世界就成了薄薄的橘红色，边上漏进来一小弯蓝天。再睁开眼，岸上有个橘色的家伙在看他。\n沐澄沉下去。等他再冒头，菲娅还在，四只眼闭得紧紧的，只留下一只看河。\n沐澄想了想，把纸片往岸上一送。两根眼柄都留在水面上。他想看看对方会把眼罩戴在哪一只眼上。","title":"眼罩","cn":"沐澄","en":"Muchen","place":"白纸河","line":["一只眼等月亮。","一只眼等倒影。","下面那位，要晚到一圈水纹。"]},{"id":30,"habit":"别人唱主调时，她躲在后面轻轻跟着，唱到最后一个音，总故意迟上半拍。","story":"露米和鲁音把蓝粒送到码头。水道很窄，露米试着叫了一声。没有回音，水上只多了两圈涟漪。\n岸边的乔恩拿钓竿轻轻敲了一下木阶。隔了半拍，咚。她踩着回音跳下去一步。他又敲一下。她独自衔起包在红纸里的蓝粒，沿着一连串咚咚声往前跳。\n到了对岸，她往下一啄。好大的一声鸟鸣，震得包纸飞起来，打个旋儿，落在乔恩垂到对岸的钓线上。等那声鸣叫散了，她才试着唱了第二声。这回岸边响起了一串咚咚声。","title":"回一声","cn":"露米","en":"Lumi","place":"半拍码头","line":["露米踩着回声","又跳了一步。","今晚的月亮，差半拍才跟上。"]},{"id":31,"habit":"捡到掉在地上的东西，先用两颗尖牙量量，合适才小心衔回去。","story":"圆纸片衔得很稳。芬恩昂首走下坡，路边有一团黑毛正在追一根黑毛。大团扑过去，小根立起来，恰好插到大团头顶。两只白眼睛往上一瞧。\n芬恩赶紧背过身。费兹以为他没看见，把那根毛抖掉，又演了一遍。芬恩的嘴角往上拐了一点。圆片落地。\n费兹看一眼圆片，看看还在拼命忍笑的芬恩，郑重地把它收下了。这是今天第一笔演出费。","title":"别逗我","cn":"芬恩","en":"Finn","place":"失物坡","line":["芬恩衔着月亮。","谁也别逗他。","晚了。月亮已经笑掉了。"]},{"id":32,"habit":"说要吃饭的时候先把嘴张得很大，等藏在里面避雨的乘客都下来，他才好开动。","story":"晚潮到了，巴洛张开嘴，把三位乘客一条条送进水里。终于可以吃饭了。他刚把一大块面包搁到舌头上，岸边就有谁轻轻敲他的牙。\n一张刚从水上捞起来的橘红圆票，从牙缝里递进来。巴洛叹了口气，把面包推到里边，等最后一位上船。\n伸进来一颗黄脑袋，后面是脖子，脖子，还是脖子。到了对岸，悠娜的脑袋下了船。她的身子一直在这边等着。","title":"末班船","cn":"巴洛","en":"Balo","place":"半拍码头","line":["巴洛张开嘴。","月光先上船。","有个小乘客怕黑。"]},{"id":33,"habit":"坐下先把两只手放在膝盖上，旁边的人换了个姿势，他等一等，也跟着换。","story":"乔恩的钓线上缠着张圆纸片，风一吹，竿尖就点头。提奥经过，最上面的眼睛看见竿尖，也点点头。\n乔恩忙往旁边挪一挪。竿尖又一点，提奥又走近一步。等乔恩反应过来，他已经挪到了最后一块木板上。再一点，就得掉下去了。他赶紧把钓竿横在膝头。\n风停了。提奥正要离开，乔恩犹豫了一会儿，自己点了一下头。","title":"请坐","cn":"乔恩","en":"Jon","place":"半拍码头","line":["乔恩一动不动。","像块石头。","黄头发先朝月亮歪了过去。"]},{"id":34,"habit":"怕生，偏爱在人多的地方看书。来人翻到哪一页，它也偷偷翻到哪一页。","story":"修伊从倒着的海景图册后面偷看伊芙。她也在看它。它把书举高一寸。那轮松松夹着的落日便在纸页间滑了一寸，沉进了天里。\n伊芙歪过头。修伊慢慢把书转正，落日又往海里沉。她倒过来看，修伊也把书倒过来。\n转到第七次，落日从书里掉出来，滚到了伊芙跟前。他们头一回看清了彼此的整张脸，两双眼睛立刻一起低了下去。","title":"涨潮了","cn":"修伊","en":"Huey","place":"倒着长的邮局","line":["修伊借一点光。","就读一页。","书拿倒了。月亮没说。"]},{"id":35,"habit":"每到一个新水湾，先挑处舒服的地方架好鱼竿，再慢慢想想今天想钓什么。","story":"金吉把从天而降的圆纸片夹进线圈，当了一回浮子。浮子往下一沉，提竿，空的。又沉，又空。\n它躲到芦苇后面，探出一只眼。汐亚正仰着脸，从水底吐出一串泡泡，把浮子顶高，等它自己落下去。\n金吉把线松开，圆片自由了。汐亚不玩了。过了一会儿，竿尖被谁轻轻扯了一下。汐亚衔着那张湿漉漉的圆片，等它把线重新系上。","title":"不上钩","cn":"金吉","en":"Gingie","place":"白纸河","line":["金吉放下钩。","水面一沉。","月亮没上来，天低了一点。"]}],[["幕布林",1,18,27,"一把空椅子也得买票。","树根在演出前把木板往上拱，好让后排的小个子看见。散场后若有哪把椅子还热着，格鲁就不熄灯。"],["倒着长的邮局",8,48,18,"没说出口的话，信封最重。","信箱的口朝着地面。上了邮票的信往天上掉，犹豫太久的信会在路上碰见刚才还没写好的回信。"],["失物坡",23,82,25,"谁来捡走一把没丢过的钥匙？","坡上每一件东西都说得出主人的一个小习惯。配错的手套偶尔一起下山，假装是老相识。"],["没睡的山",26,84,74,"哪一双眼睛负责今天的夜？","山有许多眼睛，极少同时闭上。偶尔所有眼睛一起眨一眨，远处的人就能捡到一颗星。"],["半拍码头",30,43,85,"汽笛和离别之间，差半拍。","木板比脚晚响半拍。刚刚道别的人走到船头，总以为身后还有人追上来，回头好几次。"],["白纸河",35,14,76,"河里的蓝色有时能拎起来。","金吉从河里游上围巾，纸船的人在船舱里记数。至于这条河会不会也有个线头，谁都没翻过去看过。"]]]
const local=s=>/^updates\/media\/[a-z0-9_-]+\.(?:mp4|webp|jpe?g|png|mp3|aac|wav|m4a|ogg|html)$/i.test(s)
function sizeNew(){}
addEventListener('resize',sizeNew)
function fresh(){
 extras=(Array.isArray(window.GRUMO_UPDATES)?window.GRUMO_UPDATES:[]).filter(x=>x&&!x.hidden&&Object.prototype.hasOwnProperty.call(label,x.kind)&&(x.kind==='text'||local(x.src)))

 const rack=$('#additions');rack.replaceChildren()
 for(let e of extras){
   let b=btn('','rackItem',()=>openExtra(e)),pic=make('span','poster cut')
   let cover=e.kind==='image'?e.src:e.poster
   if(local(cover))pic.append(art(cover))
   else pic.textContent=label[e.kind]
   b.append(pic,make('strong','',e.title),make('small','',label[e.kind]+'　'+(e.date||'')))
   rack.append(b)
 }
 sizeNew()
}
const list=[
 ['月亮，借我一下','点一双眼睛，借他一点光。','art/moon.webp',root+'月亮.html'],
 ['字跑了！','格鲁一伸手，字就不听话了。','art/letters.webp',root+'字跑了.html'],
 ['格鲁，别打拍子！','碰一碰，听他们各响各的。','art/rhythm.webp',root+'别打拍子.html']
]
const other=[
 ['各响各的','纸上唱片',root+'各响各的.html'],['还没落地','接住那颗泡泡',root+'还没落地.html'],['别眨眼！','格鲁的照相馆',wrap+'别眨眼！·格鲁莫合影.html'],
 ['低一点！','格鲁和 34 位邻居','#cast'],['倒片机','散场以后',home+'cut'],['林间乐团','听九位邻居演奏',wrap+'格鲁莫 · 林间乐团.html'],
 ['夜访簿','跟着格鲁串门',home+'lamp/11'],['世界地图','六个地方','#map'],['成果总览','作品、印本与合作',wrap+'成果总览.html'],['合作','合作提案',home+'business']
]
const downloads=[
 ['月亮，借我一下','35 张壁纸、夜游和声音','https://github.com/c1120743900-lab/grumo-world/releases/download/collections-0f5786506c77/moonjon.zip'],
 ['字跑了！','字画册、翻面卡与短片链接','https://github.com/c1120743900-lab/grumo-world/releases/download/collections-0f5786506c77/lettersjon.zip'],
 ['格鲁的夜访簿','35 张中英文角色卡','https://github.com/c1120743900-lab/grumo-world/releases/download/collections-0f5786506c77/cast.zip'],
 ['林间乐团','音乐互动与演示链接','https://github.com/c1120743900-lab/grumo-world/releases/download/collections-0f5786506c77/forest.zip'],
 ['别眨眼！','照相馆演示','别眨眼！·格鲁的照相馆.mp4']
]
const seconds=n=>Math.floor(Math.round(n)/60)+':'+('0'+Math.round(n)%60).slice(-2)
let panel=$('#panel'),view=$('#view')
function clearView(){
 if(leaveScreen)leaveScreen()
 const v=view.querySelector('video,audio');if(v){v.pause();v.removeAttribute('src');v.load()}
 view.replaceChildren()
}
function sheet(cls=''){
 clearView();panel.className=cls
 if(!panel.open)panel.showModal()
 panel.scrollTop=0
 panel.setAttribute('aria-label','格鲁莫')
 $('.cross').focus({preventScroll:true})
}
function setHeading(txt){view.append(make('h2','',txt));panel.setAttribute('aria-label',txt)}
function lastWatch(){
 try{
   const current=localStorage.getItem('grumo.last28')
   let f=films.find(z=>z.id===current)
   if(!f)return
   const item=$('#lastWatch')
   item.replaceChildren(btn('上次看过 · '+f.title,'',()=>project(f)))
 }catch{}
}
const streamPaths={"work/18/格鲁莫世界/assets/air.mp4":"1afad16efb13fffafb.mp4","work/18/格鲁莫世界/assets/beak.mp4":"13704a92819432e97c.mp4","work/18/格鲁莫世界/assets/bloom.mp4":"6e1c65b88d8117db21.mp4","work/18/格鲁莫世界/assets/bookflip.mp4":"627d1c205f6db3af95.mp4","work/18/格鲁莫世界/assets/breath.mp4":"4e8d1248fc200f72a8.mp4","work/18/格鲁莫世界/assets/clock.mp4":"5af4de3c7a7ad70150.mp4","work/18/格鲁莫世界/assets/door.mp4":"331a1ff265a6704720.mp4","work/18/格鲁莫世界/assets/echo.mp4":"f19f4e63925b589f21.mp4","work/18/格鲁莫世界/assets/found.mp4":"4806d60ab5da8f3195.mp4","work/18/格鲁莫世界/assets/gaze.mp4":"7e4f811c507789dc77.mp4","work/18/格鲁莫世界/assets/geruo.mp4":"1f6ebaede47a739faf.mp4","work/18/格鲁莫世界/assets/hush.mp4":"6a7c06b567867f471e.mp4","work/18/格鲁莫世界/assets/lap.mp4":"75f0b50523f83a0c30.mp4","work/18/格鲁莫世界/assets/laugh.mp4":"8d2034a2b00145ba3d.mp4","work/18/格鲁莫世界/assets/pass-demo.mp4":"4a7db2c51aa4e229e9.mp4","work/18/格鲁莫世界/assets/quiet.mp4":"c559f83e94ed3a9386.mp4","work/18/格鲁莫世界/assets/rain.mp4":"45050ff31a64a9c9e4.mp4","work/18/格鲁莫世界/assets/relay.mp4":"b33207655c34453c21.mp4","work/18/格鲁莫世界/assets/rift-demo.mp4":"2deb97e747110fb4a3.mp4","work/18/格鲁莫世界/assets/rift.mp4":"c890386de7a90855cf.mp4","work/18/格鲁莫世界/assets/shadow.mp4":"daa7adccc9ef4b2370.mp4","work/18/格鲁莫世界/assets/snap.mp4":"fd733c2749c25247c9.mp4","work/18/格鲁莫世界/assets/snips.mp4":"f201949dbe43baac2c.mp4","work/18/格鲁莫世界/assets/sun.mp4":"ab7ad58790d498c441.mp4","work/18/格鲁莫世界/assets/tide.mp4":"54fa22c989f3c45434.mp4","work/18/格鲁莫世界/assets/trailer.mp4":"289bc7b47f3646316b.mp4","work/18/格鲁莫世界/assets/turn.mp4":"d41a9d5a0d5427883c.mp4","work/18/格鲁莫世界/assets/twins.mp4":"ccf2fe959ca55bfd17.mp4","work/18/格鲁莫世界/assets/voice.mp4":"2c9bc819537707d2dd.mp4","work/18/特别场/一张票的背面/01-幕布林.mp4":"335518c63de47cb1e6.mp4","work/18/特别场/一张票的背面/02-倒着长的邮局.mp4":"3fd45c83d17d155977.mp4","work/18/特别场/一张票的背面/03-失物坡.mp4":"bfa2e738305ca0d6cc.mp4","work/18/特别场/一张票的背面/04-没睡的山.mp4":"6031846b13cf3622cb.mp4","work/18/特别场/一张票的背面/05-半拍码头.mp4":"d7ef392f12ac66f31e.mp4","work/18/特别场/一张票的背面/06-白纸河.mp4":"99b32308d9255311d7.mp4","work/18/特别场/一张票的背面/一张票的背面.mp4":"1d2d58da39a3d45344.mp4","work/18/特别场/你先过/一座桥，三种日出.mp4":"7c3eab673ac800d19e.mp4","work/18/特别场/你先过/下一幕/第五把伞.mp4":"45050ff31a64a9c9e4.mp4","work/18/特别场/你先过/你先过 · 双片连映.mp4":"953e1adb464749c450.mp4","work/18/特别场/你先过/单独放映/01 中间那位.mp4":"32ccd4eaf1b4ae5c11.mp4","work/18/特别场/你先过/单独放映/02 天刚亮了一下.mp4":"5a593ca01c3f920e0a.mp4","work/18/特别场/你先过/另两场日出/右边先让 · 露珠.mp4":"333166fb0541ec1660.mp4","work/18/特别场/你先过/另两场日出/左边先让 · 芦苇.mp4":"6095c75bce763db29d.mp4","work/18/特别场/再往左一点/借我靠一下.mp4":"53d3e7b1da2bfe0b5e.mp4","work/18/特别场/再往左一点/再往左一点.mp4":"d881fd9fc248d74dc3.mp4","work/18/特别场/再往左一点/掌心里的戏.mp4":"eade3376d56d82328a.mp4","work/18/特别场/再往左一点/歪着也行.mp4":"e50ce81e96b1bc4a95.mp4","work/18/特别场/画里的那位请入座/画里的那位请入座-横屏.mp4":"6ebf80087c330fca98.mp4","work/18/特别场/画里的那位请入座/画里的那位请入座-竖屏.mp4":"064cf42ef094ce9c75.mp4","work/18/特别场/第100张凭条/有一位到了.mp4":"98953bbefaf5439c5c.mp4","work/18/特别场/第100张凭条/第100张凭条.mp4":"2bd0d87b59e01e4fae.mp4","work/18/特别场/第100张凭条/袜子招领.mp4":"7437c59c772680c497.mp4","work/18/特别场/第100张凭条/这回我来.mp4":"f1b92a392a21875d62.mp4","work/18/特别场/走调/一封哨信，四个去处.mp4":"2deb97e747110fb4a3.mp4","work/18/特别场/走调/四封回信/01-排在我前面-27483617.mp4":"fc0e3a15b153f861b7.mp4","work/18/特别场/走调/四封回信/02-风转了个身-26372647.mp4":"b8eaae20a63fb75d68.mp4","work/18/特别场/走调/四封回信/03-差最后一步-33338333.mp4":"527c73d599c3ba4daf.mp4","work/18/特别场/走调/四封回信/04-你先收下-87655432.mp4":"7353f754150d6d27a8.mp4","work/18/特别场/走调/走调.mp4":"5d4a461c628d7d3912.mp4","work/19/格鲁莫世界/assets/mirror.mp4":"181667a1494cc32448.mp4","work/27/字跑了！.mp4":"782cec56b5bf767b95.mp4","work/27/格鲁来帮忙·三部连映.mp4":"b0d5a0a64fd4d29d23.mp4","work/27/格鲁莫世界/assets/pop.mp4":"9489028423a548f318.mp4","work/27/格鲁，别打拍子！· 演示.mp4":"7572f4e77f64e33eda.mp4","work/releases/别眨眼！·格鲁的照相馆.mp4":"35f1f3647ffa20acdf.mp4"}
const fastSource=src=>{if(!src||!src.startsWith('https://grumo-world.nice-bow-9789.chatgpt.site/'))return src;const file=streamPaths[decodeURI(new URL(src).pathname.slice(1))];return file?'https://grumo-world.netlify.app/media/'+file:src}
// Keep a single active player. Loading another film invalidates all pending callbacks.
let leaveScreen=null
function project(f,added=false){
 sheet('film')
 const movie=make('div','screen30'),info=make('div','summary')
 const poster=added?(local(f.poster)?f.poster:''):'art/f-'+f.id+'.webp'
 const image=make('img','still30')
 image.alt='';image.fetchPriority='high'
 if(poster)image.src=poster
 const controls=make('div','message30'),notice=make('span','sourceNote')
 notice.setAttribute('role','status')
 notice.setAttribute('aria-live','polite')
 const again=btn('重新播放','replay30',()=>openStream(current,0))
 controls.append(notice,again)
 movie.append(image,controls)
 panel.setAttribute('aria-label',f.title)
 const streams=[...new Set([fastSource(f.src),f.src].filter(Boolean))]
 let current=0,live=null,timer=0,buffer=0,serial=0
 const title=make('small','',added?'新放映':f.kind+'　/　'+seconds(f.duration))
 const select=make('div','quality30')
 const guide=make('div','filmHead30')
 guide.append(title,select)
 info.append(guide,make('h2','',f.title))
 if(f.desc)info.append(make('p','',f.desc))
 if(!added){
   const people=make('div','director')
   for(let i of f.actors){const card=a(home+'person/'+i);card.append(art(actor(i),false),document.createTextNode(name(i)));people.append(card)}
   let next=films[(films.indexOf(f)+1)%films.length]
   info.append(people,btn('下一部 · '+next.title,'mark',()=>project(next)))
   if(f.id!=='trio')info.append(a(home+'watch/'+f.id,'extra','去放映室 ↗'))
 }
 const shortcuts=make('div','shortcuts30')
 const games=a('#play','extra','去玩一场')
 games.onclick=()=>panel.close()
 shortcuts.append(games)
 if(f.src.startsWith('https://')){
   const original=a(f.src,'extra','打开原片 ↗')
   original.rel='noopener noreferrer';original.target='_blank';shortcuts.append(original)
 }
 info.append(shortcuts)
 function cancel(){
   clearTimeout(timer);clearTimeout(buffer)
   serial++
   if(live){
     const old=live;live=null
     old.pause();old.removeAttribute('src');old.remove();old.load()
   }
 }
 leaveScreen=()=>{cancel();leaveScreen=null}
 function message(text,act,label){
   notice.textContent=text
   controls.hidden=!text
   again.hidden=!act
   again.textContent=label||'重试'
   again.onclick=act||null
   movie.classList.toggle('card30',!!act)
 }
 function openStream(index,resume=0,auto=false){
   cancel();current=index
   const mark=serial
   const video=make('video')
   live=video
   video.controls=true;video.playsInline=true;video.preload='auto'
   video.setAttribute('playsinline','');video.setAttribute('webkit-playsinline','')
   video.setAttribute('x5-playsinline','true')
   video.setAttribute('aria-label',f.title)
   if(poster)video.poster=poster
   let started=false,postponed=false
   const valid=()=>mark===serial&&video===live&&panel.open&&movie.isConnected
   const position=()=>Math.max(resume,Number.isFinite(video.currentTime)?video.currentTime:0)
   const fail=()=>{
     if(!valid())return
     const at=position()
     if(!index&&streams.length>1&&!auto){openStream(1,at,true);return}
     cancel()
     movie.dataset.phase='failed'
     message('影片暂时没连上',()=>openStream(0,at),'重新播放')
   }
   const loading=()=>{
     if(!valid()||postponed)return
     clearTimeout(buffer);clearTimeout(timer)
     buffer=setTimeout(()=>{if(valid()&&!postponed)message(auto?'正在切换片源…':started?'正在缓冲…':'正在载入影片…')},450)
     const initialTime=video.currentTime
     timer=setTimeout(()=>{
       if(!valid()||postponed||video.currentTime>initialTime+.25)return
       if(started&&video.paused){message('');return}
       fail()
     },started?10500:8500)
   }
   function play(){
     if(!valid())return
     postponed=false
     message('')
     loading()
     const promise=video.play()
     if(promise)promise.catch(e=>{
       if(!valid()||e.name==='AbortError')return
       if(e.name==='NotAllowedError'){
         postponed=true;clearTimeout(timer);clearTimeout(buffer)
         message('点一下开始放映',play,'播放')
       }else fail()
     })
   }
   function moving(){
     if(!valid())return
     if(!started&&!added){try{localStorage.setItem('grumo.last28',f.id)}catch{}lastWatch()}
     started=true;postponed=false
     clearTimeout(timer);clearTimeout(buffer)
     if(movie.dataset.phase!=='playing'||!controls.hidden)message('')
     movie.dataset.phase='playing'
   }
   video.addEventListener('loadedmetadata',()=>{if(valid()&&resume>0&&resume<video.duration-.1)try{video.currentTime=resume}catch{}},{once:true})
   video.addEventListener('playing',moving)
   video.addEventListener('timeupdate',()=>{if(!video.paused&&video.readyState>=2&&video.currentTime>0)moving()})
   video.addEventListener('waiting',()=>{if(valid()&&started&&!video.paused)loading()})
   video.addEventListener('pause',()=>{if(valid()&&started){clearTimeout(timer);clearTimeout(buffer);message('')}})
   video.addEventListener('error',fail,{once:true})
   if(select.children.length)Array.from(select.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)))
   movie.dataset.phase='starting'
   movie.insertBefore(video,controls)
   video.src=streams[index]
   play()
 }
 if(streams.length>1){
   select.setAttribute('role','group')
   select.setAttribute('aria-label','清晰度')
   for(const [i,quality] of ['流畅','原片'].entries())select.append(btn(quality,'',()=>{
     if(current===i&&live)return
     openStream(i,live?.currentTime||0)
   }))
 }
 view.append(movie,info)
 openStream(0)
}

function openExtra(e){
 if(e.kind==='video'){project(e,true);return}
 if(e.kind==='html'){
  sheet('embed')
  const frame=make('iframe');frame.title=e.title;frame.src=e.src;frame.setAttribute('sandbox','allow-scripts allow-downloads');frame.referrerPolicy='no-referrer';view.append(frame);return
 }
 sheet();setHeading(e.title)
 if(e.desc)view.append(make('p','',e.desc))
 const box=make('div','mediaBox');view.append(box)
 if(e.kind==='text'){for(let p of String(e.text||'').split(/\r?\n/))view.append(make('p','',p))}
 if(e.kind==='image'){let im=art(e.src,false);im.alt=e.title;box.append(im)}
 if(e.kind==='audio'){let snd=make('audio');snd.src=e.src;snd.controls=true;box.append(snd);snd.play().catch(()=>{})}
}
document.addEventListener('grumo:cast',()=>search('cast'))
function search(mode){
 sheet('find')
 let castOnly=mode==='cast'
 setHeading(castOnly?'你在找谁？':'想看点什么？')
 let input=make('input');input.type='search';input.placeholder=castOnly?'输入中文名、英文名或住处':'试试 格鲁、Geruo、月亮…';input.setAttribute('aria-label',input.placeholder)
 let result=make('section');view.append(input,result)
 const key=v=>String(v).normalize('NFKC').toLowerCase().replace(/[\s，。？！、]/g,'')
 function fill(){
  result.replaceChildren()
  let term=key(input.value)
  let match=(...text)=>text.some(x=>key(x).includes(term))
  let section=(name,items)=>{
    if(!items.length)return
    result.append(make('h3','',name))
    let pad=make('div','items')
    for(let [title,sub,src,link] of items){
     let item=typeof link==='function'?btn('','hit',link):a(link,'hit')
     if(src)item.append(art(src))
     const entry=make('span','',title)
     if(sub)entry.append(make('small','',sub))
     item.append(entry);pad.append(item)
    }
    result.append(pad)
  }
  let people=cast.filter(d=>match(d.cn,d.en,d.place))
  if(!castOnly)section('刚刚到站',extras.filter(d=>match(d.title,d.desc,label[d.kind])).map(d=>[d.title,label[d.kind],'',()=>openExtra(d)]))
  if(term||castOnly)section('居民',people.map(d=>[d.cn+'  '+d.en,d.place,actor(d.id),home+'person/'+d.id]))
  if(!castOnly){
   section('互动与去处',[...list.map(([t,d,i,l])=>[t,d,l]),...other].filter(([t,d])=>match(t,d)).map(([t,d,l])=>[t,d,'',l]))
   section('影片',films.filter(f=>match(f.title,f.kind,...f.actors.flatMap(i=>[name(i),cast[i-1].en]))).map(f=>[f.title,seconds(f.duration),'art/f-'+f.id+'.webp',()=>project(f)]))
   if(!term)section('居民',people.map(d=>[d.cn+'  '+d.en,d.place,actor(d.id),home+'person/'+d.id]))
   section('故事',cast.filter(d=>match(d.title,d.cn,d.en,'故事')).map(d=>[d.title,d.cn,'',home+'read/'+d.id]))
  }
  if(!result.childElementCount)result.append(make('p','','没找到。换个字，或者试试英文名。'))
 }
 input.oninput=fill;fill();input.focus({preventScroll:true})
}
const rooms=['start','shows','play','cast','shelf','map','carry','new']
const portal=$('#curtain'),quiet=matchMedia('(prefers-reduced-motion: reduce)')
let paint=null, filmPos=0, storyPos=11, placePos=0, gamePos=0
const pad=n=>String(n).padStart(2,'0')
const loop=(n,t)=>((n%t)+t)%t
const link=(route,value)=>'#'+route+(value==null?'':'/'+value)
function setPage(route,value){
 const hash=link(route,value)
 if(location.hash!==hash)history.replaceState(null,'',hash)
}
function enter(el){if(!quiet.matches&&el.animate)el.animate([{transform:'translateY(6px)',opacity:.57},{transform:'none',opacity:1}],{duration:235,easing:'ease-out'})}
function slide(node,change){
 let down=null
 node.addEventListener('touchstart',e=>{if(e.touches.length===1)down=e.touches[0]},{passive:true})
 node.addEventListener('touchend',e=>{if(!down||!e.changedTouches.length)return;const dx=e.changedTouches[0].clientX-down.clientX,dy=e.changedTouches[0].clientY-down.clientY;down=null;if(Math.abs(dx)>50&&Math.abs(dx)>1.5*Math.abs(dy)){change(dx<0?1:-1)}},{passive:true})
}
function reveal(n,update=true){
 filmPos=loop(n,films.length)
 const f=films[filmPos],s=$('#posters')
 s.replaceChildren()
 for(const j of [-1,1,0]){
  const i=loop(filmPos+j,films.length),k=films[i]
  const card=btn('',j===0?'posterMain':'posterSide '+(j<0?'back':'next'),()=>j?reveal(i):project(k))
  card.setAttribute('aria-label',(j?'切换至':'播放')+'《'+k.title+'》')
  card.append(art('art/quick/f-'+k.id+'.webp',false));s.append(card)
 }
 $('#filmCounter').textContent=pad(filmPos+1)+' / '+films.length+'　'+f.kind+'　'+seconds(f.duration)
 $('#nowTitle').textContent=f.title;$('#nowCaption').textContent=f.desc
 $('#watch32').onclick=()=>project(f)
 if(update){enter($('.filminfo'));enter(s);setPage('shows',f.id)}
 lastWatch()
}
$('#filmPrev').onclick=()=>reveal(filmPos-1)
$('#filmNext').onclick=()=>reveal(filmPos+1)
slide($('#posters'),d=>reveal(filmPos+d))
function directory(title,rows,onselect){
 sheet('find directory32');setHeading(title)
 const area=make('div','items')
 for(const [i,r]of rows.entries()){
  const el=btn('','hit',()=>{panel.close();onselect(i)})
  if(r[2])el.append(art(r[2]))
  const t=make('span','',r[0]);t.append(make('small','',r[1]));el.append(t);area.append(el)
 }
 view.append(area)
}
$('#allFilms').onclick=()=>directory('选一部动画',films.map(f=>[f.title,f.kind+' · '+seconds(f.duration),'art/quick/f-'+f.id+'.webp']),i=>reveal(i))
const games32=[...list,['各响各的','给九个邻居排一张唱片。','art/mix.webp',root+'各响各的.html'],['还没落地','伸手，接住那颗泡泡。','art/fall.webp',root+'还没落地.html'],['别眨眼！','给格鲁莫们拍一张合影。','art/crowd.webp',wrap+'别眨眼！·格鲁莫合影.html']]
for(let [i,g]of games32.entries()){
 const el=btn('','',()=>game(i));el.append(make('span','',pad(i+1)),document.createTextNode(g[0]))
 $('#picks').append(el)
}
$('#gameArt').addEventListener('load',e=>e.target.style.backgroundImage='none')
function game(i,update=true){
 gamePos=loop(i,games32.length)
 const [title,hint,img,to]=games32[gamePos]
 $$('#picks button').forEach((b,k)=>b.setAttribute('aria-pressed',String(k===gamePos)))
 $('#playPreview').href=to;$('#playPreview').setAttribute('aria-label','开玩 '+title)
 if($('#gameArt').getAttribute('src')!==img){
  $('#gameArt').style.backgroundImage='';$('#gameArt').src=img
 }
 $('#gameArt').alt=title;$('#actionLine').textContent=hint
 if(update){setPage('play',gamePos+1);enter($('#playPreview'))}
}
slide($('#playPreview'),d=>game(gamePos+d))
function story(id,update=true){
 storyPos=loop(id-1,35)+1
 const d=books[storyPos]
 $('#ill32').src='work/18/格鲁莫世界/assets/dusk/'+d.id+'.webp';$('#ill32').alt=d.title
 $('#writer32').textContent=d.cn+'　'+d.en+' ↗';$('#writer32').href=home+'person/'+d.id
 $('#ch32').textContent=pad(d.id)+' / 35　'+d.place
 $('#chapterTitle').textContent=d.title
 $('#lines32').replaceChildren(...d.story.split('\n').map(x=>make('p','',x)))
 $('#full32').textContent='写回信 ↗';$('#full32').href=home+'ticket/'+d.id
 if(update){setPage('shelf',d.id);enter($('.book32'));window.scrollTo(0,0)}
}
$('#library').onclick=()=>directory('选一篇故事',cast.map(d=>[d.title,d.cn+' · '+d.place,actor(d.id)]),i=>story(i+1))
$('#nextPage').onclick=()=>story(storyPos+1)
$('#backPage').onclick=()=>story(storyPos-1)
slide($('.book32'),d=>story(storyPos+d))
const pins=[[17,32],[45,23],[80,27],[83,74],[48,86],[14,75]]
zones.forEach(([label],i)=>{
 const b=btn(label,'',()=>place(i));b.style.left=pins[i][0]+'%';b.style.top=pins[i][1]+'%';$('#chart32').append(b)
})
function place(i,update=true){
 placePos=loop(i,6)
 const [where,k,x,y,tag,copy]=zones[placePos],people=cast.filter(r=>r.place===where)
 $$('#chart32 button').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===placePos)))
 $('#mapCount').textContent=pad(placePos+1)+' / 06　'+people.length+' 位居民'
 $('#placeTitle').textContent=where;$('#placeLine').textContent=copy||tag
 const faces=$('#faces32');faces.replaceChildren()
 for(const d of people){const u=a(home+'person/'+d.id);u.title=d.cn;u.setAttribute('aria-label',d.cn);u.append(art(actor(d.id),false));faces.append(u)}
 $('#visit32').href=home+'atlas/'+k
 if(update){enter($('.placard32'));setPage('map',placePos+1)}
}
$('#wander').onclick=()=>place(placePos+1+Math.floor(5*Math.random()))
const covers=['moon','letters','crowd','rhythm','f-snap']
for(const [i,[title,sub,file]]of downloads.entries()){
 const item=a(file.endsWith('.mp4')?fastSource('https://grumo-world.nice-bow-9789.chatgpt.site/work/releases/'+file):file)
 if(!file.endsWith('.mp4'))item.download=file.split('/').pop()
 const copy=make('span');copy.append(make('strong','',title),make('small','',sub))
 item.append(art('art/'+covers[i]+'.webp'),copy,make('b','',i===4?'▶':'ZIP ↓'));$('#release32').append(item)
}
const drawer=$('#moremenu')
function shut(){drawer.hidden=true;$('#more32').setAttribute('aria-expanded','false')}
$('#more32').onclick=()=>{drawer.hidden=!drawer.hidden;$('#more32').setAttribute('aria-expanded',String(!drawer.hidden))}
document.addEventListener('click',e=>{if(!e.target.closest('#more32'))shut()})
$('.cross').onclick=()=>panel.close()
panel.addEventListener('click',e=>{if(e.target.closest('a[href^="#"]'))panel.close()})
panel.onclose=()=>{if(!panel.open)clearView()}
panel.onclick=e=>{if(e.target===panel){const r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close()}}
$('.find32').onclick=()=>search('any')
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){shut();return}
 if(panel.open||e.ctrlKey||e.altKey||e.metaKey||!['ArrowLeft','ArrowRight'].includes(e.key))return
 const d=e.key==='ArrowLeft'?-1:1
 switch(document.body.dataset.room){
 case 'shows':reveal(filmPos+d);break
 case 'play':game(gamePos+d);break
 case 'shelf':story(storyPos+d);break
 case 'map':place(placePos+d);break
 case 'cast':$(d===1?'.tug27':'.prev27')?.click()
 }
})
function route32(){
 const [slug,param]=location.hash.slice(1).split('/')
 if(slug==='content')return
 const alt={curtain:'cast',cinema:'shows',atlas:'map',games:'play',stories:'shelf',downloads:'carry'}
 const where=rooms.includes(slug)?slug:alt[slug]||'start'
 if(panel.open)panel.close()
 shut()
 document.body.dataset.room=where
 $$('.room').forEach(el=>el.hidden=el.dataset.view!==where)
 $$('#route a').forEach(el=>{if(el.hash==='#'+where)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current')})
 const number=Number(param)
 if(where==='start'){if(!paint)paint=window.night32();else paint()}
 if(where==='shows')reveal(films.some(x=>x.id===param)?films.findIndex(x=>x.id===param):filmPos,false)
 if(where==='play')game(Number.isInteger(number)?number-1:gamePos,false)
 if(where==='shelf')story(Number.isInteger(number)?number:storyPos,false)
 if(where==='map')place(Number.isInteger(number)?number-1:placePos,false)
 if(where==='cast'){
   portal.dataset.page='cast'
   if(!portal.firstChild)portal.append(document.createComment('stage'))
 }
 document.title=['格鲁莫世界','放映室','游乐场','格鲁莫小剧场','夜读','世界地图','作品下载','新到的作品'][rooms.indexOf(where)]+' · GRUMO'
 window.scrollTo(0,0)
}
function newWorks32(){
 fresh()
 const has=$('#moremenu [href="#new"]')
 if(extras.length&&!has)drawer.prepend(a('#new','','新到的作品'))
 if(!extras.length&&has)has.remove()
 if(!extras.length&&document.body.dataset.room==='new')location.replace('#start')
}
window.newWorks32=newWorks32
window.addEventListener('hashchange',route32)
route32()
let loaded=Date.now()
function update(){
 if(Date.now()-loaded<30000)return
 loaded=Date.now()
 const n=make('script');n.src='updates/list.js?v='+Math.floor(loaded/300000);n.onload=()=>{newWorks32();n.remove()};n.onerror=()=>n.remove();document.head.append(n)
}
addEventListener('pageshow',update)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)update()})
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./sw.js').catch(()=>{})
})()
