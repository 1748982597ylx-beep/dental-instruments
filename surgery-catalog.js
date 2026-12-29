/* Original identification notes. Page numbers refer to the printed Chinese
   fifth edition and the English sixth-edition PDF, respectively. */
(() => {
'use strict';
const sources={
  dental:['锦州医科大学附属第二医院 · 口腔颌面外科学学习指南','https://jzmu2h.jzmu.edu.cn/__local/6/AB/92/9A217F409546AA9B97F884400C5_35129E9A_1D72C58.pdf#page=51'],
  kit:['HuFriedy · 口腔外科器械目录','https://www.hufriedygroup.com/sites/default/files/2023-02/GC-HFG2023-Surgical-Catalog-HF711-2212-web.pdf'],
  horn:['HuFriedy · 16 号下颌牛角钳','https://www.hufriedygroup.com/en/upper-and-lower-anterior-forceps/presidentialtm-16-cowhorn-forceps-thumb-hook'],
  wash:['Salvin · 冲洗器与吸引器','https://salvin.com/s3fs-public/2026-02/2026%20Salvin%20Comprehensive%20Catalog-WEB.pdf#page=96'],
  angle:['W&H · 45° 外科弯手机','https://www.wh.com/en_global/dental-products/oralsurgery-implantology/handpieces/contra-angles']
};
const items=[],suggestions=[];
let area='牙挺与分离';
function add(id,name,en,cn,eng,alias,parts,use,a,b,clue,ref){
  items.push({id,name,en,area,alias,cn,eng,source:sources[ref],parts:parts.split(' '),
    use,points:[a,b],clue,no:String(items.length+1).padStart(2,'0')});
}
add('straight-elevator','直牙挺','Straight elevator',272,308,'直挺 牙挺 拔牙挺 普通拔牙 阻生智齿','挺刃 挺杆 挺柄',
 '用于松动牙或牙根。','挺杆与粗大握柄在同一轴线上。','工作面有纵向浅槽，前缘呈钝圆弧。','沿着柄轴看直杆末端的凹槽。');
add('luxator','脱位牙挺','Luxating elevator',273,309,'微创牙挺 薄刃挺 脱位挺 普通拔牙','薄刃 连接颈 圆柄',
 '薄刃型牙挺，用于分离牙周膜并辅助松动牙。','刃面扁薄，宽度向前略增。','本例刃口近乎平直，可见一排细齿。','找薄而宽、边缘有齿的刃片。');
add('gingival-separator','牙龈分离器','Gingival separator',null,null,'龈分离器 牙龈分离子 牙龈剥离器 普通拔牙','窄扁端 弯颈 对侧端',
 '用于分离牙颈部的龈组织。图示为双头型。','细柄两端各有一把小扁铲。','一端弯曲明显，另一端较直，刃头窄而圆。','比较两端扁铲和弯颈的方向。','dental');
add('periotome','牙周韧带切割刀','Periotome',274,310,'牙周膜刀 牙周膜切断刀 微创拔牙 普通拔牙','薄刀片 折角 金属柄',
 '用于切断牙周韧带。图示为单端成角型。','薄刀片接在一个明显折角之后。','刀片窄长，金属柄比普通直牙挺的握柄纤细。','看折角之后有没有一段窄长薄刀。');
for(const [code,side,dir] of [['l','左','下'],['r','右','上']]){
  add('cryer-'+code,'Cryer 牙根挺（'+side+'弯）','Cryer root elevator · '+code.toUpperCase(),275,311,'根挺 三角挺 牛角挺 '+side+'侧牙根挺 阻生牙','三角刃 短颈 粗柄',
   '用于松动和挺出牙根。弯向按本图正面辨认。','短颈旁伸出三角形挺刃，尖角偏向一侧。','摆盘柄朝下时，尖朝'+side+'。正面柄在右时，尖朝'+dir+'。','对齐握柄，看三角尖指向哪边。','kit');
}
add('t-elevator','T 字牙挺','T-bar elevator',276,313,'T形挺 横柄挺 丁字挺 Winter 牙根挺','侧向刃 长杆 横柄',
 '用于辨认带横向握柄的牙根挺。','末端有偏向一侧的短刃。','长杆与握柄中点相交，轮廓像大写字母 T。','找与杆垂直的横柄。');
for(const [code,side,dir] of [['l','左','下'],['r','右','上']]){
  add('tip-elevator-'+code,'根尖挺（'+side+'弯）','Root-tip elevator · '+code.toUpperCase(),277,314,'根尖挺 '+side+'根尖挺 断根挺 根尖取出器 阻生智齿','细齿端 双折角 挺柄',
   '用于辨认取出牙根碎片的成对根尖挺。左右按图示弯向区分，与牙位无关。','挺杆先偏出中轴，再折回成细长的带齿工作端。','摆盘柄朝下时，第一弯向'+side+'。正面柄在右时，第一弯向'+dir+'。','先把握柄摆到右侧，再看靠柄的第一个弯。');
}
add('root-pick','根尖挑','Root-tip pick',278,315,'根尖钩 根尖剔 断根挑 根尖镐 牙根尖挑','针尖 细弯杆 握柄',
 '用于挑取细小根尖。','细杆有两处转折，远段较长。','尖端逐渐收细成针尖，看不到宽刃面。','看细杆尽头是否收成单个针尖。');

area='牵开与吸引';
add('mouth-prop','张口垫','Mouth prop',246,'281–282','开口垫 咬合垫 咬合块 橡胶牙垫 咬块','咬合槽 楔形体 侧孔',
 '用于支撑张口。图示为楔形咬合块。','上下咬合面有多道横向防滑棱。','侧面一端厚、一端薄，并带有小孔。','找有横棱和侧孔的楔形块。');
add('mouth-gag','Molt 开口器','Molt mouth gag',247,283,'张口器 撑口器 金属开口器','护垫 棘齿 指环',
 '用于辅助开口并维持开口度。','前方两处支撑面包有软垫。','双环柄之间有带齿的锁定结构。','找两块软垫、两只指环和长齿条。');
add('minnesota','Minnesota 舌颊牵开器','Minnesota retractor',255,'292–293','明尼苏达 舌和颊牵开器 拉钩 颊拉钩 口角拉钩','牵开翼 折弯部 握持段',
 '用于牵开颊、舌等组织，辅助显露术区。','由一整条宽金属板弯成，两端圆钝。','从侧面看，中段有明显的台阶状弯曲。','换到侧面看金属板的起伏。');
add('surgical-suction','一次性外科强吸管头','Disposable surgical evacuation tip',36,'66–67','外科吸引器 外科吸唾管 弯强吸头 大流量吸引器工作尖 负压吸引管','吸口 弯管 接管端',
 '用于术区液体的吸引。图示为缩口弯管型。','前端细长成角，末端有管腔。','管身从吸口向尾部逐渐变粗，尾部套口有凸缘。','看小口径弯头与粗大接管端。');
add('curved-irrigator','弯头冲洗注射器','Curved-tip irrigation syringe',null,null,'冲洗器 弯嘴冲洗器 冲洗针筒 冲洗针管 智齿','弯嘴 刻度筒 推杆',
 '用于辨认口腔外科冲洗用注射器。','细长的塑料弯嘴呈锥形。','尾端有双侧指托，筒内可见活塞。','从渐细的弯嘴向后找刻度和推杆。','wash');

area='骨与牙槽窝';
add('surgical-spoon','外科刮匙','Surgical curette',254,292,'牙槽窝刮匙 拔牙刮匙 骨刮匙 清创刮匙','匙窝 弯颈 对侧匙',
 '用于刮除牙槽窝等部位的肉芽组织及碎屑。','双头器械，两端为边缘完整的椭圆形小匙。','放大后能看到向内凹陷的匙窝。','看弯颈末端有没有完整的匙窝。');
add('rongeur','咬骨钳','Bone rongeur',279,316,'骨钳 骨咬钳 拔牙咬骨钳 阻生智齿','钳口 关节 弹簧片',
 '用于咬除细小骨块和修整骨缘。','两枚短厚的凹形钳口相对。','长柄向外弯，柄间有回弹簧片。','找短凹钳口和柄间弹簧片。');
add('bone-file','骨锉','Bone file',280,317,'牙槽骨锉 骨修整锉 双头骨锉','锉齿 弯颈 对侧锉面',
 '用于修整粗糙骨面。','双端的锉面宽窄不同，柄两端都有弯颈。','放大宽面能看到成排横向锉齿。','看扁平锉面上重复排列的横齿。');
add('surgical-chisel','外科骨凿','Surgical chisel',281,318,'骨凿 外科凿 直骨凿 平刃骨凿','横刃 斜面 柄尾',
 '用于骨组织的凿切或修整。图示为平刃型。','长直杆与握柄同轴，前端斜面收成横刃。','握柄尾部平坦，便于与骨锤配合。','找平整柄尾和楔形单斜面。');

area='切开与缝合';
add('molt-nine','骨膜剥离器','Molt No. 9 periosteal elevator',253,'290–291','骨膜分离器 骨膜起子 骨膜剥离子 Molt 9 翻瓣','宽铲端 双头柄 尖端',
 '用于分离及掀起黏骨膜瓣。','一端为宽而圆钝的铲形面。','另一端窄而尖，两端形态差异明显。','找一宽一尖的两个工作端。');
add('blade-12','12 号刀片手术刀','Scalpel with No. 12 blade',248,'284–285','手术刀柄 镰形刀 12号刀片 小弯刀 阻生牙','钩尖 凹刃 扁柄',
 '用于辨认带 12 号钩形刀片的手术刀。','刀尖明显向内回钩，弧度较大。','刃口位于弯钩内凹侧。','找内弯的镰钩状刀片。');
add('blade-15','15 号刀片手术刀','Scalpel with No. 15 blade',248,'284–285','手术刀柄 手术刀片 15号刀片 小圆刀 口内刀','圆弧刃 刀背 扁柄',
 '用于辨认带 15 号小圆刀片的手术刀。','刀片短小，近刀尖处有向外凸出的圆弧刃。','刀背较直，刀片接在窄颈上。','对照较直的刀背与凸出的刀腹。');
add('tissue-forceps','组织镊','Tissue forceps',251,288,'外科镊 软组织镊 有齿镊 组织钳','镊尖 防滑纹 镊尾',
 '用于夹持软组织。图示直尖有齿型。','两片弹性镊臂从尾端分开，尖端较直。','镊尖内侧可见短小啮合齿。','看直镊尖内侧的小齿。');
add('hemostat','止血钳','Hemostat',252,289,'蚊式钳 血管钳 弯止血钳','弯钳口 锁齿 指环',
 '用于止血及夹持。图示为弯头型。','钳口细长，向一侧平缓弯曲，内面有横纹。','关节后方是长柄，指环前有锁齿。','在双环器械中找长弯钳口和锁齿。');
add('tissue-shears','组织剪','Tissue scissors',250,287,'软组织剪 外科剪 剪刀 牙龈剪','剪尖 关节 指环',
 '用于剪切软组织。','一对狭长剪刃逐渐收尖，前端略弯。','两柄间没有锁扣。','从指环追到两片细尖剪刃。');
add('needle-driver','持针器','Needle holder',256,'293–294','持针钳 缝针钳 持针夹','短钳口 锁齿 指环',
 '用于握持缝合针。','钳口短厚，内面有交叉纹。','指环前有锁齿，示例用金色指环辅助辨认。','比较钳口与手柄的长度，找短而厚的一把。');
add('suture-shears','线剪','Suture scissors',258,'296–297','拆线剪 缝线剪 剪线剪','缺口 短刃 指环',
 '用于剪断缝线。图示为带缺口型。','短剪刃的端部较钝。','其中一刃近尖端有容纳缝线的缺口。','放大短刃，找一侧的小凹口。');
add('suture-pack','带针缝线','Suture with attached needle',257,295,'无菌缝合针和缝合线 缝针 缝合包 丝线','弧形针 线圈 包装卡',
 '用于辨认与缝合针相连的缝线，整包算一项。','示意卡内有弧形缝针和盘绕的缝线。','针尾与细线相接，包装上的规格因产品而异。','找弧针和线圈相连处。');

area='外科手机与车针';
add('surgical-angle','45° 外科弯手机','45° surgical contra-angle',52,'85–86','45度手机 仰角手机 智齿 分牙手机','斜机头 冷却管 接口',
 '用于辨认外科动力系统中的斜头手机。图谱页码为设备类别，机头外形另参照厂商资料。','机头轴线与前段机身斜交。','机颈旁另有细冷却管，尾端为动力接口。','找斜置机头与沿机身走行的细管。','angle');
add('surgical-burs','长柄外科车针盒','Surgical long-shank burs in holder',296,'336–337','车针架 外科长柄钻盒 外科车针座 车针组 智齿','长柄钻 插孔 圆座',
 '用于分装和辨认多支长柄外科车针。图谱按一盒计。','多支金属长柄从圆座插孔中伸出。','顶端有球形和细长形等不同刃头。','看圆座上的孔位和一组长柄。');
add('surgical-round','长柄外科球钻','Surgical round bur',62,95,'长柄球钻 圆钻 外科球形车针 去骨钻 智齿','球形刃头 细颈 长柄',
 '长柄车针盒中的球头示例，用于辨认外科切削器械。页码对应球形刃头。','刃头呈球形，刃沟在顶端会合。','球头与长直柄之间是一段收窄的颈。','找球形刃头上的弧形沟。');
add('surgical-fissure','长柄外科裂钻','Surgical fissure bur',67,100,'分牙钻 长柄裂钻 阻生智齿 外科裂沟钻','长刃 横切槽 长柄',
 '长柄车针盒中的裂钻示例，用于辨认分牙相关器械。页码对应横切直裂钻的刃形。','切削部呈细长柱状，轴向可见刃沟。','本例有多道横切槽，柄部光滑。','找较长的柱状刃段和横切槽。');
function pair(a,b,label,difference){
  suggestions.push([a,b,label]);
  for(const [id,other] of [[a,b],[b,a]]){
    const v=items.find(x=>x.id===id);
    if(!v.pair)Object.assign(v,{pair:other,difference});
  }
}
pair('straight-elevator','luxator','直挺与脱位挺','直挺的工作面呈纵向凹槽，前端较厚。图示脱位挺较薄，刃口有细齿。');
pair('gingival-separator','molt-nine','牙龈与骨膜分离器','图示牙龈分离器的两个小铲头都较窄。Molt 9 的一端宽圆，另一端收尖。');
pair('periotome','luxator','牙周膜刀与脱位挺','图示牙周膜刀在转角后接短而薄的刀片。脱位挺有饱满的握柄和同轴的宽刃。');
pair('cryer-l','cryer-r','一对三角挺','切到正面，柄在右侧。图示左弯型的三角尖朝下，右弯型朝上。这里标的是两幅示意图的弯向，临床型号需核对实物。');
pair('tip-elevator-l','tip-elevator-r','一对根尖挺','切到正面，柄在右侧。图示左弯型先向下折，右弯型先向上折。看近柄处，别只看末端。左右不指患者牙位。');
pair('root-pick','tip-elevator-r','根尖挑与根尖挺','根尖挑的尖端如针，根尖挺有窄而带齿的挺刃。');
pair('t-elevator','cryer-l','横柄与直柄','T 字牙挺的长杆垂直于横柄。图示 Cryer 的短杆与粗柄在同一轴上。');
pair('mouth-prop','mouth-gag','张口垫与开口器','张口垫呈楔形，有防滑棱。Molt 开口器有双环、锁齿和一对护垫。');
pair('minnesota','molt-nine','牵开器与剥离器','Minnesota 是整条金属宽板，中段有折弯。骨膜剥离器在细柄两端各有一个工作端。');
pair('surgical-suction','curved-irrigator','吸引与冲洗','两者都可以有弯嘴。外科吸引管尾部是开口接管，冲洗器有活塞和推杆。');
pair('bone-file','surgical-spoon','骨锉与外科刮匙','两者都有弯颈。骨锉是带密齿的扁平面，刮匙则有连续的边缘和凹陷的匙窝。');
pair('rongeur','hemostat','咬骨钳与止血钳','咬骨钳有厚实的短钳口和柄间簧片。止血钳有较长的钳口和双环。');
pair('surgical-chisel','straight-elevator','骨凿与直挺','平刃骨凿前端有单斜面和横刃。直挺前方为凹面，末端圆弧过渡。');
pair('blade-12','blade-15','12 号与 15 号刀片','12 号刀片有回钩和内凹刃，15 号刀片的刃缘短而外凸。');
pair('tissue-forceps','hemostat','组织镊与止血钳','图示组织镊由两片弹性镊臂构成。止血钳有铰接关节、指环及锁齿。');
pair('needle-driver','hemostat','持针器与止血钳','同样有锁扣和双环，持针器前端短厚，图示弯止血钳前端细长。实物需结合钳口判断。');
pair('tissue-shears','suture-shears','组织剪与线剪','组织剪的两刃细长收尖，图示线剪的短刃端部钝圆，一侧带缺口。');
pair('suture-pack','needle-driver','缝针与持针器','包装内的弧形针与缝线相连。持针器是用于夹持缝针的双环器械。');
pair('surgical-angle','surgical-burs','手机与车针盒','外科弯手机有斜机头与连接口。车针盒是带插孔、可收纳不同刃形车针的圆座。');
pair('surgical-round','surgical-fissure','长柄球钻与裂钻','看长柄尽头的切削部。球钻为近球形，裂钻有较长的柱状刃和纵向刃沟。');
ATLAS.push({id:'surgery',name:'口腔颌面外科器械',unit:'件',model:'Surgery',detail:'局部',quizPrompt:'这是哪件颌面外科器械或材料？',items,suggestions,sources});
})();
