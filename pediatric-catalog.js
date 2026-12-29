/* Original descriptions. The two numbers are printed pages in the Chinese
   fifth edition and PDF pages in the English sixth edition of Boyd. */
(() => {
'use strict';
const sources={
  kit:['HuFriedyGroup · 乳牙钳目录，第 62–63 页','https://www.hufriedygroup.com/sites/default/files/2023-02/GC-HFG2023-Surgical-Catalog-HF711-2212-web.pdf#page=33'],
  surgery:['AAPD · 儿童口腔外科','https://www.aapd.org/globalassets/media/policies_guidelines/bp_oralsurgery26.pdf#page=3'],
  seal:['Solventum · 封闭剂与涂布头','https://www.solventum.com/en-us/home/v/v000154468/'],
  fluoride:['Solventum · 单份氟保护漆与配刷','https://assets.solventum.com/is/content/mmmspinco/Clinpro_Products_Family_Brochure_ESpdf#page=12'],
  molar:['Solventum · 乳磨牙金属预成冠','https://www.solventum.com/en-us/home/f/b00007821/'],
  strip:['Solventum · 乳前牙透明成形冠','https://www.solventum.com/en-us/home/f/b00007873/'],
  space:['AAPD · 牙列发育与间隙保持','https://www.aapd.org/globalassets/media/policies_guidelines/bp_developdentition.pdf#page=9']
};
const items=[],suggestions=[];
let area='乳牙钳';
function add(id,name,en,cn,eng,alias,parts,use,a,b,clue,ref){
  const v={id,name,en,area,alias,cn,eng,source:sources[ref],parts:parts.split(' '),
    use,points:[a,b],clue,no:String(items.length+1).padStart(2,'0')};
  items.push(v);return v;
}
function pliers(id,name,en,code,upper,region,positions,alias,a,b,clue){
  const jaw=upper?'上颌':'下颌';
  const v=add('pedo-'+id,name,en,null,null,code+' '+(code.endsWith('C')?'FX'+code+'E':'F'+code)+' 乳牙拔除 儿童拔牙钳 乳牙拔牙钳 '+alias,
    '钳喙 关节 钳柄','辨认'+jaw+region+'用钳。'+code+' 为目录型号示例。',a,b,clue,'kit');
  const teeth=(upper?[5,6]:[8,7]).flatMap(q=>positions.map(t=>q*10+t));
  Object.assign(v,{primary:true,code,jaw,teeth,region:region==='乳牙'?jaw+'通用':jaw+region});
}
pliers('150s','上颌乳牙通用钳','Upper primary universal forceps','150S',true,'乳牙',[1,2,3,4,5],'上乳牙钳 上颌乳牙钳',
 '侧面看，喙颈浅弯，喙端大致顺着柄轴。','圆喙比直型前牙钳宽，比磨牙钳窄。','看浅弯的喙颈和对称的圆喙。');
pliers('151s','下颌乳牙通用钳','Lower primary universal forceps','151S',false,'乳牙',[1,2,3,4,5],'下乳牙钳 下颌乳牙钳',
 '钳喙向下转折，与柄轴接近直角。','喙端圆钝，较切牙型宽，中央没有磨牙型的尖突。','找转折明显、两端圆钝的一把。');
pliers('upper-front','上颌乳前牙钳','Upper primary incisor and canine forceps','5C',true,'乳切牙与乳尖牙',[1,2,3],'上颌乳切牙钳 乳尖牙钳 儿童直钳',
 '侧面看，钳喙、关节和短柄近乎成直线。','两喙较窄，向前收拢，末端为圆弧。','侧面看短直的喙和柄。');
pliers('lower-front','下颌乳切牙钳','Lower primary incisor forceps','1C',false,'乳切牙',[1,2],'下颌乳前牙钳 下乳切牙钳',
 '关节前方很快转向，弯喙短而细。','两端逐渐收窄，闭合方向的间隙小。','看短弯喙末端的窄缝。');
pliers('upper-molar','上颌乳磨牙钳','Upper primary molar forceps','4C',true,'乳磨牙',[4,5],'上颌乳后牙钳 上乳磨牙钳',
 '侧面看喙颈呈双弯，工作端明显偏离柄轴。','图示两喙宽厚，内侧凹面比前牙型宽。','看偏移较大的双弯颈和短宽喙。');
pliers('lower-molar','下颌乳磨牙钳','Lower primary molar forceps','2C',false,'乳磨牙',[4,5],'下颌乳后牙钳 下乳磨牙钳',
 '宽喙在关节前明显下弯，柄较短。','本例两边喙缘中央各有一个短突起。','找弯喙内侧相对的两个短突。');
area='麻醉与敷料';
add('anesthetic-short','局麻短针','Short dental needle',21,49,'牙科注射针 局麻针 卡式麻醉针 短针头 乳牙拔除','针尖 针座 护套',
 '与卡式局麻注射器配套的短针。图示护套分开放置。','针座两端分别伸出细长针管和短的药筒端。','空心长护套与针管平行，针座有防滑棱。','找中间针座和两端长短不同的针管。');
add('anesthetic-cartridge','局麻药筒','Anesthetic cartridge',23,51,'卡式瓶 卡局 卡式药筒 麻药卡式安瓿 carpule 乳牙拔除','金属帽 玻璃筒 橡胶塞',
 '容纳局麻药液的卡式药筒。颜色仅作示意。','细长筒体一端为带中央胶膜的金属帽。','另一端可见内嵌胶塞，筒身没有指托和推杆。','找一端有金属帽、另一端有胶塞的小筒。');
add('topical-pack','表面麻醉剂单份装','Unit-dose topical anesthetic',30,59,'表麻 表麻膏 表面麻醉凝胶 独立装 乳牙拔除','药杯 封口膜 取用棒',
 '表面麻醉剂的包装示例，旁边为棉头取用棒。','浅杯只有一格，封口膜从一边揭开。','独立小棒的棉头为椭圆形，尾端没有推杆。','看单格小杯和旁边的长棉头。');
add('gauze-pad','纱布块','Gauze squares',198,'231–232','无菌纱布 方纱 棉纱 敷料 乳牙拔除','纱网 折边 叠层',
 '口腔检查和拔牙等操作中的吸湿、压迫用敷料。','外形近正方形，可见经纬交织的网纹。','边缘折叠成多层，和弧形吸湿垫的薄边不同。','看方形叠层和交叉的网纹。');
area='隔湿辅助';
add('ped-bite','儿童咬合垫','Disposable pediatric bite block',198,'231–232','一次性咬合垫 咬块 张口垫 开口垫 儿童开口器 乳牙拔除 窝沟封闭','咬合沟 防滑棱 系线孔',
 '为儿童口腔操作提供咬合支撑。图示带系线孔型。','短小楔形块，上下咬合面有连续横棱。','侧面有贯通孔，宽厚端可见挡边。','找有侧孔和上下防滑棱的楔形块。');
add('roll-holder','棉卷夹及棉卷','Cotton roll holder with rolls',198,'231–232','一次性棉卷支架 棉卷固定器 下颌隔湿棉卷 窝沟封闭','棉卷 固定臂 跨接架',
 '支撑两侧棉卷以辅助隔湿，整组作为一项辨认。','两根柱形棉卷平行，表面蓬松。','有色支架跨过两卷之间的空隙，两侧各有固定臂。','找成对的白色圆柱和中间的桥架。');
add('dry-pad','颊侧吸湿垫','Parotid dry aid',198,'231–232','吸水颊垫 隔湿片 吸唾棉片 腮腺垫 dry aids 窝沟封闭','弧形缺口 吸收层 压边',
 '贴合颊黏膜的片状吸湿用品。','外形扁平，靠近系带的一边内凹。','四周有一圈压边，中央为较厚的吸收层。','找一边内凹的薄片和连续压边。');
add('mand-evac','下颌隔湿弱吸管','Low-volume mandibular evacuator',35,65,'下颌吸唾器 舌挡 吸唾管 Linqua-fix 窝沟封闭','吸唾头 颏托 接管',
 '用于下颌区的低流量吸引，图示带挡舌部和颏托型。','弧形管前端有宽扁包裹头。','管身另有横向伸出的托片，可与普通弱吸管区分。','找弯管下方单独伸出的颏托。');
area='窝沟封闭';
add('etch-gel','酸蚀剂注射器','Etchant syringe',206,240,'磷酸 酸蚀凝胶 酸蚀剂针筒 蚀刻剂 窝沟封闭','弯涂头 凝胶筒 指托',
 '用于输送酸蚀剂。使用前应按标签辨清内容物。','图示为浅色宽筒，前方接短弯涂头。','可见蓝色凝胶示意窗和宽指托。不同产品配色会有差异。','看宽筒、弯头和侧窗的组合。');
add('fissure-sealant','窝沟封闭剂注射器','Pit and fissure sealant syringe',206,240,'树脂窝沟封闭剂 封闭剂针筒 封闭剂注射头 涂布头','细涂头 遮光筒 推杆',
 '输送窝沟封闭材料，图示为细头遮光型。应核对产品标签。','本例有细长的成角涂布头和较细的暗色筒身。','筒体外有浅色标签区，尾部推杆较长。','看细涂头、遮光筒与长推杆。','seal');
add('paper-fork','一次性咬合纸夹及咬合纸','Disposable articulating paper holder and paper',206,240,'咬合检查 咬合纸架 咬合纸钳 咬合试纸','咬合纸 固定边 开孔柄',
 '夹持咬合纸，辅助检查咬合接触。图示夹与纸合计一项。','一侧有长条色纸，旁边是带固定点的直边。','轻薄的扁柄中央留有长孔。','找直边旁的色纸和镂空长柄。');
add('light-shield','手持光固化遮光板','Handheld curing light shield',126,'165–166','光固化防护屏 护目挡板 滤光板 橙色遮光片 窝沟封闭','滤光板 过渡肩 握柄',
 '光固化配套的防护器件。防护性能以产品标识为准。','宽大的扁平挡板和短柄连成一体。','两肩向握柄收窄，图示柄端有小孔。','找宽板和带孔短柄。');
add('prophy-motor','预防用低速手机及抛光杯','Prophy handpiece with cup angle',206,'81–82、240','洁牙手机 低速抛光手机 一次性直角机头 橡皮杯 洁治 窝沟封闭','橡皮杯 直角机头 机身',
 '用于牙面清洁抛光，图示机身与杯形直角附件合计一项。','小机头与长机身接近直角。','附件末端是外展的橡皮杯，可看到中央杯腔。','看直角头上的空心杯口和完整机身。');
add('prophy-cone','锥形刷直角机头','Disposable prophy angle with tapered brush',206,'82、240','尖刷 锥形毛刷 一次性弯机头 预防性抛光刷 窝沟封闭','锥形刷 转角 连接套',
 '低速预防手机的刷形附件，用于清洁沟隙等部位。','小束刷毛从基部向尖端聚拢。','尾端为较粗的连接套，图中未接手机机身。','看弯头端部收尖的刷毛。');
area='涂氟与预成冠';
add('fluoride-tray','一次性氟化物托盘','Disposable fluoride tray',199,'232–233','氟化物泡沫托盘 涂氟托盘 氟化托盘 防龋','牙弓槽 侧壁 短柄',
 '用于承载相应氟化物制剂的牙弓形托盘。','两端沿牙弓向后伸展，中央为连续的 U 形槽。','前缘正中带扁平短柄，槽底无印模托盘常见的固位孔。','找一条弯成牙弓形的深槽和短柄。');
add('varnish-dose','氟保护漆及涂刷','Fluoride varnish with applicator',null,null,'氟涂料 涂氟 氟漆 单剂量 护齿漆','刷毛 刷柄 单份装',
 '局部涂氟材料和配套小刷的包装示例。','一端为扁平细刷毛，另一端为有握纹的小柄。','图示长条单份包装带浅凹槽。应按标签辨认材料。','留意长条单份装旁的扁刷。','fluoride');
add('pedo-ssc','乳磨牙不锈钢预成冠','Primary molar stainless steel crown',null,null,'金属预成冠 儿童钢冠 乳牙预成冠 SSC','牙尖 冠壁 颈缘',
 '用于乳磨牙全冠修复的预成金属冠。','咬合面宽，可见牙尖和沟窝轮廓。','冠壁在颈部收窄，从底面可见中空内腔。','看多尖的咬合面和收窄的金属颈缘。','molar');
add('pedo-strip','乳前牙透明成形冠','Pediatric anterior strip crown form',null,null,'透明预成冠 透明冠套 树脂成形冠 透明冠模 乳切牙 strip crown','切缘 唇面 颈口',
 '用于乳前牙树脂成形的薄壳冠模。图中用浅蓝表示透明外壳。','切缘平缓，唇面光滑，外形像乳切牙。','颈端开口，边缘薄，不具磨牙样多尖轮廓。','找平切缘和薄壳开口。','strip');
area='间隙保持';
add('band-loop','带环丝圈式间隙保持器','Band and loop space maintainer',null,null,'带环式 带环圈式 带环-丝圈式 缺隙保持器','丝圈 焊点 带环',
 '单侧固定式间隙保持装置，以带环固位。','一端为上下贯通的带环，可透过环口观察。','两侧金属丝从带环伸出，末端回弯形成丝圈。','找开口带环和一侧伸出的丝圈。','space');
add('crown-loop','全冠丝圈式间隙保持器','Crown and loop space maintainer',null,null,'冠圈式 全冠式 冠环式 预成冠丝圈 保隙器','丝圈 连接点 金属冠',
 '单侧固定式间隙保持装置，以全冠固位。','固位端有完整金属咬合面。','冠的侧面连接一段延伸并回弯的金属丝圈。','与带环型比较，找有咬合面的一端。','space');
add('distal-shoe','远中导板式间隙保持器','Distal shoe space maintainer',null,null,'远中鞋 远中导板 远中靴式 保隙器','导板 延伸臂 固位冠',
 '带远中导板的固定式间隙保持装置。图示为冠固位型。','短臂从固位冠的一侧伸出。','末端有向下延伸的扁平导板，侧面最清楚。','看延伸臂尽头下折的金属片。','space');
add('lingual-arch','下颌舌弓式间隙保持器','Lower lingual holding arch',null,null,'舌弓式保隙器 舌弓保持器 下颌舌弓 固定式间隙保持器','舌弓 弯曲部 带环',
 '以两侧带环固位的下颌双侧固定式间隙保持装置。','两个分开的带环位于左右后方。','连续弓丝跨越中线，整体呈牙弓形。','找双侧带环和跨越中线的长弓丝。','space');
function pair(a,b,label,difference){
  suggestions.push([a,b,label]);
  for(const [id,other] of [[a,b],[b,a]])Object.assign(items.find(v=>v.id===id),{pair:other,difference});
}
pair('pedo-150s','pedo-151s','上下颌乳牙通用钳','切到侧面。150S 的喙端顺着柄轴延伸，151S 的喙端明显向下转折。');
pair('pedo-upper-front','pedo-lower-front','乳前牙与乳切牙钳','上颌型接近直线。图示下颌切牙型有短转折，喙端间隙更小。');
pair('pedo-upper-molar','pedo-lower-molar','上下颌乳磨牙钳','上颌型的喙颈呈双弯。下颌型明显下弯，两喙缘有相对的短突起。');
pair('anesthetic-short','anesthetic-cartridge','针头与药筒','针座两端接细针管。卡式药筒的一端有金属帽，另一端是胶塞。');
pair('topical-pack','varnish-dose','表麻与涂氟包装','图中表麻小杯配棉头棒，氟保护漆单份装配扁刷。外包装可有变化，材料须看标签。');
pair('gauze-pad','dry-pad','纱布与吸湿垫','纱布块呈方形多层，颊侧吸湿垫为带凹口的压边薄片。');
pair('ped-bite','roll-holder','咬合垫与棉卷夹','咬合垫是上下带防滑棱的楔形块，棉卷夹跨接两根柱形棉卷。');
pair('mand-evac','fluoride-tray','下颌弱吸管与托盘','弱吸管只有一根带吸头和颏托的长管。氟化物托盘有完整的弧形牙弓槽。');
pair('etch-gel','fissure-sealant','酸蚀剂与封闭剂','本例酸蚀剂为浅色宽筒和短弯头，封闭剂为较细的遮光筒和长涂头。外形和颜色仅适用于图示，实物以标签为准。');
pair('paper-fork','light-shield','咬合纸夹与遮光板','纸夹沿一边固定色纸，柄内有长孔。遮光板有大面积滤光区和短柄。');
pair('prophy-motor','prophy-cone','抛光杯与锥形刷机头','对照局部特写。抛光杯中心凹陷，锥形刷的刷毛朝中央聚拢。');
pair('pedo-ssc','pedo-strip','预成钢冠与透明成形冠','乳磨牙钢冠有多尖的金属咬合面。乳前牙透明冠模切缘平缓，图中以浅蓝示意薄壳。');
pair('band-loop','crown-loop','带环与全冠丝圈式','看固位端。带环上下贯通，全冠覆盖咬合面，两种都有一侧伸出的丝圈。');
pair('distal-shoe','lingual-arch','远中导板与舌弓式','远中导板式有单侧下折的导板。舌弓式的两侧带环由跨中线的长弓丝相连。');
ATLAS.push({id:'pediatric',name:'儿童口腔科器械',unit:'件',model:'Pediatric',detail:'局部',quizPrompt:'图中是哪件儿牙器械或用品？',items,suggestions,sources});
})();
