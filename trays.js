/* Original schematic drawings and tray lessons. Names are keyed separately
   from answer positions, so review and scoring never depend on a slot number. */
(() => {
'use strict';
const items={
  cord:['排龈线','线体绕在带盖的小瓶内，拉出的线呈较粗的编织状。','Gingival retraction cord'],
  floss:['牙线','细线从小盒中拉出，线体光滑，绕成松散的环。','Dental floss'],
  burs:['车针架及车针','带孔的圆盘上插着多支短车针。放大可比较工作头的形状。','Burs in a bur block','bur-cylinder'],
  mirror:['口镜','圆形镜面带金属边框，通过细颈与长柄连接。','Mouth mirror'],
  explorer:['探针','细颈末端像小钩，越往尖端越细。','Explorer'],
  cotton:['棉用镊','两片弹性镊臂在尾端相连，前端同步弯折，夹尖相对。也称棉花镊、棉镊。','Cotton forceps'],
  spoon:['匙形挖器','工作端内凹，像小匙，末端呈圆弧。也称挖匙。','Spoon excavator'],
  curette:['刮治器','细颈有多处转折，末端是窄而弯的刃，刃尖圆钝。图谱称刮匙。','Curette'],
  pack:['排龈器','弯颈末端是一小片扁平的压线端。注意与刮治器的弧形刃区分。','Cord packer','cord-packer'],
  woodson:['Woodson 充填器','图示两端形态不同，一端像短小的扁铲，另一端是短而平的充填头。','Woodson instrument'],
  scissors:['冠桥剪','两只大指环连接长柄，关节前是一对很短的剪刃。','Crown and bridge scissors','crown-scissors'],
  spatula:['水门汀调拌刀','图示为柔性调拌刀，扁而薄的长刃与柄大致同轴，刃面比充填器宽。','Flexible cement spatula','cement-spatula'],
  paper:['咬合纸夹及咬合纸','细长夹臂从握柄一侧折出，夹持一条深色咬合纸。','Articulating paper and holder','paper-holder'],
  temp:['临时冠移除钳','注意钳头的宽夹垫和向两侧分开的弧形长柄。','Provisional crown-removing forceps','temp-forceps'],
  syringe:['回吸式麻醉注射器','金属筒身侧面有长窗，后端有推杆和大的拇指环。又称回抽式注射器。','Aspirating syringe'],
  water:['三用枪头','细长金属管在前端弯折，尾端有连接凹槽。也叫气水枪头。','Air/water syringe tip'],
  hve:['强吸管头','管径明显比三用枪头大，前端为宽大的斜切开口。','High-volume evacuation tip'],
  stick:['木质咬合棒','细长木棒两端圆钝，表面有纵向木纹。','Wooden bite stick'],
  rolls:['棉卷','几根短而粗的白色圆柱并排放置，端面可见卷层。','Cotton rolls'],
  trial:['试戴冠取出器（上颌型）','钳头顺着柄轴伸出，末端有衬垫，关节后方有一枚横向调节螺钉。','Maxillary trial crown remover','trial-remover']
};
const sets={
  prep:{name:'冠桥预备',top:['cord','floss','burs'],tools:['mirror','explorer','cotton','spoon','curette','pack','woodson','scissors','spatula','paper','temp','syringe','water','hve']},
  cement:{name:'冠桥粘接',top:['burs','rolls','floss'],tools:['mirror','explorer','cotton','spoon','curette','woodson','spatula','stick','paper','temp','trial','water','hve']}
};
const steel='url(#steel)',ivory='url(#ivory)',ink='#314258';
const defs=`<svg class="metal-defs" width="0" height="0" aria-hidden="true"><defs>
 <linearGradient id="steel"><stop stop-color="#465c72"/><stop offset=".13" stop-color="#9cabb9"/><stop offset=".32" stop-color="#fcfdff"/><stop offset=".52" stop-color="#c0cdd7"/><stop offset=".72" stop-color="#8395a9"/><stop offset=".89" stop-color="#4b6073"/><stop offset="1" stop-color="#a9b6c0"/></linearGradient>
 <linearGradient id="ivory"><stop stop-color="#bdcbd3"/><stop offset=".28" stop-color="#fff"/><stop offset=".62" stop-color="#fcfdfb"/><stop offset="1" stop-color="#c2d0d4"/></linearGradient>
 <linearGradient id="glass" x2=".4" y2="1"><stop stop-color="#7595a9"/><stop offset=".39" stop-color="#f7ffff"/><stop offset=".4" stop-color="#dbeaf2"/><stop offset=".95" stop-color="#afc9d7"/></linearGradient>
 <linearGradient id="oak"><stop stop-color="#ba8b50"/><stop offset=".28" stop-color="#ffe0ac"/><stop offset=".83" stop-color="#e4bc81"/><stop offset="1" stop-color="#c5985f"/></linearGradient>
 <pattern id="texture" patternUnits="userSpaceOnUse" width="4" height="4"><path fill="none" stroke="#384c5f" stroke-width=".56" d="M0 0L4 4M0 4L4 0"/></pattern>
 </defs></svg>`;
const times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const rect=(x,y,w,h,f=steel,r=1)=>
 `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const oval=(x,y,w,h,f=steel,s='#4a6072',sw=.65)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
const path=(d,f=steel,s='#445569',sw=.75)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
const line=(d,s=ink,w=1)=>path(d,'none',s,w);
const metal=(d,w)=>line(d,'#40566a',w)+line(d,'#b4c4d2',w*.68)+line(d,'#f2f7fb',w*.24);
const knurl=(x,y,w,h)=>rect(x,y,w,h)+rect(x,y,w,h,'url(#texture)');
const flip=s=>`<g transform="translate(56 0) scale(-1 1)">${s}</g>`;
const symmetric=s=>s+flip(s);
const joint=y=>oval(28,y,7,7)+oval(28,y,3.75,3.75,'#d1dbe1')+line('M26 '+(y+1.3)+'l4 -2.6');
const handle=(both=true)=>rect(22,55,12,both?118:161,steel,4)+knurl(22.4,64,11.2,34)+knurl(22.4,both?130:176,11.2,33)+times(3,i=>rect(22,101+i*4,12,1.26,ink))+rect(24,49,8,11)+(both?rect(24,169,8,10):'');
const ends=(a,b=a)=>handle()+a+'<g transform="translate(56 228) rotate(180)">'+b+'</g>';
const graphics={
 cord:rect(17,20,40,40,'#e1edf0',8)+rect(17,30,40,21,'#108586',2)+rect(20,8,34,15,'#196066',3)+times(7,i=>rect(23+i*4,9,1,12,'#4aa8a7'))+oval(37,41,7,7,'#b4f0dd')+line('M51 11C91 4 57 63 91 53','#205955',4)+line('M51 11C91 4 57 63 91 53','#79dfc5',1.4),
 floss:rect(9,18,43,39,ivory,10)+rect(9,24,43,5,'#3b9dbd')+oval(31,41,10,10,'#d5edf6','#7ba7b8')+line('M15 31h31','#a4b7bf')+['#8199a4','#fff'].map((c,i)=>line('M41 19 C68 -5 99 29 70 43 S58 13 84 35 S65 71 72 49 Q76 38 96 44',c,i?2.25:3.9)).join(''),
 burs:oval(50,41,38,21,'#426585')+oval(50,36,38,21,'#6794ad')+oval(50,32,38,20,'#badcea')+times(8,i=>{
   const x=21+(i%4)*19+(i<4?2:0),y=i<4?30:44;
   return oval(x,y,4,2.5,ink)+rect(x-1.5,y-14,3,14)+rect(x-1.75,y-11,3.5,2,i%2?'#ce5b53':'#127498')+(i%3===1?oval(x,y-17,3.56,3.56):rect(x-2.45,y-23,4.9,10,'#77858d',i%2?1:2.45));
 }),
 rolls:times(3,i=>`<g transform="translate(${18+22*i} 12) rotate(-9)">`+rect(0,0,19,43,ivory,4)+oval(9.5,3,9.5,3.65,'#fff','#9eb3be')+oval(9.5,2.8,6,2.4,'none','#b1bdc9')+oval(9.5,3,2,1,'#d2dae1','#bdc9d1')+'</g>'),
 mirror:handle(false)+rect(25,33,6,18)+oval(28,23,19,19,steel)+oval(28,23,16.3,16.3,'url(#glass)'),
 explorer:ends(path('M25 52L28 21C31 4 6 5 11 24C11 8 28 10 25 22L31 52Z'),path('M25 52L27 22L13 8L30 20L31 52Z')),
 cotton:symmetric(path('M28 212Q26 215 24 206L15 51L25 19L27 10L27 22L20 54L28 188Z'))+rect(22.6,126,10.8,88,steel,3)+knurl(22.6,130,10.8,62)+line('M28 134V200',ink,.75),
 spoon:ends(metal('M28 52V36L15 22L20 13',4.5)+oval(21,13,5.1,7)+oval(21,13,3.35,5.5,'#738599')+line('M20 16Q24 16 24 10','white'),metal('M28 52V28L16 19L24 12',4.5)+oval(24,11,3.7,5,'#cbd6dc')),
 curette:ends(metal('M28 52L25 36L35 25L26 11',3.6)+path('M27 13Q22 4 13 10Q16 15 27 13','#798c9e'),metal('M28 52L28 34L12 23L20 14',3.7)+path('M18 15Q25 4 33 10Q31 14 18 15')),
 pack:ends(metal('M28 52L28 26L13 14',4)+path('M16 17L7 14L9 8L18 12Z'),metal('M28 52V27L15 19',4)+path('M16 22L6 19V13L17 16Z')),
 woodson:ends(metal('M28 52V37L18 28',5)+path('M16 31L14 11Q19 6 25 10L21 31Z'),metal('M28 52V29L15 19',4)+rect(10,13,7,11,steel,1)),
 scissors:symmetric(path('M26 58L19 12L31 56L26 79L17 173H11L20 75Z')+oval(15.8,190,10.9,18,'none','#41566b',5)+oval(15.8,190,10.9,18,'none',steel,3.85))+joint(58),
 spatula:path('M25 90L20 20Q20 14 28 14Q36 14 36 20L31 90Z')+rect(23,83,10,24)+rect(21,100,14,112,steel,4)+knurl(21,110,14,45)+knurl(21,177,14,25),
 paper:rect(18,8,27,89,'#263244',2)+line('M40 10L40 95','#4b566b',2)+path('M18 8V97H31V110H24V102H14V8Z')+rect(22,106,11,103,steel,3)+knurl(22,126,11,44),
 temp:symmetric(path('M29 69C24 118 0 159 13 211C-10 172 19 109 22 68L14 35Q12 22 24 24L24 31Q18 30 20 36L32 61Z')+rect(14,16,9,22)+rect(19,14,6,23,ink,2))+joint(65),
 trial:symmetric(path('M23 24Q17 50 31 55L27 67Q9 51 16 20Z')+rect(9,19,14,3,ink)+rect(9,29,14,3,ink)+rect(16,17,6,18)+rect(20,15,5,22,ink))+metal('M21 85H51',4)+knurl(46,78,6,14)+path('M24 62C19 93 7 173 12 202Q16 212 20 201C16 172 26 98 30 61Z')+path('M27 61L30 143L30 201Q35 211 39 201L34 61Z')+knurl(30,130,9,66)+joint(62),
 syringe:rect(24,9,8,22)+rect(20,22,16,12)+rect(18,32,20,99,steel,4)+rect(22.5,40,11,77,'#506573',4)+rect(24.5,43,6,68,'#abd4e7',3)+rect(24,104,8,11,ink)+path('M6 139Q28 126 50 139L50 133Q28 118 6 133Z')+rect(23,133,10,13)+rect(25,146,6,36)+rect(18,169,20,10)+oval(28,196,17.8,18,'none','#465a69',6)+oval(28,196,17.8,18,'none',steel,4.8),
 water:metal('M10 17L32 52V202',9.4)+oval(10,17,4.7,2.53,'#72828e')+rect(27.5,185,9,18)+times(3,i=>rect(27.5,188+i*5,9,1.7,ink)),
 hve:rect(15,39,26,166,ivory,4)+path('M15 40V18L41 44V65H15Z',ivory,'none')+'<ellipse cx="28" cy="31" rx="18.75" ry="6.3" transform="rotate(45 28 31)" fill="#83959e" stroke="white" stroke-width="3"/>'+rect(15,187,26,4,'#e1e9ea')+oval(28,204,12.6,2,'#fff','#9aafc4'),
 stick:rect(21,18,14,190,'url(#oak)',6)+line('M25 27Q24 81 26 112M31 55L29 158M24 137L25 181','#b18851',.81)
};
// Working ends on these trays are orthographic views of the atlas models.
// Slots that are shared with the crown setups reuse their original artwork.
const upright=['separator-pliers','ortho-scaler','mathieu','bite-stick','band-remover','anterior-tweezer','posterior-tweezer','ligature-director','coon','bird-beak','arch-bender','distal-cutter','howe','ligature-cutter','lip-retractor'];
const flat=['elastic-separator','spring-separator','bracket-card','molar-band','archwire','elastic-tie','wire-tie'];
const sheet='ortho-tray.webp';
const sheetTop=Math.ceil(upright.length/5)*760;
const sheetHeight=sheetTop+Math.ceil(flat.length/3)*300;
const ortho=ATLAS.find(g=>g.id==='ortho');
for(const k of [...upright,...flat]){
  const v=ortho.items.find(x=>x.id===k);
  items[k]=[v.name,v.points.join(''),v.en,k];
}
Object.assign(items,{
  saliva:['弱吸管','细长管身末端带有多孔吸头，比强吸管轻细。','Saliva ejector'],
  paste:['抛光膏','图示为小杯装抛光膏，圆杯内为膏状材料。','Polishing paste'],
  prophy:['抛光弯机头及抛光杯','短机头向一侧折出，前端带杯形的橡胶头。','Prophy angle with polishing cup'],
  brush:['微型涂药刷','细长塑料刷柄一端收细，末端有一小团短绒毛。也称小毛刷。','Microbrush'],
  universal:['通用刮治器','双头细颈有转折，刃部较窄，两端都有圆钝的弯刃。','Universal curette']
});
graphics.saliva=rect(23,25,10,180,ivory,4)+rect(20,12,16,31,'#346c97',6)+times(3,i=>rect(22+i*4.5,16,2.6,16,'#dbeaf9',1))+rect(22,37,12,4,'#5084af');
graphics.brush=rect(23,64,9,147,'#9584cf',4)+line('M27.5 72V37L21 20','#9685ce',4)+oval(20,16,4,8,'#fcfafb','#9379ab')+times(9,i=>line('M16 '+(10+i*1.42)+'h8','#d4cde4',.7));
graphics.universal=ends(metal('M28 52V36L35 26L25 15',4)+path('M26 16Q17 15 13 7Q18 9 26 11Z'),metal('M28 52V26L17 17',4)+path('M17 18Q24 8 32 9Q27 14 18 21Z'));
graphics.paste=path('M20 22L27 46Q50 66 73 46L80 22Z',ivory,'#8197a8')+oval(50,22,31,15,ivory)+oval(50,22,26,12,'#d9af8f')+line('M36 22q11 -9 25 -3Q46 16 50 23Q59 24 58 21','#faead9',2);
graphics.prophy=rect(17,9,71,21,'#5394c1',6)+rect(17,12,19,33,'#4b8fb5',5)+rect(20,40,13,6)+path('M20 45L12 60H41L33 45Z','#b28cbb','#7f678a')+oval(26.5,59,14.6,4,'#836b97','#c6adcd',2.3)+times(5,i=>rect(53+5*i,11,1.5,17,'#89bdd8'));
const basic=['mirror','explorer','cotton','ortho-scaler'];
Object.assign(sets,{
  separate:{name:'正畸分牙',top:['elastic-separator','spring-separator','floss'],tools:[...basic,'separator-pliers','mathieu','water','saliva','hve']},
  bond:{name:'托槽粘接',top:['bracket-card','molar-band','paste','prophy'],tools:[...basic,'bite-stick','band-remover','anterior-tweezer','posterior-tweezer','spatula','saliva','hve','brush','lip-retractor','water']},
  tie:{name:'弓丝结扎',top:['archwire','elastic-tie','wire-tie'],tools:[...basic,'ligature-director','mathieu','coon','bird-beak','arch-bender','distal-cutter','howe','ligature-cutter']},
  debond:{name:'带环托槽拆除',top:[],tools:[...basic,'band-remover','bird-beak','universal','saliva','hve','water']}
});
const implant=ATLAS.find(g=>g.id==='implant');
const restoration=ATLAS.find(g=>g.id==='prostho')?.items.filter(v=>v.tray==='restoration')||[];
const illustrated=[...(implant?.items||[]),...restoration];
const modelIds=illustrated.map(v=>v.id);
for(const v of illustrated)items[v.id]=[v.name,v.points.join(''),v.en,v.id];
const implantSheet='implant-tray.webp?v=7';
const implantSets={
  site:{name:'种植窝预备',top:['implant-kit','implant-motor','surgical-guide','drill-stop'],
    tools:['implant-handpiece','drill-extender','round-drill','needle-drill','pilot-drill','tapered-drill','profile-drill','bone-tap','align-pin','depth-gauge']},
  placement:{name:'植入与愈合',top:['distance-indicator','implant-body','cover-screw','healing-abutment'],
    tools:['implant-handpiece','implant-driver','ratchet-adapter','hex-driver','ratchet','torque-wrench']},
  transfer:{name:'修复与维护',top:['straight-abutment','angled-abutment','abutment-screw','scanbody'],
    tools:['healing-abutment','open-transfer','closed-transfer','implant-analog','hex-driver','torque-wrench','implant-probe','implant-scaler']},
  augmentation:{name:'骨与软组织',top:['surgical-guide','titanium-mesh'],
    tools:['round-drill','pineapple-bur','tissue-punch','profile-drill','cortical-perforator','pilot-drill']},
  crestal:{name:'上颌窦内提升',top:['drill-stop','hydraulic-lifter','lift-tube','lift-connector'],
    tools:['crestal-guide','pilot-drill','crestal-drill','sinus-gauge','membrane-lifter','bone-funnel','bone-condenser','bone-spreader','sinus-osteotome','bone-mallet']},
  lateral:{name:'上颌窦外提升',top:['dome-drill','core-drill','side-cutter','drill-stop'],
    tools:['bone-separator','sinus-elevator','oblique-elevator','recurved-elevator','graft-applicator','bone-condenser']}
};
Object.assign(sets,implantSets);
sets.restoration={name:'修复器械辨认',top:['thickness-gauge','plaster-shears'],
  tools:['splitter-straight','splitter-angled','post-drill','peeso','gates','onegloss']};
// Source of truth for both the WebP sheet generator and on-screen crops.
const landscape=['implant-kit','implant-motor','surgical-guide','distance-indicator','titanium-mesh','lift-tube','hydraulic-lifter','lift-connector','thickness-gauge','plaster-shears'];
const compactIds=new Set([...Object.values(implantSets),sets.restoration].flatMap(set=>set.top));
const cellHeight=k=>landscape.includes(k)?236:compactIds.has(k)?300:510;
const restorationSources=`<p>按测量、拆冠、桩道预备、抛光与模型修整等辨认主题自编。每件计一题，矽离子抛光头用杯形示例出题，倒锥形可在图鉴中切换。</p>
  <p>G 钻对应 Boyd《口腔器械图谱》中译第 5 版第 158 页和英文第 6 版 PDF 第 197 页。其余器械参考厂商图解，详见各自的三维模型。此盘用于辨认，不代表同一次治疗的备物清单。</p>`;
const implantSources=`<p>参考 Boyd《口腔器械图谱》中译第 5 版第 52、183、262、293–294 页和英文第 6 版 PDF 第 85–86、219、299–300、333–335 页，并对照 Straumann 器械与组件资料。各件的参考资料见三维图鉴。</p>
  <p>上颌窦提升工具包参考 Hiossen 器械目录第 90–95 页（CAS、LAS）和 devemed Mazor 手用器械图册第 6–9 页。内提升按嵴顶入路分组，外提升按侧壁入路分组。剥离器按工作端形态命名，各型号、配件与厂家原装配置有所区别。</p>
  <p>六盘按辨认主题自编，共 56 件、68 题。相同用途的不同规格合并辨认，先导钻和限深环等通用器械沿用图鉴示意。器械位置、大小和色环仅作示意。请勿按练习盘准备临床器械、判断操作顺序或选择匹配组件。</p>`;
// Composite practice has one question per instrument. Each page owns its
// positions. The two textbook trays below keep their shared instruments.
const traySet=(name,top,tools)=>({name,top:top?top.split(' '):[],tools:tools.split(' ')});
const endoPages=[
  traySet('橡皮障隔离','dam-sheet dam-template dam-frame dam-clamp dental-floss',
    'dam-punch dam-forceps beavertail endo-shears'),
  traySet('检查与开髓','pulp-tester bur-block',
    'oral-mirror endo-explorer endo-lock endo-spoon access-round endo-z broach aspirator air-tip suction-tip'),
  traySet('测长与预备','endo-ruler file-stop file-stand apex-locator',
    'k-file h-file k-reamer rotary-file endo-motor gates irrigator'),
  traySet('干燥与充填','paper-point gutta-point gutta-gun',
    'spreader plugger glick lentulo heat-pen woodson-fill')
];
const endoSets={
  rootcanal:{name:'根管全套',pages:endoPages},
  dam:traySet('橡皮障','dam-sheet dam-template dam-frame dam-clamp dental-floss',
    'dam-punch dam-forceps beavertail endo-shears'),
  access:traySet('开髓辨认','endo-ruler paper-point bur-block',
    'oral-mirror endo-explorer endo-lock endo-spoon glick woodson-fill irrigator endo-shears broach k-file aspirator air-tip suction-tip'),
  shaping:traySet('测长预备','endo-ruler file-stop file-stand apex-locator',
    'access-round endo-z broach k-file h-file k-reamer rotary-file endo-motor gates irrigator'),
  obturation:traySet('根管充填','endo-ruler gutta-point paper-point bur-block',
    'oral-mirror endo-explorer endo-lock endo-spoon spreader plugger glick woodson-fill irrigator endo-shears k-file aspirator air-tip suction-tip'),
  operative:traySet('牙体充填','section-band section-ring wood-wedge dental-floss',
    'oral-mirror hook-probe cotton-pliers dentin-spoon matrix-retainer microbrush liner-tool resin-instrument beavertail woodson-fill curing-light finishing-strip')
};
// In the first subgingival group the five Gracey pairs and the seven
// examination and suction tools follow the Root Planing tray. Other groups
// are teaching selections. One item is scored only once per practice set.
const perioSets={
  supra:{name:'龈上洁治',pages:[
    traySet('检查与手用','',
      'oral-mirror hook-probe williams cotton-pliers straight-sickle sickle-h6 sickle-204 hoe-md hoe-bl'),
    traySet('超声与抛光','ultra-unit air-polisher prophy-cup prophy-brush prophy-paste',
      'supra-tip air-tip saliva-ejector suction-tip')
  ]},
  sub:{name:'龈下刮治',pages:[
    traySet('根面平整盘','',
      'oral-mirror hook-probe unc15 cotton-pliers gracey-1 gracey-3 gracey-7 gracey-11 gracey-13 air-tip saliva-ejector suction-tip'),
    traySet('扩展器械','ultra-unit',
      'odu-explorer nabers columbia langer gracey-5 gracey-9 perio-file sub-tip furcation-tip')
  ]}
};
const perioSources={
  supra:'参考 Boyd《口腔器械图谱》中译第 5 版第 50、54、184–191、194、262、264 页及英文第 6 版 PDF 第 83、87–88、220–226、229、299–302 页。图谱的口腔卫生保健盘包含多种刮治器。本练习按龈上洁治主题另编手用器械、超声及抛光两组，各 9 项。',
  sub:'第 1 组按 Boyd《口腔器械图谱》中译第 5 版第 195 页及英文第 6 版 PDF 第 230 页的 Root Planing 盘编排。两版图注有出入，按实物图及英文清单保留 5 把双头 Gracey，全盘共 12 项。牙周探针用 UNC-15 示意。第 2 组另编 10 项，加入根分叉探针、通用刮治器、超声工作尖等。'
};
// The first two groups contain the full textbook plates, rearranged for
// the screen. The last group of each practice is an additional exercise.
const surgerySets={
  extraction:{name:'普通拔牙',pages:[
    traySet('检查与拔牙','',
      'oral-mirror hook-probe cotton-pliers molt-nine straight-elevator surgical-spoon tissue-forceps upper-horn-r'),
    traySet('辅助与缝合','mouth-prop suture-pack',
      'hemostat tissue-shears needle-driver suture-shears minnesota surgical-suction'),
    traySet('拔牙补充','',
      'aspirator gingival-separator luxator periotome upper-anterior upper-premolar lower-molar lower-root')
  ]},
  wisdom:{name:'阻生智齿拔除',pages:[
    traySet('检查与分离','',
      'oral-mirror hook-probe cotton-pliers blade-12 molt-nine straight-elevator tip-elevator-r tip-elevator-l surgical-spoon tissue-forceps rongeur bone-file'),
    traySet('骨与缝合','suture-pack surgical-burs mouth-prop',
      'surgical-chisel op-mallet tissue-shears hemostat needle-driver suture-shears minnesota surgical-suction lower-horn'),
    traySet('智齿补充','',
      'aspirator cryer-l cryer-r surgical-angle surgical-round surgical-fissure curved-irrigator lower-third')
  ]}
};
const surgerySources={
  extraction:'以右上第一磨牙为例。前两组按 Boyd《口腔器械图谱》中译第 5 版第 295 页和英文第 6 版 PDF 第 335–336 页编排，共 16 项。88R 号用上颌右侧牛角钳示意。第 3 组另编 8 项，包括麻醉注射器、牙龈分离器、薄刃器械与不同牙位的拔牙钳。',
  wisdom:'以下颌阻生智齿为学习主题。前两组取自 Boyd《口腔器械图谱》中译第 5 版第 296 页及英文第 6 版 PDF 第 336–337 页的下颌阻生磨牙盘，共 24 项。16 号牛角钳按原盘保留，图谱第 284 页将其用于下颌第一、第二磨牙。第 3 组另编 8 项，单列下颌第三磨牙钳、45° 外科手机、长柄球钻与裂钻等。'
};
// These are identification groups. Competing designs and alternative
// isolation methods are intentionally separated from the textbook plate.
const pediatricSets={
  primary:{name:'乳牙拔除',pages:[
    traySet('检查与麻醉','topical-pack anesthetic-cartridge',
      'oral-mirror hook-probe cotton-pliers aspirator anesthetic-short suction-tip'),
    traySet('辅助与敷料','gauze-pad ped-bite',
      'saliva-ejector gingival-separator straight-elevator hemostat'),
    traySet('乳牙钳辨型','',
      'pedo-150s pedo-151s pedo-upper-front pedo-lower-front pedo-upper-molar pedo-lower-molar')
  ]},
  sealant:{name:'窝沟封闭',pages:[
    traySet('检查与隔湿','dry-pad roll-holder',
      'oral-mirror hook-probe cotton-pliers air-tip suction-tip mand-evac'),
    traySet('清洁与封闭','ped-bite dental-floss',
      'prophy-motor prophy-cone etch-gel microbrush fissure-sealant paper-fork'),
    traySet('补充辨认','prophy-paste dam-sheet dam-frame dam-clamp',
      'dam-punch dam-forceps curing-light light-shield')
  ]}
};
const pediatricSources={
  primary:'教学自编组合。检查与麻醉、辅助与敷料参考 Boyd《口腔器械图谱》中译第 5 版第 21、23、30、198、295 页及英文第 6 版 PDF 第 49、51、59、231–232、335–336 页。第三组按 HuFriedyGroup 目录第 62–63 页整理 6 种乳牙钳，供比较上、下颌及不同喙形。多种钳型并列仅供辨型。成人拔牙盘的术式和选械不能直接套用到乳牙。',
  sealant:'前两组按 Boyd《口腔器械图谱》中译第 5 版第 206 页及英文第 6 版 PDF 第 240 页完整收录 16 项，按辨认主题重新排布。棉卷与支架、咬合纸与夹、封闭剂与涂头、手机与杯形附件各合为一项，微刷按一类计。第三组另外列出抛光膏、光固化灯、遮光板和 5 件橡皮障相关用品。隔湿方式与器材配置可有不同，材料应核对标签。'
};
// Alternative tools are shown together to train visual discrimination.
// The last two examination groups are adjuncts, not a clinical protocol.
const mucosaSets={
  'mucosal-exam':{name:'口腔黏膜检查',pages:[
    traySet('视诊牵开','exam-headlight gauze-pad',
      'exam-light oral-mirror tongue-blade weider cotton-pliers saliva-ejector'),
    traySet('测量摄影','exam-retractor opening-scale',
      'mucosa-ruler unc15 photo-mirror photo-contrast'),
    traySet('压诊涂片','glass-slide slide-mailer',
      'oral-swab oral-brush smear-spatula cyto-fix'),
    traySet('唾液口干','',
      'moisture-meter saliva-cup saliva-ph saliva-buffer')
  ]},
  biopsy:{name:'口腔黏膜活检',pages:[
    traySet('检查与麻醉','topical-pack anesthetic-cartridge mouth-prop',
      'oral-mirror cotton-pliers aspirator anesthetic-short surgical-suction'),
    traySet('牵开与取材','',
      'weider minnesota chalazion adson blade-15 biopsy-punch biopsy-cup tissue-shears'),
    traySet('缝合与送检','suture-pack gauze-pad specimen-bag pathology-form',
      'hemostat needle-driver suture-shears specimen-jar')
  ]}
};
const mucosaNotes={
  'mucosal-exam':'教学组合 · 视诊与记录 14 项，辅助检查 10 项',
  biopsy:'教学组合 · 多种取材器械并列辨认'
};
const mucosaSources={
  'mucosal-exam':'视诊牵开 8 项、测量摄影 6 项。压诊涂片 6 项、唾液口干 4 项是辅助辨认，按检查需要选用。载玻片只计一项。水门汀调拌刀按 Augusta University 涂片用品清单列入，示意刮片工具。棉拭子、细胞刷和刮片工具分开辨认。细胞学检查不能代替组织活检。试条示意参考 GC，外形和颜色可能随产品改变。',
  biopsy:'检查与麻醉、牵开与取材、缝合与送检各 8 项。通用器械参考 Boyd 中译第 5 版第 20–23、246–259 页和英文第 6 版 PDF 第 47–51、281–298 页。手术刀、手持活检环切器和杯状活检钳作为不同器械比较。霰粒肿夹用于辅助固定。常规病理与直接免疫荧光的标本要求有别，介质及送检要求须核对接收实验室规定。'
};
// Image formation, holders and control components are recognition groups.
// The illustrated alternatives need not be present together during an exam.
const protectionPage=()=>traySet('防护与警示','','thyroid-collar dental-apron shield-cap dose-badge radiation-sign room-lamp');
const imagingSets={
  periapical:{name:'根尖片拍摄',pages:[
    traySet('主机与限束','','intraoral-unit xray-arm xray-head round-pid rect-collimator xray-timer'),
    traySet('影像接收','','rv-sensor sensor-cover psp-plate plate-envelope plate-scanner film-packet'),
    traySet('持片与对准','','xcp-front xcp-back xcp-endo film-grip aim-ring aim-arm'),
    protectionPage()
  ]},
  cbct:{name:'CBCT 检查',pages:[
    traySet('机架与成像','','cbct-unit cbct-column cbct-rotor cbct-source cbct-panel cbct-workstation'),
    traySet('头位支撑','','cbct-rest temple-pads chin-rest patient-grips temple-knob position-pad'),
    traySet('咬合与控制','','bite-post bite-standard bite-offset bite-sheath emergency-stop exposure-remote'),
    protectionPage()
  ]}
};
const imagingNotes={
  periapical:'三种接收方式并列辨认，定位器以示例款式为准',
  cbct:'立柱式机型示例，定位附件因机型和检查项目而异'
};
const imagingSources={
  periapical:'主机与限束、影像接收、持片与对准各 6 项。传感器、磷光板和胶片为不同接收方式。前牙、后牙与根管治疗用定位器分别辨认，瞄准环和指示杆另作单件考查。整机、部件和用品分别计分。',
  cbct:'机架与成像、头位支撑、咬合与控制各 6 项。整机与分解部件分别考查，成对颞托和成对扶手各算一项。常规咬块和偏置咬块是两种示例。'
};
const pagesOf=set=>set.pages||[set];
const pageKeys=p=>p.top.concat(p.tools);
const setKeys=set=>pagesOf(set).flatMap(pageKeys);
Object.assign(sets,endoSets,perioSets,surgerySets,pediatricSets,mucosaSets,imagingSets);
const imagingItems=ATLAS.find(g=>g.id==='imaging')?.items||[];
const imagingIds=imagingItems.map(v=>v.id);
const imagingSheet='imaging-tray.webp?v=14';
for(const v of imagingItems)items[v.id]=[v.name,v.points.join(''),v.en,v.id];
const mucosaItems=ATLAS.find(g=>g.id==='mucosa')?.items||[];
// The same ortho retractor and restorative spatula need different projections
// for this tray. No. 15 is in the atlas but not in the existing surgery sheet.
const mucosaShared={'exam-retractor':'lip-retractor','smear-spatula':'cement-spatula','blade-15':'blade-15'};
const mucosaIds=[...mucosaItems.map(v=>v.id),...Object.keys(mucosaShared)];
for(const v of mucosaItems)items[v.id]=[v.name,v.points.join(''),v.en,v.id];
for(const [key,target] of Object.entries(mucosaShared)){
  const v=ATLAS.flatMap(g=>g.items).find(v=>v.id===target);
  if(v)items[key]=[v.name,v.points.join(''),v.en,v.id];
}
const mucosaTop=new Set(Object.values(mucosaSets).flatMap(set=>set.pages.flatMap(p=>p.top)));
const mucosaWidth=k=>mucosaTop.has(k)||['photo-mirror','photo-contrast','saliva-cup','biopsy-cup','chalazion','specimen-jar'].includes(k)?300:208;
const mucosaSheet='mucosa-tray.webp?v=13';
const mucosaSheetHeight=Math.ceil(mucosaIds.length/8)*846;
const pediatricItems=ATLAS.find(g=>g.id==='pediatric')?.items||[];
const inPediatric=new Set(Object.values(pediatricSets).flatMap(setKeys));
const pediatricIds=pediatricItems.filter(v=>inPediatric.has(v.id)).map(v=>v.id);
for(const v of pediatricItems)items[v.id]=[v.name,v.points.join(''),v.en,v.id];
const pediatricTop=new Set(Object.values(pediatricSets).flatMap(set=>set.pages.flatMap(p=>p.top)));
const pediatricWidth=k=>pediatricTop.has(k)||k.startsWith('pedo-')||['light-shield','mand-evac'].includes(k)?300:222;
const pediatricSheet='pediatric-tray.webp?v=12';
const pediatricSheetHeight=Math.ceil(pediatricIds.length/8)*846;
const surgeryItems=ATLAS.filter(g=>g.id==='surgery'||g.id==='forceps').flatMap(g=>g.items);
const inSurgery=new Set(Object.values(surgerySets).flatMap(setKeys));
const surgeryIds=surgeryItems.filter(v=>inSurgery.has(v.id)).map(v=>v.id);
for(const v of surgeryItems.filter(v=>inSurgery.has(v.id)))items[v.id]=[v.name,v.points.join(''),v.en,v.id];
items['upper-horn-r'][0]='88R 号上颌右侧牛角钳';
items['lower-horn'][0]='16 号下颌牛角钳';
items['lower-horn'][1]='两侧各有一枚向内收拢的长弯尖。此钳沿用图谱原盘，与补充组的下颌第三磨牙钳分开辨认。';
items['op-mallet']=['外科骨锤',items['bone-mallet'][1],'Surgical bone mallet','bone-mallet'];
surgeryIds.push('op-mallet');
const surgeryTop=new Set(Object.values(surgerySets).flatMap(set=>set.pages.flatMap(p=>p.top)));
const surgeryWidth=k=>surgeryTop.has(k)||['rongeur','hemostat','needle-driver','tissue-shears','suture-shears','op-mallet'].includes(k)||k.startsWith('lower-')?300:222;
const surgerySheet='surgery-tray.webp?v=10';
const surgerySheetHeight=Math.ceil(surgeryIds.length/8)*846;
const perioItems=ATLAS.find(g=>g.id==='perio')?.items||[];
const inPerio=new Set(Object.values(perioSets).flatMap(setKeys));
const perioIds=perioItems.filter(v=>inPerio.has(v.id)).map(v=>v.id);
for(const v of perioItems)items[v.id]=[v.name,v.points.join(''),v.en,v.id];
const perioTop=new Set(Object.values(perioSets).flatMap(set=>set.pages.flatMap(p=>p.top)));
const perioWidth=k=>perioTop.has(k)?300:k==='saliva-ejector'?246:154;
const perioSheet='perio-tray.webp?v=9';
const perioSheetHeight=Math.ceil(perioIds.length/8)*846;
const endoItems=ATLAS.find(g=>g.id==='endo')?.items||[];
const endoIds=endoItems.map(v=>v.id);
for(const v of endoItems)items[v.id]=[v.name,v.points.join(''),v.en,v.id];
for(const [old,key] of Object.entries({mirror:'oral-mirror',explorer:'hook-probe',cotton:'cotton-pliers',spoon:'dentin-spoon',
  woodson:'woodson-fill',floss:'dental-floss',burs:'bur-block',syringe:'aspirator',water:'air-tip',hve:'suction-tip'})){
  if(items[old]&&endoIds.includes(key))items[old][3]=key;
}
const endoTop=new Set(Object.values(endoSets).flatMap(set=>pagesOf(set).flatMap(p=>p.top)));
const endoSheet='endo-tray.webp?v=8';
const endoSheetHeight=Math.ceil(endoIds.length/8)*846;
const endoWidth=k=>endoTop.has(k)||['endo-shears','dam-punch','dam-forceps','curing-light','aspirator'].includes(k)?300:
  ['oral-mirror','endo-explorer','endo-spoon','spreader','plugger','heat-pen','glick','endo-lock','air-tip','endo-motor'].includes(k)?206:164;
const endoSources=`<p>开髓盘、根管充填盘对照 Boyd《口腔器械图谱》中译第 5 版第 170、171 页及英文第 6 版 PDF 第 209、210 页。两把锁定镊在同一格，正用和备用合并计分。车针架及车针、各规格的纸尖或牙胶尖分别按一组辨认。剪刀按示例外形绘制。</p>
  <p>根管全套按隔离、检查与开髓、测长与预备、干燥与充填分四组，同种器械只考一次。补入牙髓电测仪、根尖定位仪、机用镍钛锉及热牙胶器械等，详见各自图鉴。答题自动换盘，学习时可点分组切换。</p>
  <p>橡皮障及牙体充填按中译本第 84–96、101–114、120–130 页及英文 PDF 第 117–140、149、158–170 页选编。示意图按屏幕调整了比例和摆放。不同器械系统及充填方式分开辨认，分组不表示临床操作顺序或必备物品清单。</p>`;

const valid=id=>Object.hasOwn(sets,id);
const group=id=>Object.hasOwn(imagingSets,id)?'imaging':Object.hasOwn(mucosaSets,id)?'mucosa':Object.hasOwn(pediatricSets,id)?'pediatric':Object.hasOwn(surgerySets,id)?'surgery':Object.hasOwn(perioSets,id)?'perio':Object.hasOwn(endoSets,id)?'endo':Object.hasOwn(implantSets,id)?'implant':['prep','cement','restoration'].includes(id)?'prostho':'ortho';
const orthoSources=`<p>按 Boyd《口腔器械图谱》中译第 5 版第 241–244 页及英文第 6 版 PDF 第 277–280 页的四套示例编排。配置随临床情况和机构而异，只练习名称与外形辨认。</p>
  <p>托槽和放置卡合为一项，抛光杯与弯机头合为一项，长短金属结扎丝合为一题。为便于点选，牙线、金属结扎丝放在上排，三用枪头放在器械行，窄屏分行显示。</p>
  <p>拆除盘按图谱图注保留鸟嘴钳。可在正畸图鉴「拆除」专题另行比较专用的托槽拆除钳、后牙带环拆除钳和粘接剂去除钳。摆盘顺序不表示操作顺序。</p>`;
const title=id=>(id==='rootcanal'?'根管治疗全套':sets[id].name)+' · 整盘识别';
const history=new Map();
const num=n=>String(n).padStart(2,'0');
function draw(k,zoom=false){
  const radiograph=imagingIds.indexOf(k);
  if(radiograph>=0){
    const x=radiograph%6*360,y=(Math.floor(radiograph/6)*2+Number(zoom))*270;
    return `<svg aria-hidden="true" class="instrument sprite" viewBox="0 0 360 270"><svg overflow="hidden" width="360" height="270" viewBox="${x} ${y} 360 270"><image href="${imagingSheet}" width="2160" height="3780"/></svg></svg>`;
  }
  const spec=mucosaIds.indexOf(k);
  if(spec>=0){
    const w=zoom?300:mucosaWidth(k),h=zoom?336:mucosaTop.has(k)?246:510;
    const x=spec%8*300+(300-w)/2,y=Math.floor(spec/8)*846+(zoom?510:(510-h)/2);
    return `<svg aria-hidden="true" class="instrument sprite" viewBox="0 0 ${w} ${h}"><svg overflow="hidden" width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}"><image href="${mucosaSheet}" width="2400" height="${mucosaSheetHeight}"/></svg></svg>`;
  }
  const tile=pediatricIds.indexOf(k);
  if(tile>=0){
    const w=zoom?300:pediatricWidth(k),h=zoom?336:pediatricTop.has(k)?246:510;
    const x=tile%8*300+(300-w)/2,y=Math.floor(tile/8)*846+(zoom?510:(510-h)/2);
    return `<svg aria-hidden="true" class="instrument sprite" viewBox="0 0 ${w} ${h}"><svg overflow="hidden" width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}"><image href="${pediatricSheet}" width="2400" height="${pediatricSheetHeight}"/></svg></svg>`;
  }
  const cell=surgeryIds.indexOf(k);
  if(cell>=0){
    const w=zoom?300:surgeryWidth(k),h=zoom?336:surgeryTop.has(k)?246:510;
    const x=cell%8*300+(300-w)/2,y=Math.floor(cell/8)*846+(zoom?510:(510-h)/2);
    return `<svg aria-hidden="true" class="instrument sprite" viewBox="0 0 ${w} ${h}"><svg overflow="hidden" width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}"><image href="${surgerySheet}" width="2400" height="${surgerySheetHeight}"/></svg></svg>`;
  }
  const pos=perioIds.indexOf(k);
  if(pos>=0){
    const w=zoom?300:perioWidth(k),h=zoom?336:perioTop.has(k)?246:510;
    const x=pos%8*300+(300-w)/2,y=Math.floor(pos/8)*846+(zoom?510:(510-h)/2);
    return `<svg aria-hidden="true" class="instrument sprite" viewBox="0 0 ${w} ${h}"><svg overflow="hidden" width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}"><image href="${perioSheet}" width="2400" height="${perioSheetHeight}"/></svg></svg>`;
  }
  const row=endoIds.indexOf(k);
  if(row>=0){
    const w=zoom?300:endoWidth(k),h=zoom?336:endoTop.has(k)?246:510;
    const x=row%8*300+(300-w)/2,y=Math.floor(row/8)*846+(zoom?510:(510-h)/2);
    return `<svg aria-hidden="true" class="instrument sprite" viewBox="0 0 ${w} ${h}"><svg overflow="hidden" width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}"><image href="${endoSheet}" width="2400" height="${endoSheetHeight}"/></svg></svg>`;
  }
  const index=modelIds.indexOf(k);
  if(index>=0){
    const compact=cellHeight(k)<510;
    const close=zoom&&!compact&&['implant-handpiece','round-drill','needle-drill','pilot-drill','tapered-drill','profile-drill','bone-tap',
      'implant-probe','implant-scaler','drill-extender','implant-driver','hex-driver','ratchet','pineapple-bur','tissue-punch','cortical-perforator',
      'crestal-guide','crestal-drill','sinus-gauge','membrane-lifter','bone-funnel','bone-condenser','bone-spreader','sinus-osteotome',
      'bone-separator','sinus-elevator','oblique-elevator','recurved-elevator','graft-applicator','splitter-straight','splitter-angled',
      'post-drill','peeso','gates','onegloss'].includes(k);
    const broad=['ratchet-adapter','hex-driver','torque-wrench','open-transfer','closed-transfer','implant-analog','bone-mallet'].includes(k);
    const medium=['onegloss','sinus-gauge','sinus-elevator','oblique-elevator','recurved-elevator','graft-applicator','splitter-angled','bone-condenser'].includes(k);
    const w=compact||broad?300:medium?208:172,h=close?224:cellHeight(k);
    const x=index%8*300+(300-w)/2,y=Math.floor(index/8)*510+(close?0:(510-h)/2);
    return `<svg aria-hidden="true" class="instrument sprite" viewBox="0 0 ${w} ${h}"><svg overflow="hidden" width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}"><image href="${implantSheet}" width="2400" height="4080"/></svg></svg>`;
  }
  const vertical=upright.indexOf(k),small=flat.indexOf(k);
  if(vertical>=0||small>=0){
    const wide=small>=0,i=wide?small:vertical;
    const x=wide?i%3*430:i%5*260,y=wide?sheetTop+Math.floor(i/3)*300:Math.floor(i/5)*760;
    const height=wide?300:zoom&&k!=='lip-retractor'?315:760;
    return `<svg aria-hidden="true" class="instrument sprite" viewBox="0 0 ${wide?430:260} ${height}"><svg overflow="hidden" width="${wide?430:260}" height="${height}" viewBox="${x} ${y} ${wide?430:260} ${height}"><image href="${sheet}" width="1300" height="${sheetHeight}"/></svg></svg>`;
  }
  const horizontal=['cord','floss','burs','rolls','paste','prophy'].includes(k);
  return `<svg aria-hidden="true" class="instrument" viewBox="${horizontal?'0 0 100 68':zoom?(['trial','syringe','scissors','temp','paper'].includes(k)?'0 0 56 98':'0 1 56 55'):'0 0 56 228'}" stroke-linecap="round" stroke-linejoin="round">${graphics[k]}</svg>`;
}
function mount(main,id,go,shuffle,study=false){
  const isOrtho=group(id)==='ortho',isImplant=group(id)==='implant';
  const set=sets[id],keys=setKeys(set),multi=!!set.pages,isEndo=group(id)==='endo',isPerio=group(id)==='perio',isSurgery=group(id)==='surgery',isPediatric=group(id)==='pediatric',isMucosa=group(id)==='mucosa',isImaging=group(id)==='imaging';
  const storageKey='dental-atlas.tray.'+id;
  let best=0;
  try{best=Math.min(keys.length,Math.max(0,parseInt(localStorage.getItem(storageKey),10)||0))}catch{}
  const start=(pool=keys,randomize=false)=>{
    const order=k=>randomize?shuffle(k):k.slice();
    const pages=pagesOf(set).map(p=>({name:p.name,top:order(p.top),tools:order(p.tools)}));
    const round=pages.flatMap(p=>shuffle(pageKeys(p).filter(k=>pool.includes(k))));
    const state={pages,round,randomize,view:'play',look:multi?pageKeys(pages[0])[0]:pages[0].tools[0],index:0,answers:[],hint:false};
    history.set(id,state);
    return state;
  };
  let state=history.get(id)||start();
  if(study)state.view='study';
  else if(isEndo||isPerio||isSurgery||isPediatric||isMucosa||isImaging)state.view='play';
  main.innerHTML=`<section class="tray-page ${isImaging?'model-page endo-page perio-page surgery-page imaging-page':isMucosa?'model-page endo-page perio-page surgery-page mucosa-page '+id:isPediatric?'model-page endo-page perio-page surgery-page pediatric-page':isSurgery?'model-page endo-page perio-page surgery-page':isPerio?'model-page endo-page perio-page':isEndo?'model-page endo-page':isImplant?'model-page implant-page':id==='restoration'?'model-page restoration-page':isOrtho?'ortho-page':''}">${defs}
    <div class="tray-head">
      <div class="tray-tabs" role="group" aria-label="选择器械盘">${Object.entries(sets).filter(([k])=>group(k)===group(id)).map(([key,p])=>`<button data-tray="${key}" aria-pressed="${key===id}">${p.name}<small>${setKeys(p).length} 题</small></button>`).join('')}</div>
      <div class="tray-toggle"><button data-action="play">${icon('scan',17)}整盘识别</button><button data-action="study">${icon('book',17)}看图学习</button></div>
    </div>
    <article class="tray-layout panel">
      <div class="tray-stage">
        ${isImaging?`<p class="case-note">${imagingNotes[id]}</p>`:''}
        ${isMucosa?`<p class="case-note">${mucosaNotes[id]}</p>`:''}
        ${isPediatric?`<p class="case-note">${id==='primary'?'教学组合 · 检查与辅助 14 项 + 乳牙钳辨型 6 项':'图谱 16 项 + 光固化与隔湿等补充 8 项'}</p>`:''}
        ${isSurgery?`<p class="case-note">${id==='wisdom'?'下颌阻生磨牙示例 · 图谱 24 项 + 智齿补充 8 项':'右上第一磨牙示例 · 图谱 16 项 + 补充 8 项'}</p>`:''}
        ${multi?`<div class="endo-steps" role="group" aria-label="${set.name}分组"></div>`:''}
        ${isMucosa||isImaging?`<button type="button" class="text tips-toggle" data-action="tips" hidden></button>`:''}
        ${id==='primary'?`<button type="button" class="text beak-toggle" data-action="beaks" hidden>${icon('zoom',16)}六把钳喙同时放大</button>`:''}
        <div class="tray-frame"><div class="tray-inner"><div class="tray-accessories"></div><div class="tray-tools"></div><div class="tray-signature" aria-hidden="true"></div></div></div>
        <div class="tray-note"></div>
      </div>
      <div class="tray-task" aria-live="polite" aria-atomic="true"></div>
    </article>
    <div class="tray-index panel"></div>
    <details class="tray-sources"><summary>摆盘依据与计题方式</summary>
      ${isImaging?`<p>${imagingSources[id]}</p><p>每套另有 6 道防护与警示题，用于辨认防护用品、个人剂量计与机房标识。两套共用这一组，分别计分。是否选用防护用品以当地规范和实际检查要求为准。</p><p>两套均为教学自编。分组、比例和排列只用于辨认，不是设备配置要求或操作流程。图鉴和使用说明列有图谱页码与厂商资料。</p>`:isMucosa?`<p>${mucosaSources[id]}</p><p>两套均为教学自编。摆盘只用于器械辨认，不能作为诊疗步骤或必备清单。各组连续计分，完成后可重练错题。可在使用说明中查看资料来源。</p>`:isPediatric?`<p>${pediatricSources[id]}</p><p>三组连续计分，整盘答完可看分组成绩、单练错题。器械均为教学示意，位置与比例为便于观察做了调整。仅供辨认学习，不代表临床必备清单或操作顺序。</p>`:isSurgery?`<p>${surgerySources[id]}</p><p>三组连续计分。带针缝线、盒装车针各算一项，成对的挺分开计。左右弯向按图示正面、柄在右时区分，不指患者牙位。前两组调整了摆放位置。全部内容仅供器械识别，不代表临床必备清单或操作顺序。</p>`:isPerio?`<p>${perioSources[id]}</p><p>两组连续计分，每把双头器械算一项。点「放大观察」再选编号可看工作端，确认后才计分。模型采用示意比例，外形和色环会因厂家而异。仅用于器械辨认，不代表临床备物清单或操作顺序。</p>`:isEndo?endoSources:id==='restoration'?restorationSources:isImplant?implantSources:isOrtho?orthoSources:`<p>据 Boyd《口腔器械图谱》中译第 5 版第 142–143 页及英文第 6 版 PDF 第 183–184 页绘制。此处按图谱示例练习器械与材料的辨认，具体配置会因病例和机构而异。</p>
      <p>咬合纸和纸夹合为一题，车针架与车针合为一题。粘接盘原图中，牙线位于临时冠移除钳下方。为了便于点选，牙线和棉卷都移至上排。窄屏按行从左向右排列。</p>
      <p>中译本粘接盘中文图注多列了排龈器与冠桥剪。按两版照片及英文图注，这两件只在预备盘出题。器械比例和位置已为屏幕学习调整。</p>`}
    </details>
  </section>`;
  const root=main.querySelector('.tray-page'),el=s=>root.querySelector(s);
  el('.tray-signature').textContent=document.getElementById('atlas-author').textContent;
  const task=el('.tray-task');
  const order=()=>state.pages.flatMap(pageKeys);
  const pageFor=k=>state.pages.find(p=>pageKeys(p).includes(k))||state.pages[0];
  const position=k=>num(order().indexOf(k)+1);
  const misses=()=>state.round.filter((k,i)=>i<state.answers.length&&state.answers[i]!==k);
  const model=k=>items[k][3]?`<button class="text" data-open="${items[k][3]}">${icon('cube',16)}相关三维模型${icon('next',13)}</button>`:'';
  const detail=k=>`<div class="tray-detail"><div class="tray-close">${draw(k,true)}</div><div><h2>${position(k)}　${items[k][0]}</h2><small lang="en">${items[k][2]}</small><p>${items[k][1]}</p>${model(k)}</div></div>`;
  const action=(name,text,cls='btn')=>`<button class="${cls}" data-action="${name}">${text}</button>`;
  function render(){
    const {round,index,answers,view,look,hint}=state;
    const count=round.length,t=round[index],a=answers[index],study=view==='study',end=index===count;
    const hits=answers.length-misses().length;
    const lens=state.lens;
    const page=pageFor(study?look:t||round.at(-1));
    if(isImaging)el('.case-note').textContent=page===state.pages[3]?'辅助辨认 · 防护用品按检查要求选用':imagingNotes[id];
    if(isEndo||isPerio||isSurgery||isPediatric||isMucosa||isImaging){
      const hash='#tray/'+id+(study?'/study':'');
      if(location.hash!==hash)window.history.replaceState(null,'',hash);
      document.title=title(id).replace('整盘识别',study?'看图学习':'整盘识别')+' · 口腔器械图鉴';
    }
    if(multi){
      el('.endo-steps').innerHTML=state.pages.map((p,i)=>{
        const active=p===page;
        const label=`<b>${i+1}</b>${p.name}`;
        return study?`<button data-part="${i}" aria-pressed="${active}">${label}</button>`:
          `<span aria-current="${active?'step':'false'}">${label}</span>`;
      }).join('');
    }
    root.classList.toggle('study-tray',study);
    for(const b of root.querySelectorAll('.tray-toggle button'))b.setAttribute('aria-pressed',String(b.dataset.action===view));
    const forcepsRow=id==='primary'&&page===state.pages[2];
    const tipsRow=isImaging||isMucosa&&page===state.pages[id==='biopsy'?1:2];
    const closeUps=forcepsRow&&state.beaks||tipsRow&&state.tips;
    if(isMucosa||isImaging){
      const toggle=el('.tips-toggle');
      toggle.hidden=!tipsRow;
      toggle.setAttribute('aria-pressed',String(!!closeUps));
      toggle.innerHTML=icon(closeUps?'reset':'zoom',16)+(closeUps?'查看完整器械':isImaging?'同时放大六处细节':'同时放大工作端');
    }
    if(id==='primary'){
      const toggle=el('.beak-toggle');
      toggle.hidden=!forcepsRow;
      toggle.innerHTML=icon(closeUps?'reset':'zoom',16)+(closeUps?'查看六把整钳':'六把钳喙同时放大');
    }
    root.classList.toggle('show-beaks',!!(forcepsRow&&closeUps));
    root.classList.toggle('show-tips',!!(tipsRow&&closeUps));
    const tile=k=>{
      const status=study?look===k?'picked':'':state.lens===k?'picked':a&&k===t?'hit':a&&a===k?'missed':'';
      const name=position(k)+(study?' '+items[k][0]:status==='hit'?' 正确位置':status==='missed'?' 你的选择':'');
      const figure=k==='endo-lock'&&(id==='access'||id==='obturation')?
        `<span class="spare-pair">${draw(k)}${draw(k)}</span>`:draw(k,!!closeUps&&page.tools.includes(k));
      return `<button data-slot="${k}" class="tray-slot ${status}" aria-label="位置 ${name}" ${(end||a)&&!study?'disabled':''}>${figure}<b>${status==='hit'?icon('check',13):status==='missed'?icon('close',13):''}${position(k)}</b></button>`;
    };
    const fill=(selector,kind,keys)=>{
      const row=el('.'+selector);
      row.className=selector+' '+kind+'-'+keys.length;
      row.style.setProperty('--cols',keys.length);
      row.innerHTML=keys.map(tile).join('');
    };
    fill('tray-accessories','top',page.top);
    fill('tray-tools','count',page.tools);
    el('.tray-note').innerHTML=`<span>${icon('pointer',16)}${study?'点选器械或下方名称，放大看细节':end?'本轮已结束，可切换到看图学习':a?'绿色为正确位置':state.lens?'点击不同器械，放大观察后再确认':'点击器械或编号作答'}</span><span>${state.randomize?'已打乱位置':isImaging?'分组示意':'示意摆盘'} · ${keys.length} 项</span>`;
    el('.tray-index').hidden=!study;
    el('.tray-index').innerHTML=study?order().map(k=>`<button data-slot="${k}" aria-pressed="${k===look}"><b>${position(k)}</b>${items[k][0]}</button>`).join(''):'';
    if(study){
      task.innerHTML=`<div class="tray-nav">${action('previous',icon('prev',17)+'上一项','text')}<span>${position(look)} / ${keys.length}</span>${action('following','下一项'+icon('next',17),'text')}</div>${detail(look)}${action('play',end?'返回成绩':!answers.length?'开始整盘识别':'继续整盘识别','btn primary')}`;
    }else if(end){
      const bad=misses();
      const grades=multi?state.pages.map(p=>{
        const active=pageKeys(p).filter(k=>round.includes(k));
        const right=active.filter(k=>!bad.includes(k)).length;
        return active.length?`<span>${p.name} <b>${right} / ${active.length}</b></span>`:'';
      }).join(''):'';
      task.innerHTML=`<h2>${set.name} · ${count===keys.length?'本轮完成':'错题复习完成'}</h2>
        <div class="grade">${hits}<span> / ${count}</span></div><p>正确率 ${Math.round(100*hits/count)}%　整盘最高 ${best} / ${keys.length}</p>
        ${grades?`<div class="endo-grades" aria-label="分组成绩">${grades}</div>`:''}
        ${bad.length?action('retry','重练错题（'+bad.length+'）','btn primary'):''}
        ${action('mix','打乱位置再练',bad.length?'btn':'btn primary')}${action('again','原位置再练','text')}
        ${bad.length?`<div class="tray-errors"><h3>需要复习</h3>${bad.map(k=>`<button data-review="${k}">${position(k)}　${items[k][0]}${icon('next',15)}</button>`).join('')}</div>`:''}`;
    }else{
      task.innerHTML=`<div class="tray-meter"><span>第 <b>${index+1}</b> / ${count} 题</span><span>已答对 ${hits} 题</span></div>
        <progress value="${answers.length}" max="${count}" aria-label="作答进度"></progress>
        <div class="tray-prompt"><span>${isImaging?'请在图中找出':'请在盘中找出'}</span><h1>${items[t][0]}</h1></div>
        ${a?`<div class="tray-answer ${a===t?'yes':'no'}"><strong>${a===t?'答对了 · '+position(t)+' 号':'应选 '+position(t)+' 号，你选了'+items[a][0]}</strong><p>${items[t][1]}</p></div>
        ${action('next',(index===count-1?'查看成绩':'下一题')+icon('right',17),'btn primary')}${model(t)}`:
        `<div class="tray-tip"><div class="tray-aids">${action('hint',icon('bulb',17)+(hint?'收起提示':'给我提示'),'text')}${action('lens',icon('zoom',17)+(lens?'退出放大':'放大观察'),'text')}</div>${hint?`<p>${items[t][1]}</p>`:''}</div>
        ${lens?`<div class="lens-view">${draw(lens,true)}${action('confirm','选择 '+position(lens)+' 号','btn primary')}</div>`:''}
        <p class="tray-best">${best?'整盘最高 '+best+' / '+keys.length:'第一次练习？可先切换到「看图学习」。'}</p>`}`;
    }
  }
  root.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b||b.disabled)return;
    const {action,review,tray}=b.dataset;
    const slot=action==='confirm'?state.lens:b.dataset.slot;
    if(tray){if(tray!==id)go('tray/'+tray+((isPerio||isSurgery||isPediatric||isMucosa||isImaging)&&state.view==='study'?'/study':''));return}
    if(b.dataset.part!==undefined){
      state.look=pageKeys(state.pages[Number(b.dataset.part)])[0];
    }else if(review){state.look=review;state.view='study'}
    else if(slot){
      if(state.view==='study')state.look=slot;
      else if(state.lens&&action!=='confirm')state.lens=slot;
      else if(state.index===state.answers.length&&state.index<state.round.length){
        state.answers.push(slot);state.lens=null;
        if(state.answers.length===keys.length){
          best=Math.max(best,keys.length-misses().length);
          try{localStorage.setItem(storageKey,String(best))}catch{}
        }
      }else return;
    }else switch(action){
      case 'play':case 'study':
        if(multi&&action==='study'&&state.view==='play'){
          const currentPage=pageFor(state.round[state.index]||state.round.at(-1));
          if(pageFor(state.look)!==currentPage)state.look=pageKeys(currentPage)[0];
        }
        state.view=action;
        if(action==='play'&&location.hash.endsWith('/study'))window.history.replaceState(null,'','#tray/'+id);
        break;
      case 'previous':case 'following':{
        const list=order();state.look=list[(list.indexOf(state.look)+(action==='previous'?-1:1)+list.length)%list.length];break}
      case 'tips':state.tips=!state.tips;break;
      case 'beaks':state.beaks=!state.beaks;break;
      case 'lens':state.lens=state.lens?null:pageFor(state.round[state.index]).tools[0];break;
      case 'hint':state.hint=!state.hint;break;
      case 'next':if(!state.answers[state.index])return;state.index++;state.hint=false;break;
      case 'retry':state=start(misses(),state.randomize);break;
      case 'again':case 'mix':state=start(keys,action==='mix');break;
      default:return;
    }
    render();
    if(innerWidth<=900&&(slot||review||b.dataset.part!==undefined||['next','mix','again','retry','play'].includes(action)))root.scrollIntoView({block:'start'});
    if(e.detail===0){
      const next=action==='tips'?el('.tips-toggle'):action==='beaks'?el('.beak-toggle'):el('[data-action=next]')||el('.tray-task [data-action="'+action+'"]')||el('.tray-task button')||el('.tray-slot');
      if(next)next.focus({preventScroll:true});
    }
  });
  render();
}
window.TrayPractice={mount,title,valid,group,count:id=>Object.keys(sets).filter(k=>group(k)===id).length,sprites:{mucosaIds,mucosaShared,mucosaTop,mucosaWidth,mucosaSheetHeight,pediatricIds,pediatricTop,pediatricWidth,pediatricSheetHeight,surgeryIds,surgeryTop,surgeryWidth,surgerySheetHeight,perioIds,perioTop,perioWidth,perioSheetHeight,upright,flat,modelIds,landscape,cellHeight,endoIds,endoTop,endoWidth,endoSheetHeight}};
})();
