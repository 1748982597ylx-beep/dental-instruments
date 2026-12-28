// One illustrative design per entry. Page pairs refer to Boyd (Chinese print / English PDF).
(() => {
'use strict';
const items=[];
const base='https://www.straumann.com/content/dam/media-center/straumann/';
const sources={
  pine:['LZQ · 菠萝形修骨钻','https://www.lzqtools.com/product/dental-pineapple-lab-burs-coarse-bone-trimmer-kit'],
  bone:['Cowellmedi · 骨修整钻','https://www.cowellmedi.com/upload/COWELL%C2%AE%20Implant%20Solution_V.32_Expert%20instruments_30c26.pdf#page=29'],
  punch:['Straumann · 牙龈环切钻',base+'en/documents/brochure/technical-information/702526-en_low.pdf'],
  cortical:['Bionnovation · 骨皮质穿孔钻','https://biomedent.com.au/wp-content/uploads/2022/09/BT-2022-ENG-Corticale-Drill.pdf'],
  terms:['中国口腔种植学杂志 · 滋养孔','https://zgkqzzxzz.cndent.com/CN/article/downloadArticleFile.do?attachType=PDF&id=305#page=4'],
  mesh:['Salvin · 钛网','https://salvin.com/product/salvin-ti-mesh-main-salvin-mesh-ti-titanium-mesh'],
  hiossen:['Hiossen · CAS 与 LAS 器械图解','https://hiossen.com/wp-content/uploads/2026/01/Hiossen-Surgical-Kits_PC26HSKLTR1.0_V1.pdf'],
  mazor:['devemed · 窦提升手用器械','https://devemed.de/wp-content/uploads/17_Flyer_Mazor.pdf'],
  basic:['Straumann · 外科器械图解',base+'en-us/documents/brochure/product-information/USLIT.1017-Basic-Information-on-the-Surgical-Procedures.pdf'],
  box:['Straumann · 工具盒配置图',base+'en/documents/brochure/technical-information/490.070-en_low.pdf#page=6'],
  blt:['Straumann · 锥形植体器械图解',base+'en/documents/brochure/technical-information/702167-en_low.pdf'],
  drive:['Straumann · 种植驱动器械目录','https://www.straumann.com/en/discover/straumann-modular-cassette/blc-freehand-surgery.html'],
  torque:['Straumann · 棘轮与扭矩装置图解',base+'en-us/documents/letter/NAMLIT-074-Ratchet-and-Torque-V2-PMR.pdf'],
  restore:['Straumann · 种植修复组件图解',base+'en-us/documents/brochure/product-information/USLIT232-Technical-Info-on-Bone-Level-Prosthetic-Procedures.pdf'],
  scan:['Straumann · 数字化印模图解',base+'en-us/documents/brochure/USLIT-1205-BLX-Step-by-Step.pdf#page=46']
};
let area='设备导向';
function add(id,name,en,type,feature,alias,parts,use,p1,p2,clue,pair,difference,ref,cn,eng){
  const [key,page]=(ref||'').split('/');
  const source=key?[sources[key][0]+(page?' p.'+page:''),sources[key][1]+(page?'#page='+page:'')]:null;
  if(area==='窦内提升'||area==='窦外提升'){
    alias+=' 上颌窦提升工具包 上颌窦底提升术 上颌窦'+area+(area==='窦内提升'?' 内提 经嵴顶':' 外提 侧窗');
  }
  items.push({id,name,en,area,type,feature,alias,parts:parts.split(' '),use,points:[p1,p2],clue,pair,difference,source,cn,eng,no:String(items.length+1).padStart(2,'0')});
}
const power='种植机有显示面板、泵和连接口。工具盒有成排插孔，取出器械后仍能看到分区。';
add('implant-kit','种植工具盒','Implant surgical cassette','收纳','分区插孔','种植手术盒 器械盒 种植工具箱 手术器械盘 种植套装','钻针区 插孔 扳手区',
 '分类收纳种植钻、测量杆和驱动工具。不同系统的孔位和颜色各有规定。',
 '长方形盒体内有分区的托架，孔内可见不同外形的钻针。','看较宽的槽位，里面横放着带环形头的扳手。','找成排的小孔和横放的长工具。','implant-motor',power,'box',293,'333–334');
add('implant-motor','口腔种植机','Implant motor unit','动力','面板与泵','种植马达 外科电动手机装置 种植动力系统 外科马达 种植机主机','控制面板 泵头 连接口',
 '为种植手机提供动力控制。图示主机带冲洗泵，省略外接管线和脚踏开关。',
 '前面板上有显示屏、按键和供外接设备使用的插口。','侧面的圆形泵头是辨认这款主机的另一个线索。','寻找显示屏和机身侧面的泵头。','implant-kit',power,null,52,'85–86');
add('implant-handpiece','种植弯手机','Surgical contra-angle handpiece','动力','折角机头','种植减速手机 种植机头 减速弯机头 种植手机 外科弯手机','夹钻口 冲洗管 马达接口',
 '连接种植马达，夹持并驱动配套的旋转器械。图中展示外部冲洗型。',
 '细颈在头部附近弯折，夹钻口朝向柄部的侧方。','沿机颈能看到一根细管，管口靠近夹钻口。','看工作端与粗柄形成的夹角。','drill-extender','弯手机有粗握柄和折角机头。延长杆短而直，接头与细柄在同一条轴线上。',null,52,'85–86');
add('surgical-guide','种植手术导板','Implant surgical guide','导向','弧形与导孔','种植导板 牙支持式导板 导向模板 数字化导板 手术模板 钻孔模板','导向套筒 导板体 牙位凹面',
 '将计划的位置信息转移到口内，供配套器械导向。图示为局部牙支持式导板。',
 '主体呈短弧形，底面有顺应邻牙外形的凹面。','金属套筒嵌在缺牙区的导板内，中央通孔贯穿上下。','看看金属环周围是否还有一段弧形的基体。','drill-stop','导板上的套筒与弧形基体连在一起。限深环是独立的短套，中央通孔套在配套钻上。','basic/22');
add('drill-stop','种植钻限深环','Drill stop','限深','短套筒','钻用限深环 限深器 止停环 限位环 限深套 止动环','通孔 止挡缘 套筒壁',
 '与匹配的钻配合，机械限制钻入深度。适用范围取决于系统。',
 '短筒两端贯通，沿中轴看可见圆形内孔。','图示一端外扩成止挡缘，筒壁没有切削刃或长柄。','旋转模型，看中心有没有贯通的孔。','surgical-guide','先找金属环外的轮廓。独立短套是限深环示例，嵌在牙弓形基体内的是导板的套筒。','basic/54');
area='备洞器械';
const mark='球钻有带刃的球形头，针形定位钻的工作端收成锐尖。先对照侧面轮廓。';
const flute='本例先导钻工作段细、两侧近乎平行。锥形扩孔钻在靠近钻柄处变宽，尖端明显较窄。';
add('round-drill','种植球钻','Round bur for implant surgery','标记','球形刃头','圆钻 球形定位钻 种植球形钻 圆球钻 定位球钻','球形头 细颈 卡槽柄',
 '用于种植窝位置标记或局部骨面修整。这里展示带弯手机柄的一型。',
 '从侧面看，圆球状工作头与细颈之间有明显的收窄。','工作头表面有多道弧形切削刃，朝球顶会聚。','找短而圆、表面有刃沟的工作头。','needle-drill',mark,'basic/27');
add('needle-drill','针形定位钻','Needle drill','标记','尖细工作端','先锋钻 定点钻 针钻 种植定位钻 起始钻','尖端 刃面 卡槽柄',
 '用于种植位点的初始标记。不同系统的定位钻头形会有差别。',
 '从细颈向前看，短刃面逐渐收成针尖。','工作端比长螺旋槽的先导钻短，轮廓也更尖。','先看顶端的尖钝，再看切削区的长度。','round-drill',mark,'basic/27');
add('pilot-drill','先导钻','Pilot drill','初始备洞','细长螺旋槽','引导钻 初钻 先锋麻花钻 初始钻 先锋钻 麻花钻','切削刃 深度标记 卡槽柄',
 '用于种植窝的初始钻孔。深度标记的含义要按相应系统辨认。',
 '图示工作段细长，螺旋槽从钻尖延伸到接近颈部。','从侧面看，带标记的刃部外缘近乎平行。','看长螺旋槽两侧的轮廓是否近乎平行。','tapered-drill',flute,'basic/28');
add('tapered-drill','锥形扩孔钻','Tapered implant drill','扩孔','前窄后宽','成型钻 扩大钻 锥形钻 终末钻 种植扩孔钻 备孔钻','锥形刃部 排屑槽 卡槽柄',
 '用于扩大种植窝，形成与相应系统匹配的锥形轮廓。',
 '从工作尖向钻柄看，长切削段逐渐增粗。','深槽沿工作段延伸，宽度变化比图示先导钻明显。','观察由窄端到宽端的过渡。','pilot-drill',flute,'blt');
add('profile-drill','轮廓钻','Profile drill','窝口成形','短宽切削肩','皮质骨钻 颈部成形钻 颈部扩孔钻 皮质骨成形钻 成型钻','切削肩 导向段 卡槽柄',
 '用于修整种植窝冠方的轮廓，以匹配特定植体设计。',
 '前方较细的导向段和后方短而宽的切削部形成台阶。','宽部有数道刃沟，工作区集中在肩部。','找细前段后面突然变宽的一圈刃。','tapered-drill','轮廓钻的宽刃集中在短肩部，前方还有细导向段。锥形扩孔钻的切削刃沿长轴逐渐增宽。','basic/31');
add('bone-tap','骨攻丝锥','Bone tap','攻丝','外螺纹与纵槽','攻丝钻 攻丝器 螺纹成形器 丝攻 丝锥 骨攻丝钻','攻丝螺纹 纵向槽 连接柄',
 '在种植窝内制备与相应植体匹配的螺纹。是否使用取决于具体系统和情况。',
 '工作段有连续排列的螺纹牙，沿轴向又有较深的排屑槽。','与种植体相比，它的螺纹段后面还连着细长的驱动柄。','找被纵向槽分隔的外螺纹。','implant-body','先看螺纹上方。骨攻丝锥延伸成器械柄，种植体以短颈和修复连接口结束。','basic/32');
area='测量维护';
const gauge='本例方向指示杆以细长直杆显示轴向，腰部有穿孔。双头深度尺两端均有环形标记，中间有较粗的握持区。两者在部分系统中兼有测深功能。';
add('align-pin','方向指示杆','Alignment pin','方向','直杆与穿孔','平行杆 方向杆 平行指示杆 平行针 方向指示针 定向杆','指示段 穿孔 插入段',
 '用于观察种植窝的轴向和相互平行关系。部分型号兼有深度标记。',
 '两端共轴，露出的直杆便于延长观察方向。','这一型中段有横向小孔，插入端圆钝，没有切削刃。','找中部带小孔、两端共轴的直杆。','depth-gauge',gauge,'basic/28');
add('depth-gauge','种植窝深度尺','Implant depth gauge','测深','双端环纹','测深尺 测深杆 种植深度规 深度探针 深度测量杆','测量端 深度标记 握持区',
 '用于核对种植窝深度。图中环纹只用于提示标记位置。',
 '中间握持区较粗，两端伸出的测量杆直径不同。','测量段有多道横向标记，末端圆钝，表面没有螺旋刃槽。','看两端是否都带有环形标记。','align-pin',gauge,'basic/28');
add('distance-indicator','种植间距指示器','Implant distance indicator','间距','扇形量臂','间距规 间距尺 距离指示器 种植距离规 定位尺','端部圆盘 量臂 连接轴',
 '借不同大小的圆盘示意种植体肩部占据的空间，辅助判断间距。',
 '多条扁平的量臂围绕同一个连接轴呈扇形展开。','各臂末端为不同大小的圆盘，圆盘中心留有定位孔。','寻找扇状展开的细臂和带孔圆盘。','align-pin','间距指示器可见多条扇状量臂。方向指示杆是单根直杆，主要观察长轴。','basic/20');
const perio='图示探针有细直、带分段标记的测量端。刮治器末端弯成短刃，刃面较宽。材质与适用范围应核对产品标识。';
add('implant-probe','种植体周探针','Peri-implant probe','检查','分段标记','塑料牙周探针 种植牙周探针 种植探针 树脂探针','测量端 弯颈 握柄',
 '用于种植体周围组织的探诊和记录。图示为带聚合物工作端的一型。',
 '手柄向一端收细，细颈转折后接一段直的测量端。','工作端可见间隔分布的深色标记，尖端呈钝圆形。','看末端有没有分段标记。','implant-scaler',perio,null,262,'299–300');
add('implant-scaler','种植体刮治器','Implant scaler','维护','双端弯刃','种植体洁治器 种植体专用刮治器 种植刮治器 种植体维护','工作刃 连接颈 防滑柄',
 '供种植体表面沉积物的清除使用。图示为非金属工作尖的一型。',
 '两端均有向侧方弯出的工作部，刃部短而扁。','仔细看末端，弯曲的刃面与带刻度的探针不同。','找两端略扁而弯曲的工作尖。','implant-probe',perio,null,183,219);
area='连接驱动';
const drive='两件上端都有弯手机柄。本例延长杆的另一端是空心夹口，种植体携带器的另一端有伸出的驱动接头。';
const wrench='两者都有环形棘轮头。图示扭矩扳手在主杆旁多了一根能偏转的测力杆和一段刻度弧，普通棘轮扳手没有这两部分。';
add('drill-extender','种植钻延长杆','Drill extender','延长','空心夹口','钻延长器 加长杆 种植钻延长器 钻头延长杆','夹口 套筒 卡槽柄',
 '连接匹配的钻与弯手机，增加器械的有效延伸长度。',
 '一端为短粗的空心套筒，沿轴线看可见容纳钻柄的开口。','另一端为细长的机用柄，末端有卡槽。','旋到粗端正面，看中央是否有深孔。','implant-driver',drive,'box');
add('implant-driver','机用种植体携带器','Implant driver for handpiece','机用','驱动接头','种植体植入器 植入头 机用植入扳手 持取器 机用携带器 种植体携带杆','驱动头 定位环 卡槽柄',
 '连接弯手机与相应的种植体，供持取和传递旋转力使用。',
 '机用柄细长，尾端带卡槽。另一端伸出较短的多面驱动头。','观察工作端附近的台阶和环形结构，杆身没有切削刃。','找从末端伸出的短接头和另一端的机用柄。','drill-extender',drive,'drive');
add('ratchet-adapter','棘轮扳手适配器','Ratchet adapter','转接','宽驱动座','棘轮扳手适配头 棘轮转接头 手用连接器 转接杆 扳手接头','转接口 驱动座 侧槽',
 '将棘轮扳手与匹配的器械连接。驱动座和接口形态因系统而异。',
 '一端为短而宽的圆形驱动座，外周留有纵向凹槽。','另一端是较粗的转接套，正面可看到内孔。','看宽驱动座下接的是粗套筒还是细刀杆。','hex-driver','适配器下方是转接套，图示手用螺丝刀下方伸出细长刀杆，末端为外六角。','box',293,'333–334');
add('hex-driver','手用六角螺丝刀','Manual hex driver','手用','六角工作端','手动螺丝刀 六角起子 六角旋具 螺钉旋具 六角螺丝批 六角螺丝刀','六角端 刀杆 防滑旋柄',
 '旋动带匹配内六角孔的螺丝。不同系统的工具接口并不通用。',
 '头端为便于手捻的粗旋柄，侧面有密集的防滑纹。','旋到工作端正面，可看到细杆末端有六个平面。','找粗旋柄和细长杆末端的六角截面。','ratchet-adapter','手用六角螺丝刀有突出的外六角工作端。图示棘轮扳手适配器的工作端为有孔套筒。',null,293,'333–334');
add('ratchet','棘轮扳手','Ratchet','手用','环形棘轮头','手动扳手 棘轮扳子 种植棘轮扳手 手扳手','棘轮头 传动杆 换向端',
 '通过匹配的接头传递旋转力，可往复摆动手柄。',
 '环形工作头内有开口和棘爪，长杆从环侧伸出。','图示为基础扳手，末端有换向部件，杆旁没有测力刻度。','顺着环头往后看，主杆旁有没有测力杆。','torque-wrench',wrench,'torque',293,'333–334');
add('torque-wrench','种植扭矩扳手','Torque wrench','测力','测力杆与刻度弧','扭力扳手 测力扳手 力矩扳手 扭矩控制器 扭矩棘轮扳手','刻度弧 测力杆 棘轮头',
 '用于控制或读出施加的扭矩。图示是带弹性测力杆的款式，刻度不可读数。',
 '主杆旁并行伸出一根细的测力杆，末端有便于辨认的膨大部。','靠近柄尾的弧形刻度板横跨测力杆的移动方向。','寻找细长的副杆和横向刻度弧。','ratchet',wrench,'torque');
area='种植组件';
const cover='从侧面看头部高度。覆盖螺丝呈扁平的低圆盖，愈合基台有明显隆起的穿龈段。两者下方都可见短螺纹。';
const ang='从正面和侧面分别观察上部柱体与底部连接段的轴线。直基台两段共轴，角度基台有明显偏转。';
add('implant-body','种植体','Endosseous implant fixture','植入部件','外螺纹与内连接','植体 人工牙根 骨内种植体 种植体体部 implant fixture','连接口 体部螺纹 根端',
 '作为骨内支持部分，通过连接结构与上部修复组件相接。图示为内连接螺纹型。',
 '颈部有开放的连接口，体部有连续螺纹，向根端逐渐变细。','从侧面看，根端圆钝，外螺纹占据主体的大部分。','找颈部的内孔和长段的外螺纹。','implant-analog','种植体外侧可见连续的骨内段螺纹。图示替代体靠平面、沟槽和固位环嵌在工作模型内。',null,294,'334–335');
add('cover-screw','覆盖螺丝','Cover screw','封闭','低圆盖','覆盖螺钉 封闭螺丝 愈合螺丝 埋入式封闭螺钉 closure screw','驱动孔 低矮盖部 螺纹段',
 '用于封闭种植体的连接口。图示为埋入式愈合用低矮型。',
 '上部像一枚低矮的圆盖，顶面有内凹的驱动孔。','侧视时盖部很薄，下方为短螺纹，没有明显高出的穿龈段。','看圆盖的高度及其下方短螺纹。','healing-abutment',cover,'basic/46');
add('healing-abutment','愈合基台','Healing abutment','愈合','圆钝穿龈段','牙龈成形器 愈合帽 愈合基桩 愈合基台螺丝','穿龈段 驱动孔 螺纹段',
 '愈合期间维持穿龈通道，帮助形成周围软组织轮廓。',
 '上部是较高的圆柱或外展的圆台，外缘圆钝光滑。','观察颈部，上宽下窄的穿龈段下接较细的螺纹段。','从侧面找高出底部的圆钝台体。','cover-screw',cover,'basic/48');
add('straight-abutment','直基台','Straight abutment','修复','上下共轴','成品直基台 直型基台 直基桩 修复基台 直基台体','固位柱 肩部 连接段',
 '连接种植体与上部修复体。图中是带中央螺丝通道的直基台。',
 '上部为略带锥度的长柱，基部外扩形成肩部。','多转动几个角度，固位柱与下方连接段保持同轴。','观察固位柱和下方接口是否在同一轴线上。','angled-abutment',ang,'restore');
add('angled-abutment','角度基台','Angled abutment','修复','轴线偏转','倾斜基台 角形基台 弯基台 角度基桩 斜基台','倾斜固位柱 肩部 连接段',
 '用于需要调整上部修复方向的连接。这里只示意角度基台的外形。',
 '在能看到侧向偏转的视角下，固位柱向一侧倾斜。','下部连接段保持原轴向，肩部两侧的过渡不对称。','换个观察方向，看上部柱体是否偏向一侧。','straight-abutment',ang,'restore');
add('abutment-screw','基台螺丝','Abutment screw','连接','光杆与短螺纹','基台螺钉 中央螺丝 中心螺丝 固位螺丝 固位螺钉','螺丝头 光杆 螺纹段',
 '用于连接和固定匹配的基台与种植体。图示为下段带螺纹的型式。',
 '头部有内凹的驱动孔，头下接一段较长的光滑细杆。','螺纹集中在远离头部的一端，整体明显比覆盖螺丝细长。','找头部与末端螺纹之间的长光杆。','cover-screw','基台螺丝头下有一段较长的光杆。覆盖螺丝盖面宽，下面很快过渡到短螺纹。','restore');
area='印模转移';
const transfers='本例开窗式转移杆有深的固位凹槽和高出顶部的长导引螺丝。闭窗式转移杆外形较光滑，顶部配有短的定位帽。';
add('open-transfer','开窗式转移杆','Open-tray impression coping','常规印模','长导引螺丝','开窗印模杆 开窗转移体 拾取式转移杆 拾取式印模柱 开放式转移杆 开放式印模帽','导引螺丝 固位槽 连接段',
 '开窗印模中记录种植体或基台的位置和方向。转移杆可随印模一同取出。',
 '杆身有明显的固位凹槽，便于与印模材料嵌合。','较长的导引螺丝从顶端突出，与开窗托盘配合。','寻找突出很高的螺丝和多层凹槽。','closed-transfer',transfers,'restore');
add('closed-transfer','闭窗式转移杆','Closed-tray impression coping','常规印模','短定位帽','闭窗印模杆 闭窗转移体 闭合式转移杆 复位式转移杆 闭口印模柱 转移帽','定位帽 转移杆体 连接段',
 '闭窗印模中转移位置信息。图中为带定位帽的款式，具体复位方式依系统而定。',
 '上端套有短帽，帽缘突出，侧面可见平面。','杆身由下向上略收窄，顶端没有穿出托盘的长导引螺丝。','看上端是短帽还是明显突出的长螺丝。','open-transfer',transfers,'restore');
add('implant-analog','种植体替代体','Implant analog','工作模型','固位环与平面','种植体代型 替代体 模拟体 种植体替代物 种植体复制体 种植体模拟体 analogue','模拟接口 防转平面 固位环',
 '在工作模型上复现种植体的连接位置和方向。图示为传统模型用替代体。',
 '上端有模拟种植体的连接口，长柱侧面削平。','下半段有几道分离的固位环和凹槽，缺少连续的长螺纹。','观察柱体外侧是分开的环，还是连续螺纹。','implant-body','替代体外侧是分开的固位环和防转平面，种植体的骨内段有连续螺纹。','restore');
add('scanbody','种植扫描杆','Implant scanbody','数字印模','不对称扫描面','口扫杆 扫描体 扫描棒 数字化转移杆 扫描基台 scan body','扫描平面 螺丝通道 连接底座',
 '数字化印模时为软件提供种植体或基台的位置和方向信息。图示为聚合物扫描部配金属底座的一型。',
 '较高的柱形扫描部有一侧被削平，旋转时可见不对称轮廓。','顶部有螺丝通道，下方是较短的连接底座。颜色仅为示意。','旋转找出柱体上的平面和顶端通道。','open-transfer','扫描杆依靠可识别的几何表面传递方向。开窗式转移杆靠固位槽嵌入印模，顶部有长导引螺丝。','scan');
// Named teaching examples. CAS and LAS describe approaches from one system.
// Hand instruments from a second catalog are grouped here by learning goal.
area='骨与软组织';
add('pineapple-bur','骨修整菠萝钻','Pineapple-shaped bone trimming bur','骨修整','交叉切纹','菠萝形钻 菠萝车针 菠萝头 骨修整钻 修骨钻 骨整形钻 骨修整车针 菠萝铣刀 bone trimmer','交叉切纹 卵圆钻头 卡槽柄',
 '用于修整牙槽骨外形。图示为卵圆头、交叉切纹的一型。',
 '钻头中部膨大，向圆钝的顶端和细颈两侧逐渐收窄。','两组方向不同的切槽交叉，形成一排排菱形小齿。','先看头部是否拉长，再找交叉的齿纹。','round-drill','菠萝钻有较长的卵圆头和交叉切纹。种植球钻的头部更接近球形，本例刃沟沿球面排列。','pine');
add('tissue-punch','牙龈环切钻','Rotary tissue punch','软组织','中空环刃','环切器 牙龈环切刀 牙龈打孔器 黏膜环切钻 粘膜环切钻 软组织环切钻 牙龈冲切器 mucosa punch','环形刃 中空腔 卡槽柄',
 '用于环形切取牙龈软组织。图示为机用环切钻。',
 '端面中央空，筒壁很薄，口缘形成连续的圆环。','从侧面看，短筒经收窄的肩部接入机用柄。','把开口转向自己，观察刃缘是否平整连续。','core-drill','牙龈环切钻是一圈薄而连续的环刃。取芯开窗钻有分段的切削刃和较粗的筒壁，本例另有侧窗。','punch/22');
add('cortical-perforator','骨滋养孔钻','Cortical perforation drill','骨皮质穿孔','短钻尖与挡肩','骨皮质穿孔钻 皮质骨穿孔钻 骨皮质打孔钻 滋养孔钻 营养孔钻 去皮质钻 骨皮质穿通钻 decortication bur','短钻尖 限深肩 卡槽柄',
 '用于在骨皮质制备滋养孔。图示为带固定限深肩的一型。',
 '细短的螺旋工作端从粗肩中央伸出，直径变化很明显。','沿柄轴看，限深肩与钻身连成一体。','找粗肩前端露出的短小钻尖。','pilot-drill','骨滋养孔钻的细钻尖紧邻粗大的限深肩。先导钻的螺旋工作段更长，常能看到多道深度标记。','cortical');
add('titanium-mesh','种植钛网','Titanium mesh for ridge augmentation','骨增量材料','多孔薄片','钛网 钛膜 钛屏障膜 钛网片 骨增量钛网 GBR 植骨网 数字化钛网','贯通网孔 网缘 弧形网面',
 '骨增量时用于支撑和维持植骨空间。图中为带弧度的有孔钛网示意。',
 '薄片上分布着成排贯通的网孔，孔与孔之间由细窄的金属相连。','转到侧面，可看到网面的弧度和很薄的边缘。','找一整片连续的小孔和弯曲的薄边。','surgical-guide','钛网的孔密布于薄片上。种植手术导板有与牙列相应的较厚基体，本例有单独的导向套筒。','mesh');
area='窦内提升';
add('crestal-guide','内提升定位钻','Crestal guide drill','嵴顶入路','尖端与锥形侧刃','CAS定位钻 内提引导钻 窦底定位钻 guide drill','尖端 锥形侧刃 挡肩',
 '经牙槽嵴顶入路器械中的定位钻。图示为具有侧切刃的型式。',
 '尖端较细，沿轴向逐渐变粗，形成狭长的锥形工作段。','近柄端有清楚的环形肩部，侧刃沿锥面延伸。','看细尖后面是否有一段带纵刃的长锥。','crestal-drill','定位钻从尖端逐渐变粗。内提升钻工作段接近柱形，顶端有圆钝刃缘和中央浅凹。','hiossen/91');
add('crestal-drill','上颌窦内提升钻','Crestal approach sinus drill','嵴顶入路','圆钝刃缘与浅凹','CAS钻 CAS drill 内提钻 内提升钻 上颌窦底提升钻 窦底钻','内凹端面 切削槽 挡肩',
 '用于嵴顶入路的窦底骨预备。图示参考 CAS 钻头的一型。',
 '工作部近圆柱形，几条切削槽一直延伸到端面。','转向顶端能看见外围的圆钝刃缘，中央略低。','找端面的浅凹，再看外周的切削槽。','membrane-lifter','内提升钻有切削槽和内凹端面。机用窦膜提升头表面平滑，前端为圆钝的无刃头。','hiossen/91');
add('sinus-gauge','窦底深度探针','Sinus depth gauge','探测','弯颈与刻度','窦底探针 内提升测深尺 上颌窦深度尺 窦底测量杆 内提探针 窦底深度规','刻度探端 折弯颈 扁柄',
 '用于经嵴顶入路的深度探测。刻度仅供识别外形。',
 '细直的探测段带多道标记，顶端圆钝。','探测段通过折弯颈与扁长手柄相连，弯折处有小挡肩。','寻找带环形标记的斜向细探端。','depth-gauge','窦底深度探针是折角单端，手柄较长。种植窝深度尺的两端沿同一轴线延伸，中间是短握持段。','hiossen/93');
add('hydraulic-lifter','液压窦膜提升器','Hydraulic membrane lifter','液压组件','密封头与管接头','水压提升器 水压内提 液压提升头 水压窦底提升器 水压接头','密封头 通液孔 接管尾端',
 '在液压提升组件中连接管路与骨孔，提供液体通路。图中单独展示接头主体。',
 '一端是带凸缘的锥形密封头，顶端可见通液小孔。','另一端逐级变细，有与管路连接的环形凸棱。','找两端不同的接口和前端小孔。','membrane-lifter','液压提升器有通液孔和接管端。机用提升头为实心圆钝头，尾端有手机卡槽。','hiossen/91');
add('lift-tube','液压提升连接管','Hydraulic lifter tubing','液压组件','柔性中空管','水压管 连接软管 窦提升水管 液压导管','管口 管壁 弯曲管身',
 '连接液压窦膜提升器与供液端。此处只展示连接软管。',
 '管身细长、柔软，弯曲各处粗细大致相同。','放大端部，可见管壁围成的圆形空腔。','看两端是否都是单一管口，管身有没有分叉。','lift-connector','连接管是两端开口的长软管，Y 形接头有一个单口端和两个并列出口。','hiossen/92');
add('lift-connector','液压分流接头','Hydraulic Y-connector','液压组件','一端分成双口','Y形接头 Y型接头 三通 水压分流器 双通道接头','双管口 分流体 单管口',
 '用于连接分支液压管路。图示为一端双口的分流配件。',
 '从一端看，两个小管口平行并排，另一端为单管口。','中部较宽，管接头有防滑凸棱。','把两端的管口分别数一数。','hydraulic-lifter','分流接头共三个管口。液压窦膜提升器只有一个接管尾端，另一端有锥形密封头。','hiossen/93');
add('bone-funnel','植骨漏斗','Bone graft carrier with funnel','植骨','敞口储料槽','植骨器 骨粉漏斗 骨粉输送器 骨粉导入器 输骨器 骨粉载体 bone carrier','漏斗出口 储料槽 连接柄',
 '用于承载和导入颗粒状植骨材料。图示为带手柄的漏斗型输送器。',
 '工作端一侧敞开，有较宽的储料槽，向前逐渐收为细管。','漏斗宽端与长握柄连接，旋转后可看到槽底和细出口。','看有没有由宽槽收成细管的出口。','graft-applicator','植骨漏斗有细管状出口。植骨匙的槽延伸至宽阔的匙缘，对端另有压头。','hiossen/92');
add('bone-condenser','双头骨粉充填器','Double-ended bone condenser','植骨','双端细推杆','骨粉充填器 骨粉压实器 植骨充填器 骨粉推送器 骨粉推入器 送骨棒 骨挤压器','细推杆 折弯颈 另一端推杆',
 '用于推送和填入植骨材料。图示双端的粗细有所区别。',
 '握柄两端经折弯后各伸出一支细直推杆。','两端都没有匙槽，端面小而平钝。','找一对细长、方向相反的推杆。','bone-spreader','双头骨粉充填器为手持双端器械。骨粉分布器只有一个工作端，端部侧向伸出短翼。','hiossen/92');
add('bone-spreader','骨粉分布器','Rotary bone spreader','植骨','末端短横翼','骨粉散布器 骨粉铺展器 植骨材料分布器 骨粉布散器 骨粉扩散器','末端横翼 细杆 卡槽柄',
 '用于分布植骨材料。图示为内提升工具中的机用型。',
 '杆身细直，末端向一侧伸出短翼，侧看近似小直角。','挡肩另一侧是卡槽式机用柄。旋转模型可看清偏向一侧的翼片。','转动末端，寻找偏向一侧的小横翼。','side-cutter','骨粉分布器的短翼只向一侧伸出。侧壁修整钻的薄盘环绕杆轴一周。','hiossen/93');
add('membrane-lifter','机用窦膜提升头','Rotary membrane lifter','嵴顶入路','光滑圆钝头','窦膜提升头 机用内提升头 无刃窦膜提升器 窦黏膜提升头','圆钝头 光滑杆身 卡槽柄',
 '在配套的嵴顶入路系统中用于辅助提升窦膜。图示为无切削刃的机用头。',
 '末端稍膨大，端面圆钝，表面光滑连续。','工作段无切削槽，后方有挡肩与机用卡槽柄。','观察钝头表面有没有切削刃或通液孔。','crestal-drill','机用窦膜提升头的工作端平滑无刃。内提升钻有纵向刃沟，端面外周形成切削缘。','hiossen/92');
add('sinus-osteotome','弯柄窦底提升骨凿','Bayonet sinus osteotome','手用骨凿','偏置凹头','内提升骨凿 内提骨凿 骨挤压器 骨凿 骨冲 骨挤压凿 上颌窦提升器 骨冲子 Summers 骨凿','凹形端面 偏置弯颈 粗握柄',
 '经嵴顶入路的手用窦底提升器械之一。图示为弯颈、凹头型。',
 '带标记的工作端粗而短，端面中央浅凹。','颈部呈两次反向弯折，工作段相对粗握柄平行偏移。','看粗柄和前端是否平行错开。','sinus-gauge','弯柄骨凿的工作端较粗，与握柄平行错位。窦底深度探针末段细长，与扁柄成角。','mazor/9');
add('bone-mallet','种植骨锤','Surgical bone mallet','手用配件','横向双面锤头','骨锤 骨凿锤 手术锤 骨槌 敲击锤','端面 横向锤头 握柄',
 '与手用骨凿等配套的敲击器械。图示为双端面型。',
 '短粗圆柱形锤头横跨长柄，两端各有一个平坦端面。','细颈逐渐过渡到较宽的圆角握柄，整体呈 T 形。','寻找横放的粗圆柱与两个宽端面。','sinus-osteotome','骨锤的横向锤头有两个宽端面。弯柄骨凿只有一根带刻度的偏置工作杆。','mazor/8');
area='窦外提升';
add('dome-drill','穹顶开窗钻','Dome drill','侧壁开窗','实心穹顶','圆顶钻 外提升球顶钻 球顶开窗钻 LAS dome 外提钻','穹顶端面 放射状刃 挡肩',
 '用于侧壁开窗。图示为顶部有切削刃的穹顶型。',
 '短粗的钻头呈圆顶状，刃沟从外周向顶点集中。','沿轴向观察，中央有实心顶面，后方有明显挡肩。','转向端面，找汇向中心的放射状刃沟。','core-drill','穹顶钻的刃沟从周边延续到中心。取芯开窗钻的刃围成环，中央留有容纳骨片的空腔。','hiossen/95');
add('core-drill','取芯开窗钻','Sinus core drill','侧壁开窗','环刃与侧窗','环形开窗钻 取骨芯钻 外提取芯钻 环钻 环形钻 LAS core 骨窗环钻','环状切削刃 侧窗 挡肩',
 '用于侧壁开窗时形成骨盖。图示为筒壁带侧窗的型式。',
 '工作端呈短筒状，分段的切削刃围成环，环内有较深的空腔。','侧面有长圆形开口，可从侧窗看到内腔。','找端部的环形刃和筒壁侧窗。','dome-drill','取芯钻中央有空腔，刃集中在筒口。穹顶钻的整个圆顶都有刃沟。','hiossen/95');
add('side-cutter','侧壁修整钻','Side wall drill','骨窗修整','细轴末端薄盘','侧壁钻 侧切钻 侧向切削钻 扩窗钻 侧壁开窗修整钻 LAS side wall','盘缘刃 细颈 挡肩',
 '用于扩大或修整侧壁骨窗的边缘。图示为末端盘状侧切型。',
 '工作杆细，末端突然变宽为一枚很薄的小圆盘。','侧向刃位于盘缘，沿轴向看工作头环绕细杆一周。','从侧面找细杆前端的一片薄盘。','bone-spreader','侧壁修整钻的圆盘绕杆轴一周。骨粉分布器的短翼只伸向一侧。','hiossen/95');
add('bone-separator','骨片分离器','Bone lid separator','骨盖分离','短折角尖','骨盖分离器 骨窗分离器 取骨片器 取芯分离器 LAS bone separator','折角尖 短颈 扁柄',
 '用于分离取芯开窗钻内的骨盖。图示为单端手用型。',
 '扁柄前方是一小段细颈，末端急转成短尖。','工作端集中在一头，尖端窄，另一头是平钝的柄尾。','看扁柄前方有没有短而尖的折角。','sinus-gauge','骨片分离器是短折角尖。窦底深度探针的末段较长，带多道刻度。','hiossen/95');
const reflect='用于在侧壁入路中分离、抬起上颌窦黏膜。';
add('sinus-elevator','窦膜剥离器（弯角型）','Angled sinus membrane elevator','窦膜分离','圆端弯角','上颌窦黏膜剥离器 上颌窦粘膜剥离子 窦膜刮匙 外提剥离子 窦膜分离器 Mazor 1','圆钝薄片 弯角颈 对端薄片',
 reflect+'本例以弯角形薄片为辨认特征。',
 '两端都是边缘圆滑的扁薄工作片，呈不同程度的弯角。','从侧面追踪弯折，末端向外伸展，端部没有明显回钩。','找向外伸展的弯角和圆钝片端。','recurved-elevator','弯角型的薄片向外伸展。回弯型的末段继续弯向柄侧，从侧面能看到回钩。','mazor/6');
add('oblique-elevator','窦膜剥离器（斜面型）','Oblique sinus membrane elevator','窦膜分离','斜置宽片','上颌窦剥离子 斜向剥离器 窦黏膜剥离器 斜面刮匙 Mazor 2','斜置工作面 扭转颈 对端斜面',
 reflect+'此处按扁片的朝向命名。',
 '扁薄工作片在弯颈处向侧方扭转，斜向展开。','从同一方向观察两端，可以看到宽面朝向不同，柄尾也有工作片。','转动长柄，看薄片是否沿弯颈斜向扭出。','sinus-elevator','斜面型的宽片绕细颈扭转，在正面容易看见较宽的工作面。弯角型在相同方向主要露出薄边。','mazor/6');
add('recurved-elevator','窦膜剥离器（回弯型）','Recurved sinus membrane elevator','窦膜分离','向柄侧回弯','回钩剥离器 回弯窦膜刮匙 窦底黏膜剥离子 上颌窦膜剥离器 反角型 Mazor 3','回弯片端 圆弧颈 对端长弯片',
 reflect+'本例以末段向柄侧回弯的轮廓命名。',
 '工作片先向侧方弯折，末段又向柄侧回转，呈弧钩状。','旋转后可见回弯处仍为圆钝薄片，两端的弯片长短有别。','沿细颈看到最末端，观察它有没有折回。','sinus-elevator','回弯型的末端朝向握柄，形成弧钩。弯角型末端继续向外伸展。','mazor/6');
add('graft-applicator','植骨匙与压实器','Bone graft applicator and compactor','植骨','匙槽与压头','骨粉匙 植骨勺 骨粉压实器 植骨材料输送匙 上颌窦植骨匙 Mazor 8','匙槽 圆形压头 细推杆',
 '用于承载、转移及压实植骨材料。图示为两种工作端共用一柄的组合器械。',
 '一端像细长的小铲，边缘稍卷起，形成纵向开放的浅槽。','另一端为折角结构，可见短粗的压头和细推杆。','看一端是否是敞槽，另一端是否有压头。','bone-funnel','植骨匙的浅槽一直开放到前缘，对端有折角压头。植骨漏斗的前端收成细管。','mazor/7');
ATLAS.push({id:'implant',name:'口腔种植器械',unit:'件',model:'Implant',detail:'局部',quizPrompt:'这是哪件种植器械或组件？',items,sources,
 suggestions:[
 ['pineapple-bur','round-drill','菠萝钻与球钻'],['tissue-punch','core-drill','环切钻与取芯开窗钻'],
 ['cortical-perforator','pilot-drill','骨滋养孔钻与先导钻'],['titanium-mesh','surgical-guide','钛网与手术导板'],
 ['crestal-guide','crestal-drill','内提升定位钻与内提升钻'],['crestal-drill','membrane-lifter','有刃钻与无刃提升头'],
 ['sinus-gauge','depth-gauge','两种深度测量器'],['hydraulic-lifter','membrane-lifter','液压与机用提升头'],
 ['lift-tube','lift-connector','连接管与分流接头'],['sinus-osteotome','bone-mallet','弯柄骨凿与骨锤'],
 ['bone-condenser','bone-spreader','骨粉充填与分布'],['bone-funnel','graft-applicator','植骨漏斗与植骨匙'],
 ['dome-drill','core-drill','穹顶与取芯开窗钻'],['side-cutter','bone-spreader','盘缘刃与单侧横翼'],
 ['bone-separator','sinus-gauge','骨片分离器与窦底探针'],['sinus-elevator','oblique-elevator','弯角与斜面剥离器'],
 ['sinus-elevator','recurved-elevator','弯角与回弯剥离器'],
 ['cover-screw','healing-abutment','覆盖螺丝与愈合基台'],['implant-body','implant-analog','种植体与替代体'],['straight-abutment','angled-abutment','直基台与角度基台'],
 ['open-transfer','closed-transfer','开窗与闭窗转移杆'],['scanbody','open-transfer','扫描杆与转移杆'],['pilot-drill','tapered-drill','先导钻与锥形扩孔钻'],
 ['round-drill','needle-drill','两种定位钻'],['profile-drill','tapered-drill','轮廓钻与扩孔钻'],['bone-tap','implant-body','攻丝锥与种植体'],
 ['align-pin','depth-gauge','方向指示杆与深度尺'],['implant-probe','implant-scaler','探针与刮治器'],['ratchet','torque-wrench','棘轮与扭矩扳手'],
 ['implant-driver','drill-extender','携带器与延长杆'],['ratchet-adapter','hex-driver','适配器与螺丝刀']
 ]});
})();
