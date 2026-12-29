/* Periodontal identification notes. The two book references use the
   Chinese printed page and English PDF page, respectively. */
(() => {
'use strict';
const sources={
  paste:['Dentsply Sirona · 牙面抛光膏','https://www.dentsplysirona.com/content/dam/dentsply/pim/manufacturer/Preventive/Prophy/Paste/Nupro_Prophy_Paste/GR538744001-8-Prophy-Paste-DFU-mteigis-en-1309.pdf'],
  probes:['HuFriedy · 探针与刻度','https://www.hufriedygroup.com/sites/default/files/B_Diagnostic_HF-120_2018_v1.pdf'],
  cpi:['WHO · CPI 探针','https://iris.who.int/bitstream/handle/10665/97035/9789241548649_eng.pdf?sequence=1#page=57'],
  perio:['HuFriedy · 洁治器及刮治器','https://www.hufriedygroup.com/sites/default/files/D_Periodontal_HF-120_2018_v4.pdf'],
  chart:['HuFriedy · 中文器械目录','https://catalog.hufriedygroup.com/pdf/HF-120ZH-Book-2309-v3a-online.pdf'],
  forms:['Nordent · 工作端与弯柄','https://nordent.com/wp-content/uploads/2020/05/Nordent-Catalog-Hygiene-Pages.pdf#page=20'],
  marker:['HuFriedy · 牙周袋标记镊','https://www.hufriedygroup.com/en/tissue-forceps/2-goldman-fox-pocket-marker'],
  stone:['HuFriedy · 刃部与磨锐工具','https://www.hufriedygroup.com/sites/default/files/2018-07/Hu-Friedy_Its_About_Time_Manual_eBook.pdf']
};
const items=[],suggestions=[];
let area='牙周检查';
function add(id,name,en,cn,eng,alias,parts,use,a,b,clue,ref){
  items.push({id,name,en,area,alias,cn,eng,source:sources[ref],parts:parts.split(' '),
    use,points:[a,b],clue,no:String(items.length+1).padStart(2,'0')});
}
add('williams','Williams 牙周探针','Williams periodontal probe',262,'299–300','威廉姆斯 牙周袋探针 牙周刻度探针 龈上洁治','测量端 刻度 弯颈',
 '用于测量牙周袋深度。本例的毫米刻度为 1、2、3、5、7、8、9、10。','短直测量端与颈部成角，端部圆钝。','3 到 5、5 到 7 两段间距较大，不标 4 和 6。','先看两处较宽的刻度间隔。','probes');
add('unc15','UNC-15 牙周探针','UNC-15 periodontal probe',262,'299–300','UNC15 北卡 罗来纳 牙周袋探针 15mm 牙周刻度探针 龈下刮治','钝端 分段刻度 弯颈',
 '用于牙周探诊和记录深度。量程示例为 15 mm。','细长直杆逐毫米标记，测量段比图示 Williams 型长。','4–5、9–10、14–15 mm 处用宽色带分段。','找最长的一段密刻度和三条宽带。','probes');
add('cpi-probe','WHO 牙周探针','WHO CPI probe',262,'299–300','CPI CPITN 社区牙周指数 球头探针 筛查 BPE','小球 黑色带 弯颈',
 '用于社区牙周指数检查。本例显示带附加刻度的球头型。','末端有直径约 0.5 mm 的小球，图中放大显示。','3.5–5.5 mm 处为连续黑带，另有 8.5、11.5 mm 标记。','在刻度杆尖端找小球。','cpi');
add('nabers','Nabers 根分叉探针','Nabers furcation probe',263,'300–301','根分叉病变探针 弯形探针 奈伯斯 分叉区','圆钝端 弧形刻度 双端柄',
 '用于探查多根牙的根分叉区。','长测量段形成平滑的大弧，末端圆钝。','本例沿弧线按 3、6、9、12 mm 分段。','先找两端带刻度的长圆弧。','chart');
add('odu-explorer','ODU 11/12 牙石探针','ODU 11/12 explorer',null,null,'龈下探针 探查针 牙石检查 龈下牙石 11-12','探查尖 复弯颈 握柄',
 '用于探查根面不规则处和龈下沉积物。','细长的复弯颈接一段短而尖的弯钩。','钩端从细圆丝连续收尖，没有刻度或宽刃。','观察细钩，留意有无宽刃和刻度。','probes');
add('saliva-ejector','弱吸管','Low-volume saliva ejector',33,62,'弱吸头 小吸管 低容量吸唾管 吸唾器 排唾管','开槽吸头 可弯管 接管口',
 '用于吸引唾液等液体。','细软管前段弯曲，末端带有开槽的吸头。','另一端平直，管径较小，和强吸管头的宽斜口容易区分。','找带多条吸液槽的弯管。');

area='手用洁治';
add('straight-sickle','直镰形洁治器','Straight sickle scaler',184,220,'前牙 直镰刀形 直角洁治器 直镰型 大镰刀 龈上洁治 洁牙器','尖端 直刃 连接颈',
 '用于辨认手用龈上洁治器的直刃型。','工作端转折后直直伸出，刃尖锐利。','刃体呈三角形截面，刃面两侧各有一条切缘。','找近直线的刃和清楚的尖角。');
add('sickle-h6','前牙弯镰形洁治器','H6/H7 anterior sickle scaler',185,221,'H6/H7 H6 H7 细镰形 小镰刀 弯镰型 洁牙器 龈上洁治','尖端 弧形刃 短弯颈',
 '前牙区镰形洁治器示例，图示 H6/H7 型。','刃从根部连续内弯，末端收成锐尖。','两端的连接颈短，偏离握柄轴线较少。','顺着刃背看它怎样弯成尖钩。','perio');
add('sickle-204','后牙镰形洁治器','204S posterior sickle scaler',185,221,'204S 牛角形 牛角型 后牙弯镰刀 弯镰型 龈上洁治','镰尖 弯刃 复弯颈',
 '用于辨认后牙区的龈上洁治器，图示 204S 型。','两端弯向相反方向，颈部有明显的连续折弯。','刃尖呈钩状，刃背向尖端渐细。','先看长复弯颈，再找尖锐镰尖。','perio');
add('hoe-md','邻面锄形洁治器','Mesial/distal hoe scaler',264,302,'近中 远中 锄形刮治器 锄型 龈上洁治','横刃 扁头 弯颈',
 '近远中邻面用的锄形器械示例。','末端形似小锄，宽刃横跨扁头。','图示近远中型颈部侧折较明显，从侧面可见刃片转向。','旋转到侧面找横过来的小刃片。');
add('hoe-bl','颊舌面锄形洁治器','Buccal/lingual hoe scaler',264,302,'颊面 舌面 颊舌侧 锄形刮治器 锄型 龈上洁治','横刃 宽面 直颈段',
 '颊舌面用的锄形器械示例。','末端展成扁宽刃片，边缘平直。','图示颊舌面型有较长的直颈段，正面可见刃片宽面。','看直颈段末端的宽平横刃。');
add('perio-file','牙周锉','Interdental periodontal file',268,306,'牙间锉 牙石锉 牙周锉刀 锉形洁治器 Hirschfeld','锉齿 锉面 成角颈',
 '用于辨认针对坚硬沉积物的多刃牙周器械。','工作端为扁长板状，表面排列多道横向刃嵴。','从侧面看锉齿像排列整齐的小台阶。','找宽面上一排平行的齿。');

area='通用刮治';
const universal='圆趾 刃面 末端柄';
add('columbia','Columbia 4R/4L 通用刮治器','Columbia 4R/4L universal curette',null,null,'哥伦比亚 4L/4R 通用型 全能型 后牙 龈下刮治',universal,
 '后牙通用刮治器示例，一片工作刃有两条可用切缘。','刃趾和刃背圆钝，刃面与末端柄约成直角。','本例末端柄较短，弯刃宽，刃面两侧等高。','看短弯颈前方对称的圆趾宽刃。','chart');
add('langer','Langer 1/2 通用刮治器','Langer 1/2 universal curette',176,213,'兰格 朗格 通用型 全能型 龈下刮治',universal,
 '结合分区型弯柄与通用型双切缘的刮治器。','颈部有多处转折，轮廓接近后牙 Gracey。','放大看刃面，它与末端柄约成直角，两侧切缘等高。','先看复弯，再找同高的两条切缘。','chart');
add('barnhart','Barnhart 通用刮治器','Barnhart universal curette',174,211,'巴恩哈特 班哈特 通用型 全能型 龈下刮治',universal,
 '用于辨认通用型刮治器的另一种弯柄外形。','图示刃片细长，向圆钝的趾端过渡。','末端柄较直，刃面近垂直于末端柄，左右切缘对称。','观察细长刃片和两侧等高的切缘。','perio');

area='分区刮治';
// The first number identifies a double-ended pair. The site field is also
// used to build the interactive tooth-surface index on the learning page.
function gracey(n,site,shape,tip,clue){
  const pair=n+'/'+(n+1);
  add('gracey-'+n,'Gracey '+pair+' 刮治器','Gracey '+pair+' area-specific curette',n<=5?177:178,n<=5?214:215,
    '龈下刮治 特定区域 专用型 格雷西'+pair+' 葛瑞西'+pair+' Gracey'+n+'-'+(n+1)+' '+site,
    '圆趾 倾斜刃面 末端柄','常见对应部位为'+site+'。刃面与末端柄约成 70°，以较低侧的切缘为工作刃。',shape,tip,clue,'perio');
  Object.assign(items.at(-1),{pattern:pair,site,type:site});
}
gracey(1,'前牙','图示两端柄较直，浅折后接短弧刃。','刃背圆，末端有圆趾，刃面略偏向一侧。','沿握柄轴线找浅弯的前牙型。');
gracey(3,'前牙','图示颈部有一处短折，末段与握柄轴线略错开。','与 1/2 同属前牙型，弯度差异小，实物需看柄上标号。','留意本例前牙型短颈的侧向偏移。');
gracey(5,'前牙与前磨牙','本例末端柄比 1/2、3/4 长，柄身到刃部过渡较缓。','长斜段之后接一段近直的末端柄和圆趾刃。','找比前牙短柄型更长的浅折段。');
gracey(7,'后牙颊舌面','两段转折在同一视角下形成浅折线。','刃片有圆趾，整体侧向偏移比图示 9/10 小。','观察浅折柄与短弧刃的连接处。');
gracey(9,'后牙颊舌面','本例的双弯颈展开较宽，第二段较长。','和 7/8 对应部位相近，需结合弯柄与型号辨认。','找展开比图示 7/8 更宽的弯柄。');
gracey(11,'后牙近中面','工作柄有多处转折，图中末段回向柄轴，刃趾偏向一侧。','和 13/14 对照看末端柄及刃趾朝向。实物以型号为准。','本例工作端内收，配对的是后牙近中面。');
gracey(13,'后牙远中面','本例颈部先向外跨出，转折后刃趾朝向和 11/12 不同。','从末端柄向刃趾追踪，圆趾短刃与长复弯颈形成反折。','本例弯柄外展，配对的是后牙远中面。');
gracey(15,'后牙近中面','长复弯颈类似 13/14，末端为近中面刃型。','与 11/12 比较，图示连接柄转折更宽。','看近中面刃型如何接到外展柄上。');
gracey(17,'后牙远中面','颈部弯曲明显，末端柄较长。','与图示 13/14 比较，刃片较小，末端柄伸出更远。','找外展长柄和较小的远中面刃。');
add('gracey-extended','加长型 Gracey 11/12','Extended shank Gracey 11/12',180,217,'After Five 加长刮治器 11-12 龈下刮治 后牙近中面 格雷西','圆趾 薄刃 加长柄',
 '用于辨认后牙近中面加长型。以 After Five 为例，末端柄较标准型长约 3 mm。','保留 11/12 的复弯方向，最后一段直柄延长。','刃片较薄，长度接近标准型。','先找长直段，再比较刃长。','chart');
add('gracey-mini','迷你型 Gracey 11/12','Mini-bladed Gracey 11/12',182,218,'Mini Five 迷你五型 短刃 小号 微型 11-12 龈下刮治 格雷西 后牙近中面','圆趾 短刃 加长柄',
 '用于辨认后牙近中面短刃型。Mini Five 的末端柄加长，刃长约为标准型的一半。','加长的末端柄前方只有一小段弯刃。','趾端仍为圆钝形，和尖细探查钩的轮廓不同。','观察长柄尽头的短小圆趾刃。','chart');

area='超声抛光';
add('ultra-unit','超声洁治机','Ultrasonic scaling unit',187,223,'超声波洁牙机 超声洁牙器 超声波洁治器 磁致伸缩 龈上洁治','手柄 连接线 主机',
 '用于辨认超声洁治系统的主机和手柄。','机身前方带调节旋钮和指示区。','软管连接笔状手柄，前端有细弯工作尖。','找带旋钮、连线和笔状手柄的主机。');
const insertParts='工作尖 握套 换能片';
add('supra-tip','龈上超声工作尖','Supragingival ultrasonic insert',188,'223–224','超声洁治器 龈上洁治 工作头 粗尖 磁致伸缩',insertParts,
 '用于辨认龈上型超声洁治工作尖。此组均以磁致伸缩式插入件为例。','金属尖较宽，末段向一侧弯曲并逐渐收窄。','握套另一端带有成束的长金属片。','比较同组工作尖的宽度和曲率，找较宽的弯尖。');
add('sub-tip','龈下超声工作尖','Slim subgingival ultrasonic insert',189,'224–225','龈下刮治 超声牙周细尖 龈下洁治器 工作头 磁致伸缩',insertParts,
 '用于辨认细长的牙周型超声工作尖。','尖部比图示龈上型更细长，前端平滑收窄。','工作段呈细缓弧形，尖端没有膨大的球头。','对照细长弧尖和根分叉型的末端。');
add('furcation-tip','根分叉超声工作尖','Ball-ended furcation insert',190,225,'超声洁治器 分叉区 球形工作尖 工作头 龈下刮治',insertParts,
 '用于辨认根分叉区的超声工作尖，本例采用球头式。','弯曲细颈的最末端有一颗小球。','握套后带有换能片，和带刻度的手用探针容易区分。','看插入件很细的弯尖末端有无小球。');
add('prophy-cup','橡皮抛光杯','Rubber prophy cup',50,83,'橡胶杯 洁牙杯 抛光橡皮杯 橡皮碗 洁治抛光','杯口 内肋 连接柄',
 '洁治后抛光附件的杯形示例。','外形呈喇叭状，端部是凹下的圆杯口。','杯内可见凸起的橡胶肋，柄端为短螺纹连接件。','看端面是有内肋的凹杯还是刷丝。');
add('prophy-brush','牙面抛光刷','Prophy brush',50,83,'毛刷杯 小毛刷 抛光毛刷 洁牙刷','刷毛 固位座 连接柄',
 '牙面抛光附件的毛刷示例。','短金属座的前方是一束展开的刷毛。','端面可见分散的纤维，末端没有连续的橡胶杯缘。','找短柄顶端的密集细丝。');
add('prophy-paste','牙面抛光膏','Prophylaxis paste',null,null,'洁牙膏 预防膏 抛光糊剂 抛光剂','膏体 杯缘 杯底',
 '与抛光附件配套的膏状材料。此处为小杯分装示意。','短而宽的杯口向外翻边，杯底较窄。','从上方能看到杯内连续的膏面及浅浅的旋纹。','先找装有膏体的宽口小杯。','paste');
add('air-polisher','喷砂洁牙机','Air polisher',54,'87–88','喷粉机 喷砂机 喷砂抛光器 喷砂洁治器','弯喷嘴 粉仓 主机',
 '用于辨认带独立储粉仓的喷砂抛光设备。','机身上方有带盖的圆筒形粉仓。','连接管通向短弯喷嘴，喷嘴末端为开口。','找圆筒形粉仓和弯管喷嘴。');

area='外科维护';
add('kirkland','Kirkland 牙龈刀','Kirkland gingivectomy knife',266,304,'肾形刀 肾形牙周刀 龈切刀 牙周手术','肾形刃 刃背 连接颈',
 '用于辨认牙龈切除及成形相关的肾形刀。','刃片较宽，轮廓像一枚不对称的豆形。','外侧为饱满弧线，内缘在靠近颈部处凹入。','从宽面看向外鼓出的肾形轮廓。');
add('orban','Orban 牙间刀','Orban interdental knife',267,305,'奥班刀 矛形刀 枪形刀 牙间隙刀 牙周手术','矛尖 双侧刃 连接颈',
 '用于辨认牙间区的矛形刀。','长菱形的薄刃两侧向尖端会聚。','刀刃与细颈成角，宽面窄长。','找有左右两刃的细长矛尖。');
add('back-hoe','回力骨锄','Back-action bone hoe',265,303,'反向骨锄 回力刮治器 牙周骨锄 骨修整 外科锄','回弯刃 曲颈 柄部',
 '牙周外科骨修整器械，旧译「回力刮治器」。','宽厚的末端向柄侧卷回，前缘平展。','工作颈粗壮，侧面呈较深的弯曲。','顺着宽厚的刃片寻找回弯。');
add('pocket-marker','牙周袋标记镊','Goldman-Fox pocket marker',null,null,'袋底标记镊 定点镊 牙周袋标记器 牙周手术','标记尖 刻度臂 镊柄',
 '用于辨认将袋底位置标记在牙龈外表面的器械。','两条弹性镊臂一长一短。','一侧有刻度，另一侧末端向刻度臂折出一个尖点。','在刻度臂对面找一个内向小尖。','marker');
add('perio-stone','磨锐石','Sharpening stone',192,227,'磨石 牙周磨刀石 油石 磨刃石 洁治器磨刀石','磨面 棱边 侧面',
 '用于手用洁治器和刮治器刃部维护，图示长方形磨石。','宽面平坦，侧面厚度均匀。','边缘平直，端面为带小倒角的矩形。','观察扁长的长方体和宽平面。','stone');
add('test-stick','刃口测试棒','Acrylic test stick',null,null,'试刃棒 锐度测试棒 磨锐棒 亚克力棒 检测棒','端面 测试面 握持区',
 '用于检查器械刃口锐度的硬质树脂棒。','圆柱棒表面光滑，端部为小圆面。','图示握持端带防滑圈，另一端保持平滑。','看测试段是否为等粗的光滑圆柱。','stone');

function pair(a,b,label,difference){
  suggestions.push([a,b,label]);
  for(const [id,other] of [[a,b],[b,a]]){
    const v=items.find(x=>x.id===id);
    if(!v.pair)Object.assign(v,{pair:other,difference});
  }
}
pair('gracey-11','gracey-13','11/12 与 13/14','同一视角下看末端柄和圆趾的方向。11/12 常对应后牙近中面，13/14 对应远中面。旋转后屏幕左右会变，实物需核对柄上标号。');
pair('sickle-204','columbia','镰尖与圆趾','镰形洁治器末端收尖，刃体截面近三角形。通用刮治器有圆趾和圆钝的刃背。');
pair('langer','gracey-11','通用型与分区型','两者均有复弯颈。通用型刃面与末端柄约呈直角，两侧切缘等高。Gracey 刃面倾斜，工作刃在较低侧。');
pair('williams','unc15','两种刻度探针','Williams 的 3 至 7 mm 段仅标出中间的 5。UNC-15 的刻度更密，量程更长。');
pair('cpi-probe','nabers','球头与根分叉探针','WHO 型直杆末端有小球，Nabers 型的刻度段是弯曲长弧。');
pair('odu-explorer','gracey-11','探查钩与刮治刃','同为 11/12，ODU 是细尖的探查钩，Gracey 是有刃面和圆趾的刮治器。');
pair('straight-sickle','sickle-h6','直镰与弯镰','沿刃背观察，直镰的工作段接近直线，弯镰的弧线一直延伸到尖端。');
pair('hoe-md','hoe-bl','两种锄形工作端','看横刃和颈的相对方向。图示邻面型侧向转折明显，颊舌面型有较长的直颈段。');
pair('perio-file','hoe-md','牙周锉与锄形器','牙周锉的工作面有一排刃齿，锄形器的末端为一道平直横刃。');
pair('barnhart','columbia','两种通用刮治器','两者均为圆趾双切缘。图示 Barnhart 刃较细长，Columbia 刃较宽、末端柄较短。');
pair('gracey-1','gracey-3','1/2 与 3/4','两者均为前牙型。比较图示短颈侧向偏移，型号仍以实物标记为准。');
pair('gracey-5','gracey-7','5/6 与 7/8','本例 5/6 有较长的浅斜段，7/8 的柄部转折更明显。');
pair('gracey-9','gracey-7','7/8 与 9/10','两者都常对应后牙颊舌面。图示 9/10 的连接柄展开更宽。');
pair('gracey-15','gracey-11','两种近中面刮治器','同为近中面刃型，15/16 的连接柄像 13/14，外展幅度更大。');
pair('gracey-17','gracey-13','两种远中面刮治器','两者同为远中面刃型，图示 17/18 有更长的末端柄和较小的刃片。');
pair('gracey-extended','gracey-mini','加长型与迷你型','两者末端柄均加长。迷你型刃长约为标准型的一半，注意对照同一比例下的工作端。');
pair('supra-tip','sub-tip','龈上与龈下工作尖','图示龈上尖较宽、折弯较急，龈下尖细长且曲线平缓。不同系统外形可能不同。');
pair('furcation-tip','sub-tip','球形与细长工作尖','分叉型示例的细颈尽头有小球，龈下细尖沿弧线渐细。');
pair('ultra-unit','air-polisher','超声与喷砂设备','图示超声洁治机带调节旋钮和细尖，喷砂机有圆形粉仓及短管喷嘴。');
pair('prophy-cup','prophy-brush','橡皮杯与抛光刷','橡皮杯有连续的杯缘，抛光刷前端为分散的刷毛。');
pair('prophy-paste','prophy-cup','抛光膏与橡皮杯','装膏的小杯有宽沿和膏面，橡皮抛光杯有杯腔和连接柄。');
pair('saliva-ejector','sub-tip','吸唾管与工作尖','弱吸管有开槽吸头和软管。图示超声插入件有细金属尖和换能片。');
pair('kirkland','orban','肾形刀与矛形刀','Kirkland 刀刃较宽、外缘弧形。Orban 刀的两条刃线在尖端会聚。');
pair('back-hoe','hoe-bl','骨锄与洁治锄','图示骨锄宽厚而向后卷曲，颊舌面洁治锄的直颈较长，末端是短横刃。');
pair('pocket-marker','williams','标记镊与刻度探针','标记镊一臂有刻度，另一臂有标记尖。探针的测量杆独立伸出。');
pair('perio-stone','test-stick','磨锐石与测试棒','磨锐石有平坦宽面，用于磨锐。图示测试棒为光滑圆柱，用于检测锐度。');
ATLAS.push({id:'perio',name:'牙周器械',unit:'件',model:'Perio',detail:'局部',quizPrompt:'这是哪件牙周器械或材料？',items,suggestions,sources});
})();
