/* Oral medicine. Each illustration depicts one example, not a diagnostic rule.
   Source links describe the category or the illustrated design. */
(() => {
'use strict';
const sources={
  exam:['SIU · 口腔与咽部检查','https://www.siumed.edu/sites/default/files/2024-01/HEAD%20to%20TOE%20Guidelines%202023-2024.pdf#page=6'],
  retractor:['HuFriedyGroup · Weider 牵开器','https://www.hufriedygroup.com/en/cheek-lip-retractors/weider-cheek-tongue-retractor-small'],
  ruler:['口腔病损影像中的标尺','https://pmc.ncbi.nlm.nih.gov/articles/PMC9728633/'],
  opening:['Atos Medical · 开口度测量尺','https://www.atosmedical.com/download/sites/2/2024/03/90760-1_TheraBite-IFU-Region-1_2023-12-12_web.pdf#page=9'],
  photo:['黏膜病损的口内摄影','https://pmc.ncbi.nlm.nih.gov/articles/PMC9275315/'],
  contrast:['PhotoMed · 口腔摄影背景板','https://www.photomed.net/contrasters.htm'],
  pressure:['口腔黏膜玻片压诊','https://pmc.ncbi.nlm.nih.gov/articles/PMC5045694/'],
  slide:['Augusta University · 涂片和组织标本','https://www.augusta.edu/dentalmedicine/academics/departments/oraldiag/documents/biopsy-specimen-submission-instructions.pdf'],
  swab:['吸收性拭子外形','https://www.law.cornell.edu/cfr/text/21/880.6025'],
  cyto:['口腔细胞学刷取器械','https://pmc.ncbi.nlm.nih.gov/articles/PMC12121002/'],
  adson:['HuFriedyGroup · Adson 1 × 2 齿镊','https://www.hufriedygroup.com/en/tissue-forceps/adson-1x2-tissue-pliers'],
  brush:['ADA · 细胞学等辅助检查','https://www.ada.org/resources/research/science/evidence-based-dental-research/oral-cancer-guideline/'],
  moisture:['口腔湿度及唾液分泌评估','https://pmc.ncbi.nlm.nih.gov/articles/PMC7558334/'],
  saliva:['GC · 唾液检测用品','https://www.gc.dental/sea/sites/sea.gc.dental/files/products/downloads/salivacheckbuffer/ifu/saliva-check-buffer-ifu.pdf'],
  biopsy:['UC San Diego · 经口活检器械','https://health.ucsd.edu/globalassets/content/for-health-care-professionals/medical-staff/standardized-procedures/sp102-transoral-biopsy.pdf'],
  stabilize:['口腔软组织活检与组织固定','https://pmc.ncbi.nlm.nih.gov/articles/PMC10829751/'],
  clamp:['霰粒肿夹的结构','https://pmc.ncbi.nlm.nih.gov/articles/PMC10081459/'],
  lab:['密歇根大学 · 口腔病理送检','https://dent.umich.edu/patient-care/specialty-clinics/comprehensive-clinical-pathology-services/oral-and-maxillofacial'],
  bag:['路易斯维尔大学 · 活检送检包','https://dentalcare.louisville.edu/services/oral-maxillofacial-pathology/biopsy-services']
};
const items=[],suggestions=[];
let area='视诊与牵开';
function add(id,name,en,alias,parts,use,a,b,clue,ref){
  items.push({id,name,en,alias,area,parts:parts.split(' '),use,points:[a,b],clue,source:sources[ref],no:String(items.length+1).padStart(2,'0')});
}
add('tongue-blade','木质压舌板','Wooden tongue depressor','压舌片 一次性压舌板 舌板 口腔黏膜检查','圆钝端 板面 板缘',
 '辅助显露舌面和口咽部，便于观察。','两端均为圆弧，长边平行。','侧看为薄片，宽面有顺着长轴的浅木纹。','找两端圆钝、全长几乎等宽的薄木片。','exam');
add('weider','Weider 舌颊牵开器','Weider tongue and cheek retractor','魏德舌拉钩 大心形拉钩 舌牵开器 压舌拉钩','心形翼 折弯颈 扁柄',
 '辅助牵开舌体或颊部软组织。图示宽翼型。','宽大的工作翼末端有浅凹，正面近心形。','工作翼经折弯颈接入长柄，表面可见凸纹。','找一片有浅凹和凸纹的金属宽翼。','retractor');
add('exam-light','笔式检查灯','Examination penlight','笔灯 手电筒 手电照明 视诊检查灯','灯窗 笔夹 尾开关',
 '为口内视诊提供局部照明。','光源位于直筒端面，外有金属护圈。','细长筒身带笔夹，末端有按键。','沿笔夹找到圆筒前端的灯窗。','exam');
add('exam-headlight','头戴式检查灯','Headband examination light','额灯 头灯 检查照明灯 视诊 光源','灯头 俯仰轴 头带',
 '辅助照明。图示为带可调灯头的头带式样例。','灯头位于环形头带正前方。','两侧小轴连接灯座，带后方有调节件。','先认出环形头带，再找带关节的灯头。','exam');
area='测量与摄影';
add('mucosa-ruler','病损测量尺','Millimetre lesion ruler','软尺 黏膜病损尺 溃疡测量尺 毫米直尺 摄影标尺','刻度线 尺缘 尺身',
 '给病损大小的记录提供长度参照。模型刻线不能用于实际测量。','沿平直长边有等距分格。','每隔几格有一条长线，起始端没有切牙卡口。','沿直边找连续的长短刻线。','ruler');
add('opening-scale','开口度测量尺','Mouth opening scale','张口度尺 最大开口度 张口受限 切牙间距 张口尺','切牙缺口 弧形刻线 宽板',
 '记录开口度。本例为带定位缺口的板式量尺。','一边有明显的切牙定位缺口。','尺身向另一端展开，刻度沿弧形外缘排列。','找定位缺口和扇形刻度。','opening');
add('photo-mirror','口内摄影反光板','Intraoral photographic mirror','咬合面反光镜 口腔摄影镜 摄影反光板 口内照相镜','反射面 圆角 窄端',
 '辅助口内间接摄影。图示为宽面的咬合面镜。','镜面宽大，远端呈圆角拱形。','近端稍窄，整片连续，无细长镜柄。','识别宽而连续的反射面。','photo');
add('photo-contrast','口腔摄影黑色背景板','Dental photographic contrastor','黑板 遮光板 黑色衬板 口内摄影对比板','衬板 凹弧 短柄',
 '为口腔摄影提供暗色背景，列作摄影附件辨认。','宽板有内凹弧缘，表面为哑光。','中央收窄后延伸成柄，侧面很薄。','找带柄、表面不反光的宽衬板。','contrast');
area='压诊与涂片';
add('glass-slide','载玻片','Microscope slide','压诊片 压玻片 玻片压诊 压色试验 玻片压诊法 涂片 玻璃载片','玻片面 磨砂端 短边',
 '可用于玻片压诊或承载细胞涂片。两种用途分开理解，图中只计一项。','长方形薄片，长宽相差明显。','图示一端有磨砂书写区，另一端为光面。','找长方薄片一端的磨砂区。','pressure');
add('slide-mailer','载玻片盒','Slide mailer','玻片夹 涂片盒 载玻片运输盒 双片盒 送检盒','卡槽 铰链 扣片',
 '保护送检玻片。图示为打开的双片盒。','内面有两个长方形浅槽。','盒盖通过铰链接在长边，外缘有扣片。','看并排的长槽和能翻开的盖板。','slide');
add('oral-swab','口腔棉拭子','Cotton-tipped oral applicator','棉签 口腔拭子 棉棒 取样棉签 黏膜拭子','棉头 细杆 末端',
 '辨认口腔检查中的棉头擦拭用品。采样用途须核对拭子类型。','一端包覆连续的椭圆棉头。','细杆光滑，末端没有放射状刷毛。','看细杆末端有无连成一体的棉团。','swab');
add('oral-brush','口腔细胞刷','Oral cytology brush','脱落细胞刷 刷检 刷取器 口腔刷检 细胞学检查 细胞学刷','刷毛 刷芯 塑料柄',
 '用于口腔细胞学辅助取样。刷取细胞不能代替组织活检。','图示细刷毛围绕中轴螺旋排列。','放大可见刷毛间隙和向后延伸的细芯。','局部看成排刷毛与中央刷芯。','cyto');
area='唾液与口干';
add('moisture-meter','口腔黏膜湿度计','Oral moisture meter','口腔水分计 口腔湿度仪 口干 水分检测仪 黏膜湿润度','传感头 探杆 显示窗',
 '评估局部黏膜湿润程度，读数与唾液收集量含义不同。','细探杆末端有扁平接触头。','粗手柄上设有显示窗和按键。','找带显示窗的手柄和扁头探杆。','moisture');
add('saliva-cup','唾液收集量杯','Graduated saliva collection cup','唾液量杯 唾液流量 唾液流率 测量杯 收集杯 唾液分泌','量杯刻度 杯口 杯底',
 '收集唾液并观察体积。图示刻线和比例仅供学习。','杯身上宽下窄，有一列刻线。','杯口敞开，边缘外翻，没有螺纹盖。','从敞口杯沿向下找测量刻线。','saliva');
add('saliva-ph','唾液 pH 试纸','Salivary pH test strip','唾液酸碱度 PH试纸 pH试条 酸碱试纸','显色区 试纸基片 握持端',
 '辨认唾液酸碱度检测用品。示例颜色不代表检测结果。','图示长条一端只有一块连续显色区。','握持段较长，另一端无分隔的小垫。','看图示条带末端有几块反应区。','saliva');
add('saliva-buffer','唾液缓冲能力试条','Saliva buffer capacity strip','缓冲力试纸 唾液缓冲力检测 缓冲试纸','反应垫 间隙 握持段',
 '辨认缓冲能力检测用品。图示三垫型，实物需核对包装。','三个独立反应垫沿长轴排开。','侧看小垫略凸起，相邻两垫之间有间隙。','数一数分开的反应垫。','saliva');
area='组织活检';
add('biopsy-punch','手持活检环切器','Disposable biopsy punch','活检打孔器 环钻 口腔黏膜活检 活检冲切器 活检钻 环切刀 活检取样器 环形刀 Punch','环形刃 中空筒 防滑柄',
 '口腔软组织活检的取材器械之一。此处展示手持型。','从前方看，薄壁金属刃围成一圈，中央中空。','单根长柄有纵向握纹，前端没有活动关节。','从斜前方找连续成环的刃口。','biopsy');
add('biopsy-cup','杯状活检钳','Cup biopsy forceps','组织活检钳 杯形活检钳 咬取钳 黏膜活检钳 取样钳','杯形钳口 连杆 指环',
 '辨认经口取材的杯状钳。图示长杆指环型。','工作端为两片相对的凹杯，杯缘可合拢。','细长杆上有连杆，后部是一对指环。','找前端相对的两个凹杯。','biopsy');
add('chalazion','霰粒肿夹','Chalazion clamp','霰粒肿钳 睑板腺囊肿夹 唇夹 活检固定夹 黏膜固定钳 唇腺活检','开窗环 压板 调节螺钉',
 '口腔活检中可辅助固定活动软组织。此夹用于固定，取材刀具另列。','一侧有开窗环，另一侧是相对的实心椭圆板。','两条弹性臂之间有带滚花的调节螺钉。','找一环一板和手拧螺钉。','clamp');
add('adson','Adson 有齿组织镊','Adson tissue forceps · 1 × 2','艾迪生镊 爱迪生镊 艾德森镊 阿德森镊 鼠齿镊 外科有齿镊 组织夹持','交错齿 宽握面 镊尾',
 '软组织夹持器械。本例示意 1 × 2 齿型，齿尖作了放大。','细尖一侧有一齿，对侧两齿之间留有空隙。','宽大的防滑握面在靠近镊尖处迅速变窄。','对照宽握面和突然收细的短镊尖。','adson');
area='固定与送检';
add('cyto-fix','细胞涂片固定喷雾剂','Cytology fixative spray','固定液 涂片喷雾固定剂 喷雾瓶 细胞学固定剂','侧喷孔 按压头 瓶体',
 '辨认细胞涂片所用的固定用品，具体制剂需核对标签。','窄颈上方有凸起的按压头，侧面开小孔。','图示瓶体细长，瓶身有一圈标签。','先看肩部上方是否有侧喷孔。','slide');
add('specimen-jar','组织标本瓶','Histology specimen container','病理瓶 活检瓶 活检标本瓶 病理标本罐 固定液瓶 组织送检 标本容器','螺旋盖 书写区 宽底',
 '用于盛放组织标本。常规病理与直接免疫荧光的送检要求有别，按接收实验室要求核对。','广口瓶配有带竖向防滑纹的整圈旋盖。','瓶壁留有标识区，不能凭盖色判断内装介质。','找与瓶身近等宽的防滑旋盖。','lab');
add('specimen-bag','标本送检袋','Specimen transport bag','标本转运袋 生物危害袋 病理标本袋 双层袋 标本运输袋','密封条 附袋 袋边',
 '辨认带独立单据袋的标本外包装。','袋口有两道连续的密封棱。','外侧另有一层较短的单据袋，边缘可见封线。','找封口棱和另附的短袋层。','bag');
add('pathology-form','病理检查申请单','Oral pathology requisition form','标本送检单 活检申请表 病理单 病理送检申请单 病理检查单 口腔图','部位图 信息栏 记录区',
 '记录送检信息及病损部位。图示为空白教学样表，不含患者信息。','纸面有口腔部位图和多个分栏。','下方有成组的记录线，没有袋口密封条。','找纸面上的口腔轮廓和信息分区。','slide');
function pair(a,b,label,difference){
  suggestions.push([a,b,label]);
  for(const [id,other] of [[a,b],[b,a]])Object.assign(items.find(v=>v.id===id),{pair:other,difference});
}
pair('biopsy-punch','biopsy-cup','环切器与活检钳','环切器只有一圈连续的中空刃。活检钳有两片相对的凹杯、活动关节和指环。');
pair('oral-swab','oral-brush','棉拭子与细胞刷','拭子的纤维聚成连续的棉团。图示细胞刷沿刷芯分布着短刷毛，放大能看到毛束间隙。');
pair('chalazion','adson','固定夹与有齿镊','霰粒肿夹的一环一板由螺钉调节。Adson 镊靠两片弹性臂夹持，细尖末端可见交错齿。');
pair('tongue-blade','weider','压舌板与舌颊牵开器','压舌板两头近似等宽。图示 Weider 牵开器在一端展开成有纹理的宽翼。');
pair('exam-light','exam-headlight','两种照明器械','笔灯的灯窗和电筒同轴。头灯的灯头经俯仰关节接在头带上。');
pair('mucosa-ruler','opening-scale','病损尺与开口度尺','病损尺沿直边排列刻线。示例开口度尺为扇形，边缘有定位缺口。');
pair('photo-mirror','photo-contrast','反光板与背景板','摄影镜的大面反光，边缘圆滑。图示背景板有内凹弧、短柄和哑光面。');
pair('glass-slide','slide-mailer','载玻片与载玻片盒','载玻片是平整薄片，图示一端磨砂。打开的玻片盒有卡槽、铰链和扣片。');
pair('moisture-meter','saliva-cup','黏膜湿度与唾液量','湿度计有接触传感头和显示窗。量杯以容积刻度记录收集量，两者测量对象不同。');
pair('saliva-ph','saliva-buffer','酸碱度与缓冲能力','本例 pH 试纸有一片连续的显色区，缓冲试条有三块独立反应垫。形状随产品而异，实物以标签为准。');
pair('cyto-fix','specimen-jar','喷雾剂与标本瓶','喷雾剂有窄颈和侧喷孔。标本瓶有整圈宽盖和可书写的标签区。外观不能确定介质。');
pair('specimen-bag','pathology-form','送检袋与申请单','送检袋有双棱密封口和外袋。教学申请单是带口腔部位示意图的平面表单。');
ATLAS.push({id:'mucosa',name:'口腔黏膜科器械',unit:'件',model:'Mucosa',detail:'局部',quizPrompt:'图中是哪件黏膜科器械或用品？',items,suggestions,sources});
})();
