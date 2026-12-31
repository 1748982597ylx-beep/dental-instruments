/* Oral radiology. These are recognition sets, not exposure protocols.
   Page numbers refer to the printed Chinese edition and to the English PDF. */
(() => {
'use strict';
const guide='https://help.carestreamdental.com/rh/web/server/CS82003D/projects_responsive/SMA65/';
const sources={
  shield:['放射诊断放射防护要求 · 表 4','https://www.nhc.gov.cn/wjw/pcrb/202004/e9869f761b514a8c95ec2471596e9988/files/1739781028657_55110.pdf#page=14'],
  warning:['放射诊断放射防护要求 · 6.4.4','https://www.nhc.gov.cn/wjw/pcrb/202004/e9869f761b514a8c95ec2471596e9988/files/1739781028657_55110.pdf#page=14'],
  sensor:['RVG · 传感器与隔离套','https://www.carestreamdental.com/globalassets/resource-library/hardware/intraoral-sensors/rvg-142-5200-and-6200/user-guide/ed10/sm846_rvg_142_5200_6200_user_installation_ed10_english-en.pdf#page=28'],
  endo:['Rinn XCP · 根管定位器','https://www.dentsplysirona.com/content/dam/dentsply/pim/manufacturer/Preventive/X_ray/Sensor_Holders/Autoclavable/ComfortWand_Universal_Sensor_Holder/XCP-Intraoral-Radiography-Education-Manual.pdf#page=13'],
  unit:['CS 2200 · 机头、支臂与控制器','https://www.carestreamdental.com/globalassets/resource-library/hardware/intraoral-generators/cs-2200/english/sm761_cs2200_user_ed02_en.pdf#page=11'],
  xcp:['Rinn XCP · 定位器图示','https://www.dentsplysirona.com/content/dam/dentsply/pim/manufacturer/Preventive/X_ray/Arms__Rings/Short_Arm/XCP-Intraoral-Radiography-Education-Manual_export.pdf#page=8'],
  psp:['CS 7600 · 成像板与读板装置','https://help.carestreamdental.com/rh/web/server/CS_Imaging/projects_responsive/CS3160_HardwareWorkbook/Using_the_CS_7600_Intraoral_System.htm'],
  cover:['CS 7600 · 成像板保护袋','https://www.carestreamdental.com/globalassets/resource-library/hardware/imaging-plate-systems/cs-7600/english/8j4071_cs-7600_user_ed09_english_en.pdf#page=15'],
  frame:['CS 8200 3D · 整机部件图 4','https://www.carestreamdental.com/globalassets/resource-library/hardware/extraoral-imaging/cs-8200-3d/cs-8200-3d-scan-ceph/english/sm987_cs8100f_81003df_82003d_user_ed07_english_en.pdf#page=10'],
  head:['CS 8200 3D · 头颏定位装置',guide+'Head_and_Chin_Rest.htm'],
  pad:['CS 8200 3D · 定位面板',guide+'Positioning_Panel.htm'],
  bite:['CS 8200 3D · 定位附件',guide+'Positioning_Accessories.htm'],
  remote:['CS 8200 3D · 曝光遥控器',guide+'X-Ray_Remote_Control_Overview.htm']
};
const items=[],suggestions=[];
let area='口内机与限束';
function add(id,name,en,alias,parts,use,a,b,clue,ref,cn,eng,assembly){
  const entry={id,name,en,alias,area,parts:parts.split(' '),use,points:[a,b],clue,source:sources[ref],cn,eng,no:String(items.length+1).padStart(2,'0')};
  if(assembly)entry.variants=['看单件',assembly+'位置'];
  items.push(entry);
}
add('intraoral-unit','壁挂式口内 X 线机','Wall-mounted intraoral X-ray unit','牙片机 根尖片拍摄 口内机 X光机 X射线机','管头 折叠臂 壁座',
 '用于根尖片等口内投照。图示为壁挂式机型。','壁座连接多段可折叠的长臂。','末端悬着一只带短筒的管头。','沿折叠长臂找到末端的圆筒。','unit',null,'391–392、404–405');
add('xray-arm','牙片机折叠臂','Scissor arm','剪式支臂 悬臂 伸缩臂','肘关节 上臂 管头接头',
 '支承口内机管头，关节让各段臂改变夹角。','两段长臂在肘部折回，呈人字形。','两端都有连接轴，末端接管头支架。','寻找在肘关节处折回的两段长臂。','unit',null,'391','整机');
add('xray-head','口内机管头','Intraoral X-ray tube head','牙片机机头 X线发生器 根尖片','出线口 管头外壳 转轴',
 '容纳口内机的 X 线发生组件，前端连接定位筒。','外壳短而厚，前端是圆形接口。','背部与支臂之间有可转动的连接轴。','找有圆接口和转轴的厚机头。','unit',null,'404–405','整机');
add('round-pid','圆形定位筒','Round position-indicating device','PID 集光筒 遮线筒 导向筒 圆形限束筒','圆形筒口 筒壁 连接环',
 '指示口内机射束方向，便于与持片器的瞄准环对正。','能沿长轴看穿圆形开口。','筒身较长，靠近管头处有连接环。','找有深度的中空圆筒。',null,null,'404–405','整机');
add('rect-collimator','矩形限束器','Rectangular collimator','矩形准直器 矩形遮线器 限束口','矩形孔 遮挡板 安装圈',
 '限定口内投照的射野形状。这里展示可附加在筒口的款式。','外圈可以是圆形，真正的开孔呈矩形。','孔周围是遮挡板，侧面比长定位筒短。','看中央透空的形状。','unit',null,'404–405','整机');
add('xray-timer','牙片机控制器','Intraoral X-ray control timer','时间控制器 控制面板 曝光按钮 曝光开关','显示窗 选择键 曝光键',
 '供操作者查看和控制口内机的采集设置。图中不显示曝光参数。','薄型面板上有显示窗和多组选择键。','单独的大圆键与选择键分开。','找带有显示窗与成组按键的控制盒。','unit',null,'391–392');
area='影像接收';
add('rv-sensor','有线口内数字传感器','Wired intraoral digital sensor','RVG 数字牙片传感器 硬板 CCD CMOS 感应器','连接线 护线套 感应面',
 '在口内接收 X 线并输出数字信号。这里展示有线款。','圆角硬壳一端引出长线。','线根有加厚的护套，侧看壳体有厚度。','顺着线缆找到厚实的圆角感应头。','sensor',363,'400–401');
add('sensor-cover','口内传感器隔离套','Digital sensor barrier sleeve','传感器保护套 一次性屏障套 套袋','封闭端 侧封边 长套口',
 '覆盖传感器及部分线缆。隔离套与接收器分开辨认。','封闭端较宽，容纳感应头。','薄膜延伸成长套，开口与短小的磷光板袋不同。','找能包住一段线缆的长薄套。','sensor',363,'400–401');
add('psp-plate','光激励荧光板','Photostimulable phosphor plate','PSP IP板 影像板 磷光板 成像板 存储磷光板 数字牙片','薄板边缘 成像面 方向标记',
 '记录潜影，配合专用扫描仪读取。图示为口内成像板。','无引线，板身很薄，四角圆钝。','一角有示意标记，颜色与标记按产品而异。','找没有线缆和包装封口的薄板。','psp',367);
add('plate-envelope','磷光板遮光保护袋','Light-protective plate envelope','PSP 避光袋 屏障袋 卫生护套 成像板保护套','封口条 袋体 挡条',
 '容纳单张磷光板并提供遮光和隔离。示例带有挡条。','尺寸贴近成像板，沿边有压封线。','开口处有封口条，另一侧有凸起的挡条。','找带短封口和挡条的扁袋。','cover');
add('plate-scanner','磷光板扫描仪','Imaging plate scanner','PSP 读板机 扫描器 数字牙片','进板槽 显示窗 出板托盘',
 '读取磷光板上的影像信息。','台式机壳前方有狭长的进板槽。','槽上方是显示窗，下方有接板托盘。','找进板口和下方伸出的托盘。','psp',367);
add('film-packet','口内牙科胶片包','Intraoral dental film packet','牙片包 传统胶片 根尖片 银盐胶片 铅箔','黑纸 胶片 外包装',
 '传统口内摄影的感光材料。模型把包装层错开，便于辨认结构。','外层为扁平包装，内有黑纸、胶片和铅箔。','各层合计一项，图中为分层示意。','找粉白外包装和露出的多层薄片。',null,'342、344','382–383');
area='持片与对准';
add('xcp-front','前牙根尖片定位器','Anterior periapical holder','XCP 平行投照 前牙持片器 前牙夹 蓝环 平行法','竖向接收器 咬块 瞄准环',
 '定位前牙根尖片的影像接收器。示例按 Rinn XCP 构型绘制。','接收器长边竖置，窄咬块连接下方折臂。','本组以前牙蓝环表示，需结合夹持方向辨认。','透过圆环找竖向的接收器。','xcp',364,403);
add('xcp-back','后牙根尖片定位器','Posterior periapical holder','XCP 平行投照 后牙持片器 后牙夹 黄环 平行法','横向接收器 咬块 瞄准环',
 '定位后牙根尖片的影像接收器。图中接收器与支架按一套计。','接收器长边横置，咬块向侧方延伸。','本组后牙示例用黄环，其他系统配色可不同。','找横向夹持的接收器和侧向折臂。','xcp',364,403);
add('xcp-endo','根管治疗用持片器','Endodontic radiograph holder','XCP Endo 根尖片 根管锉 绿环 根测片 测长片','让位缺口 夹持部 瞄准环',
 '根管治疗期间辅助定位接收器，咬块中央为器械留出空间。','咬块呈叉形，中央有明显空隙。','此款配绿色瞄准环，重点看让位结构。','找咬块间留出的开口。','endo',364,403);
add('film-grip','双头胶片夹','Double-ended periapical film holder','EeZee-Grip Snap-A-Ray 根尖片 胶片夹 持片钳','窄夹口 枢轴 宽夹口',
 '夹持口内胶片，两个工作端适应不同的夹持方向。','长柄两端各有夹持面，中段有枢轴。','两端宽度和方向不同，没有外置瞄准环。','找两头都有夹口的长柄。',null,347,386);
add('aim-ring','持片器瞄准环','Aiming ring','XCP 定位环 导向环 对准环 平行法','导杆孔 环体 中央开口',
 '给定位筒提供对准参照。图示为前牙定位器上的独立环件。','中央是大面积通孔，环本身很薄。','环缘下方有供指示杆穿入的小座。','在圆环边缘找小型导杆座。','xcp',364,403,'组装');
add('aim-arm','持片器指示杆','Indicator arm','XCP 指示臂 定位杆 金属导杆 平行法','双插脚 折弯处 直杆',
 '连接咬块与瞄准环，使两者保持相对位置。','直段细长，近咬块端折弯。','末端可见两个相邻的插脚。','找带小插脚的折弯金属杆。','xcp',364,403,'组装');
area='CBCT 成像';
add('cbct-unit','口腔锥形束 CT 机','Dental cone-beam CT unit','口腔颌面锥形束计算机体层摄影 CBCT 锥束CT 口腔CT 三维影像机','旋转臂 定位架 升降立柱',
 '采集口腔颌面部三维影像。图示为立柱式设计，另有坐式等机型。','上方旋转臂两端悬有相对的射线源与探测器。','下方定位组件伸向两端之间，后方立柱承担支撑。','看上方两端相对的组件和下方的头位架。','frame',366,409);
add('cbct-column','CBCT 升降立柱','Vertical unit column','立柱 升降柱 垂直导轨 支撑柱','导轨 滑座 底座',
 '支撑主机，供上部机架沿垂直方向移动。','竖长柱体带纵向导轨。','滑座包在柱外，底部与宽基座连接。','找贯穿柱体的长导轨。','frame',null,null,'整机');
add('cbct-rotor','CBCT 旋转臂','Rotating gantry arm','旋臂 旋转机架 扫描臂 C臂','中心转轴 横梁 端部安装座',
 '连接射线源和探测器，围绕检查区域旋转。图示抽出臂体单独观察。','横梁中段有圆形回转连接部。','两端向下延伸，各留一个安装座。','找中心有转轴、两端带安装座的横梁。','frame',null,null,'整机');
add('cbct-source','CBCT 射线源组件','CBCT X-ray source assembly','X射线管 球管 X线发生器 源端','出线窗 管套 吊接部',
 '在旋转臂一端产生 X 线，与探测器相对。','壳体较厚，向内的一面开有较小的出线窗。','上方连接旋转臂，正对另一端的大面积接收面。','找厚壳上的小窗口。','frame',null,null,'整机');
add('cbct-panel','CBCT 平板探测器','CBCT flat-panel detector','三维数字探测器 面阵探测器 FPD 数字传感器 接收器','接收面 边框 吊接部',
 '接收穿过被照区域的 X 线，形成投影数据。图示为平板式。','内侧接收面宽而平整，周边有窄框。','与对面的射线源相比，壳体较薄。','找内侧接近整面大小的矩形接收区。','frame',null,null,'整机');
add('cbct-workstation','CBCT 影像工作站','CBCT imaging workstation','采集工作站 三维重建 阅片显示器 影像电脑','多视窗显示器 键盘 主机',
 '承载采集与影像显示软件。屏幕为虚构的几何示意，不含病例。','显示器分为多个图像窗格。','下方为键盘，旁边另有主机。','找一个屏幕分成多个视窗的电脑。','frame',366,409);
area='头位支撑';
add('cbct-rest','头颏定位架','Head and chin rest assembly','CBCT 头颅定位装置 头托 头颏固定架','双侧颞托 颏托区 扶手',
 '组合支撑和定位附件。图示为带双侧颞托和下方扶手的构型。','两侧颞托高于中部颏托区。','下方另有患者手握的扶手。','找同时带头侧支撑与下方扶手的组合架。','head',null,null,'整机');
add('temple-pads','双侧颞托','Temple supports','CBCT 太阳穴支撑 头夹 头部固定夹 颞部固定器','接触垫 支杆 调节座',
 '从两侧辅助稳定头位。左右两支合计一项。','两支细臂向上，顶端软垫相向。','下端各接在横向调节座上。','找两块相对的小软垫。','head',null,null,'支架');
add('chin-rest','颏托','Chin rest','CBCT 下巴托 下颌托 颏部支撑','承托凹面 托缘 插接部',
 '辅助支撑颏部。不同机型和采集项目的托件形状不同。','上方为宽而浅的弧形承托面。','下方是较短的插接部，顶面没有切牙挡。','找中央下凹、两边翘起的宽托面。','head',null,null,'支架');
add('patient-grips','患者扶手','Patient hand grips','CBCT 把手 握把 手柄','握持段 弯接段 安装端',
 '供受检者握持，图中两只扶手合计一项。','一对扶手从支架向下伸，末端向内弯折。','粗握把外有防滑包覆层，没有头侧软垫。','找成对的下垂式握柄。','head',null,null,'支架');
add('temple-knob','颞托调节旋钮','Temple support adjustment knob','CBCT 调节轮 颞托间距 旋钮','防滑纹 轮面 旋轴',
 '调节支架两侧颞托间距。','圆周有密集防滑棱，便于旋拧。','后方是短轴，正面有方向示意。','找轮缘带连续竖棱的圆形部件。','pad',null,null,'支架');
add('position-pad','机身定位面板','Patient positioning panel','CBCT 升降键 定位控制台 位置控制面板','升降键 状态灯 面板边框',
 '位于定位架旁，用于机身位置调节及状态提示。','上下箭头键成对排列。','旁边是状态灯，面板没有影像显示大屏。','在窄面板上找一对方向相反的箭头。','pad',null,null,'支架');
area='咬合与控制';
add('bite-post','三维咬块支座','3D bite block support','CBCT 咬块架 支杆 咬合支架','插座 立杆 基座',
 '把适配的三维咬块连接到定位装置上。','上方是容纳咬块的插座，中央留有凹槽。','下方有独立立杆和安装基座。','找顶端开槽、下方有底座的立杆。','bite',null,null,'支架');
add('bite-standard','常规三维咬块','Standard 3D bite block','CBCT 常规咬合块 咬合棒 定位咬块','切牙挡 咬合台 插接柱',
 '作为牙列定位的参考。此例咬合台沿支座中线伸出。','窄台上有横向切牙挡。','从上方看，台面与连接柱大致居中。','俯视咬合台与连接柱是否居中。','bite',null,null,'支架');
add('bite-offset','第三磨牙偏置咬块','Third molar offset 3D bite block','CBCT 智齿偏心咬块 偏移咬合块 偏置咬合块','切牙挡 偏移臂 插接柱',
 '部分机型用于第三磨牙区域定位。实际适配范围依设备而定。','切牙挡与插接柱错开。','从上方能看见横向偏移的连接臂。','找咬合台到插接柱之间的横向折段。','bite',null,null,'支架');
add('bite-sheath','三维咬块隔离套','Single-use 3D bite block sheath','CBCT 咬块保护套 咬合块套 一次性咬套','封口端 套身 套口',
 '覆盖指定的三维咬块。示例为短小的薄膜套。','一头封闭，一头可见敞口。','套身短而宽，没有传感器长套的线缆延伸段。','找宽口、短身、另一端封闭的软套。','bite');
add('emergency-stop','紧急停止按钮','Emergency stop button','CBCT 急停钮 急停开关 停机按钮','蘑菇头 底圈 固定座',
 '设备的紧急停止控制件。位置与复位方式须以设备说明为准。','大头突出机身，头部比颈部宽。','本例采用红色蘑菇头和黄色底圈，不能只凭配色判断。','找突出底座的宽大蘑菇头。','frame',null,null,'整机');
add('exposure-remote','X 线曝光遥控器','X-ray exposure remote control','CBCT 曝光开关 曝光手闸 曝光手柄 遥控按钮','曝光键 手柄 连接线',
 '供操作者远程控制影像采集。图示为有线式手控器。','手柄上端有突出的按键。','底端接螺旋线，和固定于机身的急停钮不同。','找末端连螺旋线的单键手柄。','remote');
area='防护与警示';
add('thyroid-collar','大领铅橡胶颈套','Thyroid collar with extended bib','铅围脖 甲状腺防护围领 防护颈套 铅领','环颈带 前垂片 搭扣',
 '颈部防护用品示例。实际选用须核对当地规范和检查要求。','上方围带弯成开口环形，下方有宽大的前垂片。','后部有可重叠的搭扣，整体比躯干围裙短。','沿着开口颈带找短而宽的前垂片。','shield');
add('dental-apron','铅橡胶防护围裙','Protective apron','牙科防护衣 铅衣 铅围裙 防护铅裙','领口 肩带 裙身',
 '覆盖躯干部位的防护用品示例。与颈套按不同外形辨认。','两侧肩带围出较深的领口。','宽阔的裙身向下延展，周边有包边。','找两条肩带下方的长裙身。','shield',352,389);
add('shield-cap','铅橡胶防护帽','Protective cap','铅帽 防护帽子 头部防护','帽顶 帽围 调节带',
 '头部防护用品示例。是否适用取决于具体检查与防护要求。','帽顶封闭，下方为椭圆形开口。','帽围有包边和短调节带，没有向下延伸的裙片。','找上方封闭、下方开口的穹顶。','shield');
add('dose-badge','胸牌式个人剂量计','Personal dosimeter badge','辐射监测装置 剂量牌 个人剂量监测 职业照射','佩戴夹 探测盒 编号区',
 '供工作人员进行个人剂量监测，不能起到屏蔽作用。','小型盒体上方有佩戴夹。','面板带识别区，封装形式随监测系统而异。','找带夹子与编号区的随身小盒。',null,353,'390–391');
add('radiation-sign','电离辐射警告标志','Ionizing radiation warning sign','三叶标识 放射警示牌 辐射警示标识','三叶图形 警示底板 边框',
 '提示场所存在电离辐射相关风险。图中仅示意标志图形。','中心圆点外侧有三个扇形叶片。','标牌平薄，图形固定，不能显示设备是否正在工作。','找三个扇形围绕圆心的符号。','warning');
add('room-lamp','机房工作状态指示灯','X-ray room status light','机房门灯 警示灯 工作中指示灯 灯箱','透光灯罩 灯箱 安装背板',
 '显示机房工作状态。模型简化了警示文字，仅用于外观辨认。','长方形灯箱向前突出，背面有安装板。','正面为透光灯罩，区别于固定警告标牌。','找有透光罩和背板的长条灯箱。','warning');
function pair(a,b,label,difference){
  suggestions.push([a,b,label]);
  for(const [id,other] of [[a,b],[b,a]])Object.assign(items.find(v=>v.id===id),{pair:other,difference});
}
pair('xcp-front','xcp-back','前牙与后牙定位器','同看接收器的方向和咬块的走向。前牙示例竖放，后牙示例横放。蓝、黄配色仅对应图示系统。');
pair('rv-sensor','psp-plate','数字传感器与磷光板','有线传感器的厚壳连着护线套和电缆。磷光板薄且无线，配合读板机使用。不能单凭有无线缆判断所有产品。');
pair('cbct-source','cbct-panel','射线源与探测器','沿旋转臂看两端。厚的一端开小出线窗，对面薄的一端是宽大的平面接收区。');
pair('bite-standard','bite-offset','常规与偏置咬块','看切牙挡与插接柱的位置。常规款沿中线伸出，偏置款多出一段横向连接臂。');
pair('round-pid','rect-collimator','定位筒与限束器','看内孔。图中圆形定位筒是长筒，矩形限束器是加装在前端的开孔件，外圈形状容易误导。');
pair('intraoral-unit','cbct-unit','口内机与 CBCT','口内机有伸出的折臂和单个管头。立柱式 CBCT 的旋转臂两端悬着相对的组件。');
pair('xray-arm','cbct-rotor','折叠臂与旋转臂','折叠臂两段由肘关节相连，旋转臂有中央转轴与两端相向的挂载位置。');
pair('xray-head','xray-timer','管头与控制器','管头上有供定位筒连接的圆口。控制器正面有显示窗与成组的按键。');
pair('sensor-cover','bite-sheath','两种隔离套','传感器长套可覆盖一段线缆，图示咬块套短而宽。选择用品须核对包装和适配说明。');
pair('plate-envelope','film-packet','磷光板袋与胶片包','图示保护袋有封口条和挡条。传统胶片包的分层图显示黑纸、胶片及铅箔。');
pair('plate-scanner','cbct-workstation','扫描仪与工作站','读板机有进板口和托盘。采集工作站有主机、显示器和键盘。');
pair('xcp-endo','film-grip','根管持片器与双头夹','根管款有瞄准环和带让位口的咬块。双头夹两端均可夹持，中央有转轴。');
pair('aim-ring','aim-arm','瞄准环与指示杆','环缘底部有导杆座。金属杆一端折弯，另一端可穿入导杆座。');
pair('cbct-column','cbct-rest','立柱与定位架','立柱沿上下方向延伸。定位架从立柱向外伸出，集中安装头位支撑附件。');
pair('temple-pads','patient-grips','颞托与患者扶手','颞托向上伸，顶端有相对的小垫。扶手向下伸，握持段较长。');
pair('chin-rest','bite-post','颏托与咬块支座','颏托的弧面宽而浅。咬块支座较窄，顶部有安装咬块的插座。');
pair('temple-knob','position-pad','间距旋钮与定位面板','旋钮外缘带防滑纹。面板上成对排列的箭头便于辨认升降键。');
pair('emergency-stop','exposure-remote','急停按钮与曝光手闸','急停按钮固定在机身上，帽大颈细。曝光遥控器另有手柄和连接线。');
pair('thyroid-collar','dental-apron','大领颈套与防护围裙','颈套是环颈带接短垂片，围裙有肩带和长裙身。用品是否适用须核对当地规范和实际检查要求。');
pair('shield-cap','dose-badge','防护用品与个人监测','防护帽有帽顶和环形帽围。个人剂量计是监测装置，图示带有佩戴夹和编号区。');
pair('radiation-sign','room-lamp','警告标志与状态灯','固定标志用三叶图形提示辐射风险，机房状态灯则有透光罩和灯箱。');
ATLAS.push({id:'imaging',name:'口腔影像科器械',unit:'件',model:'Imaging',detail:'局部',quizPrompt:'图中是哪件影像设备、部件或用品？',items,suggestions,sources});
})();
