/* Hash routes are stable so a lesson or pair can be shared independently. */
(() => {
'use strict';
const $=(q,root=document)=>root.querySelector(q);
const $$=(q,root=document)=>[...root.querySelectorAll(q)];
const main=$('#main'), dialog=$('#dialog'), all=ATLAS.flatMap(group=>group.items);
const find=id=>all.find(it=>it.id===id);
const groupOf=item=>ATLAS.find(g=>g.items.includes(item));
const publicBase='https://1748982597ylx-beep.github.io/dental-instruments/';
let mode='learn',current=all[0],vs=find(current.pair),viewers=[],labels=true,sync=true,noticeTimer,quiz=null;
let trayId='prep',alt=false;
const lastTrays={prostho:'prep',ortho:'separate',implant:'site',endo:'rootcanal',perio:'supra',surgery:'extraction',pediatric:'primary',mucosa:'mucosal-exam',imaging:'periapical'};
const trayLabels={prostho:'修复',ortho:'正畸',implant:'种植',endo:'牙体牙髓',perio:'牙周',surgery:'颌面外科',pediatric:'儿牙',mucosa:'黏膜',imaging:'影像'};
let filter='全部',search='',subset=[],stored=true;
const facet=item=>item.area||item.jaw;
const topics=g=>[...new Set(g.items.map(facet).filter(Boolean))];
const visited=new Map(),sessions=new Map();
const topicCodes={'上颌':'upper','下颌':'lower','印模制取':'impression','牙体预备':'prep','固定修复':'fixed','义齿制作':'denture','数字化':'digital',
  '弓丝钳':'wire','分牙带环':'bands','托槽粘接':'bond','结扎':'ligate','拆除':'removal','矫治附件':'parts',
  '设备导向':'equipment','备洞器械':'drills','测量维护':'measures','连接驱动':'drivers','种植组件':'components','印模转移':'impression',
  '骨与软组织':'augmentation','窦内提升':'crestal','窦外提升':'lateral','桩道预备':'post',
  '检查辅助':'exam','橡皮障':'dam','开髓探查':'access','测长预备':'shaping','根管充填':'obturation','牙体充填':'operative',
  '牙周检查':'probes','手用洁治':'scalers','通用刮治':'universal','分区刮治':'gracey','超声抛光':'power','外科维护':'surgery',
  '牙挺与分离':'elevators','牵开与吸引':'retraction','骨与牙槽窝':'bone','切开与缝合':'suture','外科手机与车针':'rotary',
  '乳牙钳':'forceps','麻醉与敷料':'supplies','隔湿辅助':'isolation','窝沟封闭':'sealant','涂氟与预成冠':'prevention','间隙保持':'space',
  '视诊与牵开':'visual','测量与摄影':'record','压诊与涂片':'cytology','唾液与口干':'saliva','组织活检':'biopsy','固定与送检':'pathology',
  '口内机与限束':'intraoral','影像接收':'receptors','持片与对准':'holders','CBCT 成像':'gantry','头位支撑':'positioning','咬合与控制':'controls','防护与警示':'protection'};
function quizPath(group,scope='全部'){
  const part=topicCodes[scope];
  if(group===ATLAS[0]&&!part)return 'quiz';
  return 'quiz/'+group.id+(part?'/'+part:'');
}
function switchSeries(id){
  const group=ATLAS.find(g=>g.id===id);
  if(!group||group===groupOf(current)&&mode!=='tray')return;
  if(mode==='tray'&&lastTrays[id]){
    if(group!==groupOf(current))send('tray/'+lastTrays[id]);
    return;
  }
  const item=visited.get(group)||group.items[0];
  send(mode==='quiz'?quizPath(group,sessions.get(group)?.scope):
    mode==='compare'?'compare/'+item.id+'/'+item.pair:'learn/'+item.id);
}
const pad=n=>String(n).padStart(2,'0');
const star=item=>`<button class="star" data-star="${item.id}" title="${favorites.has(item.id)?'取消收藏':'收藏这件器械'}" aria-label="${favorites.has(item.id)?'取消收藏':'收藏'}${item.name}" aria-pressed="${favorites.has(item.id)}">${icon('star',22)}</button>`;
const thumb=v=>`<img src="images/${v.id}.webp" alt="" width="420" height="224" draggable="false">`;
function read(key){
  try {return new Set(JSON.parse(localStorage.getItem('dental-atlas.'+key)||'[]').filter(find))}
  catch {stored=false;return new Set()}
}
function save(key,set){
  try{localStorage.setItem('dental-atlas.'+key,JSON.stringify([...set]))}
  catch{stored=false}
}
const favorites=read('saved'),wrong=read('review');
function notify(s){
  const t=$('#notice');t.textContent=s;t.classList.add('show');clearTimeout(noticeTimer);
  noticeTimer=setTimeout(()=>t.classList.remove('show'),2200);
}
function updateStar(id){
  const was=favorites.has(id);if(was)favorites.delete(id);else favorites.add(id);
  save('saved',favorites);
  $$(`[data-star="${id}"]`).forEach(el=>{el.outerHTML=star(find(id))});
  utilities();if(dialog.open&&dialog.dataset.type==='favorites')savedList();
  else notify((was?'已移出收藏夹':'已加入收藏夹')+(stored?'':' · 仅在本次打开时保留'));
}
function appearanceMenu(){
  const choices=[['light','sun','浅色'],['dark','moon','深色'],['auto','appearance','跟随系统']];
  modal('外观',`<div class="appearance-choices">${choices.map(([id,symbol,label])=>
    `<button data-appearance="${id}" aria-pressed="${appearance===id}">${icon(symbol,21)}${label}${appearance===id?icon('check',19):''}</button>`).join('')}</div>`,'appearance');
}
function setTheme(value,remember=false){
  applyAppearance(value);
  if(remember){
    try{localStorage.setItem('dental-atlas.appearance',appearance)}catch{}
    dialog.close();
  }
  // Redraw only the canvas. Preserve rotation, zoom, and question progress.
  for(const v of viewers)v.paint(false);
}
systemDark.addEventListener('change',()=>{if(appearance==='auto')setTheme('auto')});
window.addEventListener('storage',e=>{if(e.key==='dental-atlas.appearance')setTheme(e.newValue)});
function utilities(){
  $('#utils').innerHTML=`<button data-do="saved" title="我的收藏" aria-label="我的收藏">${icon('star',20)}<span>我的收藏</span>${favorites.size?`<b>${favorites.size}</b>`:''}</button><button data-do="share" title="分享" aria-label="分享">${icon('share',21)}</button><button data-do="appearance" title="外观" aria-label="外观" aria-haspopup="dialog">${icon('appearance',21)}</button><button data-do="help" title="使用说明" aria-label="使用说明">${icon('help',20)}</button>`;
}
function navigation(){
  const nav=[['learn','book','图鉴学习'],['compare','compare','器械对比'],['quiz','quiz','识图练习'],['tray','scan','摆盘练习']];
  $('#nav').innerHTML=nav.map(([id,svg,text])=>`<button data-mode="${id}" ${mode===id?'aria-current="page"':''}>${icon(svg,20)}<span>${text}</span></button>`).join('');
  const group=groupOf(current);
  const titles={forceps:'拔牙钳',prostho:'修复',ortho:'正畸',implant:'种植',endo:'牙体牙髓',perio:'牙周',surgery:'<i>颌面</i>外科',pediatric:'儿牙',mucosa:'黏膜',imaging:'影像'};
  $('#series').innerHTML=ATLAS.map(g=>{
    const tray=mode==='tray'&&lastTrays[g.id];
    const label=tray?trayLabels[g.id]+'摆盘':g.name;
    const count=tray?TrayPractice.count(g.id)+' 套':g.items.length+' '+g.unit;
    return `<button data-group="${g.id}" title="${label} · ${count}" aria-label="${label}" aria-description="${count}" aria-pressed="${group===g}">${icon(g.id,29)}<strong>${titles[g.id]}</strong></button>`;
  }).join('');
  utilities();
}
function send(path){
  if(dialog.open)dialog.close();
  if(location.hash==='#'+path)route();else location.hash=path;
}
function gotoMode(v){
  if(v===mode)return;
  if(v==='tray'){send('tray/'+(lastTrays[groupOf(current).id]||trayId));return}
  send(v==='quiz'?quizPath(groupOf(current),sessions.get(groupOf(current))?.scope):v==='learn'?'learn/'+current.id:'compare/'+current.id+'/'+(current.pair||vs.id));
}
function jump(id,reset=false){
  if(reset){filter='全部';search=''}
  send('learn/'+id);
}
function clean(){
  for(const v of viewers)v.close();viewers=[];
}
function pageTop(){
  window.scrollTo(0,0);
  $('#page').scrollTop=0;
}
function route(){
  const [page,id,other]=location.hash.slice(1).split('/');
  if(dialog.open)dialog.close();clean();
  mode=['compare','quiz','tray'].includes(page)?page:'learn';
  alt=false;
  if(mode==='tray'){
    trayId=TrayPractice.valid(id)?id:'prep';
    const g=ATLAS.find(g=>g.id===TrayPractice.group(trayId));
    lastTrays[g.id]=trayId;
    if(groupOf(current)!==g){filter='全部';search=''}
    current=visited.get(g)||(g.id==='prostho'?find('crown-scissors'):g.items[0]);
    navigation();
    document.title=TrayPractice.title(trayId)+' · 口腔器械图鉴';
    TrayPractice.mount(main,trayId,send,shuffle,other==='study');
    pageTop();return;
  }
  const group=mode==='quiz'?(ATLAS.find(g=>g.id===id)||ATLAS[0]):groupOf(find(id)||all[0]);
  if(groupOf(current)!==group){filter='全部';search=''}
  if(mode==='quiz'){
    current=visited.get(group)||group.items[0];
    const scope=topics(group).find(s=>topicCodes[s]===other)||'全部';
    quiz=sessions.get(group);
    if(!quiz||quizPath(group,quiz.scope)!==quizPath(group,scope))newQuiz(pool(scope),scope);
  }else{
    current=find(id)||all[0];
    alt=!!(mode==='learn'&&current.variants&&other==='alt');
    visited.set(group,current);
    vs=group.items.find(v=>v.id===other&&v!==current)||find(current.pair)||group.items.find(v=>v!==current);
  }
  navigation();
  document.title=(mode==='quiz'?'识图练习':mode==='compare'?'器械对比':current.name)+' · 口腔器械图鉴';
  if(mode==='learn')learn();else if(mode==='compare')compare();else practice();
  pageTop();
}
function tags(item){
  if(item.primary)return `<div class="tags">
    <span>${item.area}</span><span class="atlas-pages"><a href="${item.source[1]}" target="_blank" rel="noopener" title="${item.source[0]}">${item.code} 型示例 ↗</a></span>
    ${mode==='learn'?`<button class="text quick" data-duo="${item.id}/${item.pair}">${icon('compare',15)}上下颌对比</button>`:''}</div>`;
  return `<div class="tags">${[facet(item),item.type,item.feature].filter(Boolean).map(v=>`<span>${v}</span>`).join('')}</div>`;
}
function points(v){
  return `<section class="points"><h3>${icon('scan')}识别要点</h3><ul>${v.points.map(p=>`<li>${p}</li>`).join('')}</ul></section>`;
}
function context(v,compare=false){
  if(!v.use||v.primary)return dentition(v);
  return `<section class="usage"><h3>${icon('book')}主要用途</h3><p>${v.use}</p>
    ${v.eng&&!compare?`<div class="atlas-pages">${icon('book',14)}图谱　${v.cn?'中译 5 版 p.'+v.cn+'　':''}英文 6 版 PDF p.${v.eng}</div>`:''}
    ${v.source&&!compare?`<div class="atlas-pages">${icon('book',14)}<a target="_blank" rel="noopener" href="${v.source[1]}">参考资料 · ${v.source[0]} ↗</a></div>`:''}
    ${compare?'':`<button class="text quick" data-duo="${v.id}/${v.pair}">${icon('compare',16)}与${find(v.pair).name}对比${icon('right',15)}</button>`}
  </section>`;
}
function lessons(group){
  if(group.id==='imaging')return `<div class="kit-links endo-links" aria-label="口腔影像科专题">
      <strong>${icon('book',17)}影像科器械识别</strong>
      <a href="#tray/periapical/study">根尖片 · 看图${icon('next',14)}</a>
      <a href="#tray/periapical">根尖片练习 · 24 题${icon('next',14)}</a>
      <a href="#tray/cbct/study">CBCT · 看图${icon('next',14)}</a>
      <a href="#tray/cbct">CBCT 练习 · 24 题${icon('next',14)}</a></div>
    <details class="gracey-index imaging-index">
      <summary>怎样看部件的安装位置，区分易混器械？</summary>
      <p><a href="#compare/xcp-front/xcp-back">比较前后牙定位器${icon('next',14)}</a>　观察接收器的长边和咬块方向。颜色只对应示例系统。</p>
      <p><a href="#compare/rv-sensor/psp-plate">比较有线传感器与磷光板${icon('next',14)}</a>　侧看壳体厚度，再看线缆与护线套。</p>
      <p><a href="#learn/cbct-source/alt">在整机上找射线源${icon('next',14)}</a>　蓝色高亮当前部件。转动机架，观察射线源与对面探测器的相对位置。</p>
      <p><a href="#quiz/imaging/protection">防护与警示 · 6 题${icon('next',14)}</a>　分清个人防护用品、剂量监测装置和机房标识。</p>
      <p><a href="#compare/bite-standard/bite-offset">比较两种三维咬块${icon('next',14)}</a>　从上方观察连接柱和咬合台是否错开。</p>
    </details>`;
  if(group.id==='mucosa')return `<div class="kit-links endo-links" aria-label="口腔黏膜科专题">
      <strong>${icon('book',17)}黏膜科器械识别</strong>
      <a href="#tray/mucosal-exam/study">黏膜检查 · 看图${icon('next',14)}</a>
      <a href="#tray/mucosal-exam">检查练习 · 24 题${icon('next',14)}</a>
      <a href="#tray/biopsy/study">组织活检 · 看图${icon('next',14)}</a>
      <a href="#tray/biopsy">活检练习 · 24 题${icon('next',14)}</a></div>
    <details class="gracey-index mucosa-index">
      <summary>棉拭子、细胞刷、环切器和活检钳怎么区分？</summary>
      <p><a href="#compare/oral-swab/oral-brush">比较棉头与刷毛${icon('next',14)}</a>　棉头连成一团。细胞刷有沿轴排列的刷毛，用于细胞学辅助取样。</p>
      <p><a href="#compare/biopsy-punch/biopsy-cup">比较环刃与杯口${icon('next',14)}</a>　手持环切器有一圈中空刃，杯状钳有相对的凹杯。刷检不能替代组织活检。</p>
    </details>`;
  if(group.id==='pediatric')return `<div class="kit-links endo-links" aria-label="儿童口腔科专题">
      <strong>${icon('book',17)}儿牙器械识别</strong>
      <a href="#tray/primary/study">乳牙拔除 · 看图${icon('next',14)}</a>
      <a href="#tray/primary">拔除练习 · 20 题${icon('next',14)}</a>
      <a href="#tray/sealant/study">窝沟封闭 · 看图${icon('next',14)}</a>
      <a href="#tray/sealant">封闭练习 · 24 题${icon('next',14)}</a></div>
    <details class="gracey-index pediatric-index">
      <summary>按乳牙牙位和钳型查找</summary>
      <div>${['上颌','下颌'].map(jaw=>`<div><span>${jaw}</span>${group.items.filter(it=>it.jaw===jaw).map(it=>
        `<button data-open="${it.id}" aria-pressed="${it===current}">${it.code} · ${it.name.slice(2)}</button>`).join('')}</div>`).join('')}</div>
      <p>面对患者，画面左侧为患者右侧。输入 54 或 75 等乳牙编号，可以查到图中对应的钳型。型号随厂家而异。<a href="#compare/pedo-150s/pedo-151s">对比两把通用钳${icon('next',14)}</a></p></details>`;
  if(group.id==='surgery')return `<div class="kit-links endo-links" aria-label="口腔颌面外科专题">
      <strong>${icon('book',17)}拔牙器械识别</strong>
      <a href="#tray/extraction/study">普通拔牙 · 看图${icon('next',14)}</a>
      <a href="#tray/extraction">拔牙练习 · 24 题${icon('next',14)}</a>
      <a href="#tray/wisdom/study">阻生智齿拔除 · 看图${icon('next',14)}</a>
      <a href="#tray/wisdom">智齿练习 · 32 题${icon('next',14)}</a></div>
    <details class="gracey-index surgery-index">
      <summary>按牙位看拔牙钳与配套骨锤</summary>
      <div>${[['上颌','upper-horn-r','upper-third'],['下颌','lower-horn','lower-third'],['配套','bone-mallet']].map(([name,...ids])=>
        `<div><span>${name}</span>${ids.map(id=>`<button data-open="${id}">${find(id).name}</button>`).join('')}</div>`).join('')}</div>
      <p>两套图谱示例分别用 88R 号、16 号牛角钳。下颌第三磨牙钳另列在智齿补充组。<a href="#compare/lower-horn/lower-third">并排比较下颌两把钳${icon('next',14)}</a></p></details>`;
  if(group.id==='perio'){
    const chart=new Map();
    for(const v of group.items.filter(it=>it.pattern)){
      if(!chart.has(v.site))chart.set(v.site,[]);
      chart.get(v.site).push(`<button data-open="${v.id}" aria-pressed="${current===v}">${v.pattern}</button>`);
    }
    return `<div class="kit-links endo-links" aria-label="牙周专题">
      <strong>${icon('book',17)}牙周器械识别</strong>
      <a href="#tray/supra/study">龈上洁治 · 看图${icon('next',14)}</a>
      <a href="#tray/supra">洁治练习 · 24 题${icon('next',14)}</a>
      <a href="#tray/sub/study">龈下刮治 · 看图${icon('next',14)}</a>
      <a href="#tray/sub">刮治练习 · 22 题${icon('next',14)}</a></div>
      <details class="gracey-index" ${current.pattern?'open':''}>
        <summary>Gracey 刮治器按牙面查型号</summary>
        <div>${Array.from(chart,([site,links])=>`<div><span>${site}</span>${links.join('')}</div>`).join('')}</div>
        <p>点型号可旋转观察，实物请核对柄上标号。<a href="#compare/gracey-11/gracey-13">对比 11/12 和 13/14 ${icon('next',14)}</a></p>
      </details>`;
  }
  if(group.id==='endo')return `<div class="kit-links endo-links" aria-label="牙体牙髓专题">
    <strong>${icon('book',17)}根管治疗全套</strong>
    <a href="#tray/rootcanal/study">看图学习 · 41 项${icon('next',14)}</a>
    <a href="#tray/rootcanal">全套练习 · 41 题${icon('next',14)}</a>
    <a href="#compare/k-file/h-file">K 锉与 H 锉${icon('next',14)}</a>
    <a href="#tray/operative/study">牙体充填 · 16 项${icon('next',14)}</a></div>`;
  if(group.id==='implant')return `<div class="kit-links" aria-label="种植专题">
    <strong>${icon('book',17)}上颌窦提升工具包</strong>
    <a href="#tray/crestal/study">内提升 · 14 件${icon('next',14)}</a><a href="#tray/lateral/study">外提升 · 10 件${icon('next',14)}</a>
    <a href="#tray/augmentation/study">骨与软组织 · 8 件${icon('next',14)}</a></div>`;
  if(group.id==='prostho')return `<div class="kit-links" aria-label="修复专题">
    <strong>${icon('book',17)}修复器械辨认</strong><a href="#tray/restoration/study">看图学习 · 8 件${icon('next',14)}</a>
    <a href="#compare/splitter-straight/splitter-angled">直、弯破冠挺${icon('next',14)}</a>
    <a href="#compare/peeso/gates">P 钻与 G 钻${icon('next',14)}</a></div>`;
  return '';
}
function learn(){
  const v=current,g=groupOf(v);
  const placeholder=g.id==='pediatric'?'搜索名称、型号或乳牙牙位':v.use?'搜索器械、别名或用途':'搜索器械名称或牙位';
  main.innerHTML=`<article class="study panel">
    <div id="model"></div>
    <div class="info">
      <div class="meta">${tags(v)}${star(v)}</div>
      <div class="title"><h1>${v.name}</h1></div>
      <p class="english" lang="en">${v.en}</p>
      ${v.variants?`<div class="variants" role="group" aria-label="${g.id==='imaging'?'部件位置':'器械型号'}">${v.variants.map((name,i)=>`<button data-variant="${i}" aria-pressed="${alt===!!i}">${name}</button>`).join('')}</div>`:''}${points(v)}${context(v)}
      <div class="pager"><button data-step="-1" class="btn">${icon('prev',17)}上一${g.unit}</button><span id="count" aria-live="polite"></span><button data-step="1" class="btn primary">下一${g.unit}${icon('next',17)}</button></div>
    </div>
  </article>
  <section class="library ${g.id} ${v.use?'by-area':''}"><div class="libhead">
      <div class="libtitle"><h2>${['imaging','mucosa','pediatric'].includes(g.id)?g.name:g.name.replace('口腔','')}图鉴</h2><span class="total" aria-live="polite"></span></div>
      <div class="filters" role="group" aria-label="筛选器械">${['全部',...topics(g)].map(x=>`<button aria-pressed="${filter===x}" data-filter="${x}">${x}</button>`).join('')}</div>
      <label class="search">${icon('search',18)}<input type="search" placeholder="${placeholder}" aria-label="${placeholder}" autocomplete="off" maxlength="48"></label>
    </div>${lessons(g)}<div class="grid" id="cards"></div>
  </section>`;
  const view=new Viewer($('#model'),alt?{...v,alt}:v,g,{labels,onLabels:value=>{labels=value}});
  viewers.push(view);
  const field=$('.search input');field.value=search;
  field.addEventListener('input',e=>{search=e.target.value;list()});
  field.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing&&subset.length)jump(subset[0].id)});
  list();
}
const norm=s=>s.toLowerCase().normalize('NFKC').replaceAll('粘膜','黏膜').replace(/牙位|[\s、（）()侧#号]/g,'');
function list(){
  const g=groupOf(current);
  const q=norm(search.trim());
  subset=g.items.filter(it=>{
    if(filter!=='全部'&&facet(it)!==filter)return false;
    if(!q)return true;
    if(it.teeth&&/^\d{2}$/.test(q))return it.teeth.includes(+q);
    const text=[it.name,it.en,it.alias,facet(it)+(it.region||''),it.type,it.feature,g.name,it.use,...(it.parts||[]),...(it.teeth||[]).map(String)];
    return text.some(s=>s&&norm(s).includes(q));
  });
  $$('.filters button').forEach(el=>el.setAttribute('aria-pressed',el.dataset.filter===filter));
  $('.total').textContent=subset.length+' '+g.unit;
  const pos=subset.indexOf(current),paging=pos>=0&&subset.length>1?subset:g.items;
  $('#count').innerHTML=`<strong>${pad(paging.indexOf(current)+1)}</strong><i>/</i>${pad(paging.length)}`;
  $('#cards').innerHTML=subset.length?subset.map(it=>`
    <button data-item="${it.id}" class="card" aria-pressed="${it===current}">
      <span class="no">${it.no}</span>${it===current?`<span class="selected">${icon('check',13)}</span>`:favorites.has(it.id)?`<span class="saved">${icon('star',15)}</span>`:''}
      ${thumb(it)}<span class="card-name">${it.name}</span>
    </button>`).join(''):`<div class="empty">没有找到匹配的器械<button class="text" data-do="clear">清除筛选</button></div>`;
}
function step(dir){
  const arr=subset.includes(current)&&subset.length>1?subset:groupOf(current).items;
  jump(arr[(arr.indexOf(current)+dir+arr.length)%arr.length].id);
}
function compare(){
  const duo=[current,vs],g=groupOf(current);
  const mirror=current.id.slice(0,-1)===vs.id.slice(0,-1)&&current.side&&vs.side;
  const difference=mirror?'切换到「辨侧」，对照单个尖突所在的颊侧。面对患者时，患者右侧在画面左边。':
    current.pair===vs.id?current.difference:vs.pair===current.id?vs.difference:
    current.use?`先看整体轮廓，再选「局部特写」。分别找出${current.name}的${current.parts[0]}和${vs.name}的${vs.parts[0]}。`:
    current.jaw!==vs.jaw?'先切到侧面对照钳喙与钳柄的夹角，再用钳喙特写检查两侧是否对称。':
    '切到「钳喙特写」，比较两者的喙缘宽度、尖突的位置和形状，再从侧面看转折。';
  const pick=(v,i)=>`<div class="pick"><select aria-label="选择第 ${i+1} ${g.unit}器械" data-pick="${i}">${g.items.map(it=>`<option value="${it.id}" ${it===v?'selected':''} ${it===duo[1-i]?'disabled':''}>${it.name}</option>`).join('')}</select>${icon('down')}</div>`;
  const suggestions=g.suggestions||[['upper-molar-r','upper-molar-l','上颌左右磨牙钳'],['upper-third','upper-root','第三磨牙钳与根钳'],['lower-anterior','lower-premolar','下颌前牙钳与前磨牙钳'],['lower-molar','lower-horn','下颌磨牙钳与牛角钳'],['upper-horn-r','upper-horn-l','上颌左右牛角钳']];
  main.innerHTML=`<section class="compare">
    <div class="compare-head"><h1>器械对比</h1><button class="sync" aria-pressed="${sync}" data-do="sync">${icon('link',17)}同步视角<i></i></button></div>
    <div class="pairs">${duo.map((it,i)=>`<article class="panel"><div class="pickrow">${pick(it,i)}${star(it)}</div><div id="pane${i}"></div><div class="pairtext">${tags(it)}${points(it)}${context(it,true)}</div></article>`).join('')}</div>
    <p class="difference">${icon('bulb',21)}<span><b>怎么区分</b>${difference}</span></p>
    <section class="suggestions"><h2>易混组合</h2><div>${suggestions.filter(s=>find(s[0])&&find(s[1])).map(([a,b,t])=>`<button class="btn" data-duo="${a}/${b}">${t}</button>`).join('')}</div></section></section>`;
  duo.forEach((v,i)=>{
    const view=new Viewer($('#pane'+i),v,g,{small:true,view:mirror?'orient':'iso',change:(u,kind)=>{
      if(sync)viewers[1-i]?.sync(u,kind);
    }});viewers.push(view);
  });
  $$('[data-pick]').forEach(p=>p.addEventListener('change',()=>send('compare/'+$$('[data-pick]').map(el=>el.value).join('/'))));
}
function shuffle(arr){
  arr=[...arr];
  for(let i=arr.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}
  return arr;
}
function choices(v){
  const entries=groupOf(v).items;
  const similar=entries.filter(it=>facet(it)===facet(v)&&it!==v);
  const mirror=v.side?entries.find(it=>it.side===-v.side&&it.shape===v.shape):undefined;
  const options=[...new Set([v,mirror,find(v.pair),...shuffle(similar),...shuffle(entries)].filter(Boolean))];
  return shuffle(options.slice(0,4));
}
function newQuiz(pool=groupOf(current).items,scope='全部'){
  if(!pool.length)return;
  quiz={pool,scope,round:shuffle(pool).map(v=>({item:v,choices:choices(v)})),index:0};
  sessions.set(groupOf(current),quiz);
}
function practice(){
  clean();
  const {round,index,scope}=quiz;
  if(index>=round.length){summary();return}
  const q=round[index],done=!!q.answer;
  const hits=round.filter(x=>x.answer===x.item).length;
  main.innerHTML=`<section class="practice">
    <div class="qhead"><h1>识图练习</h1><button class="btn" data-do="range">${scope} · ${round.length} 题${icon('down',15)}</button><span class="score">${icon('check',17)}已答对 ${hits} 题</span></div>
    <article class="panel study question"><div id="model"></div>
    <div class="info"><div class="progress"><span>第 <b>${index+1}</b> / ${round.length} 题</span><progress max="${round.length}" value="${index+Number(done)}"></progress></div>
      <h2>${groupOf(q.item).quizPrompt}</h2>
      <div class="answers">${q.choices.map((it,i)=>{
        const status=!done?'':it===q.item?'correct':it===q.answer?'incorrect':'';
        return `<button data-option="${i}" ${done?'disabled':''} class="${status}"><span>${'ABCD'[i]}</span>${it.name}${status?icon(status==='correct'?'check':'close'):''}</button>`;
      }).join('')}</div>
      <div aria-live="polite" class="feedback">${done?`<strong class="${q.answer===q.item?'ok':'miss'}">${q.answer===q.item?'答对了':'正确答案是'+q.item.name}</strong><p>${q.item.points.join('')}</p>
        <button class="btn primary" data-do="continue">${index===round.length-1?'查看成绩':'下一题'}${icon('right',17)}</button>`:
        `<button class="text" data-do="clue" aria-expanded="${!!q.clue}">${icon('bulb',17)}${q.clue?'收起提示':'给我提示'}</button><p ${q.clue?'':'hidden'}>${q.item.clue}</p>`}</div>
    </div></article>
    <div class="qfoot"><span>${groupOf(q.item).id==='imaging'?'转动模型或查看局部特写，观察开口、接线和支撑结构。':q.item.use?'旋转模型或切到局部特写，观察工作端和连接方式。':'可旋转模型、查看侧面或放大钳喙。左右按患者方向判断。'}</span><button class="text" data-do="review">错题本（${wrong.size}）</button></div>
  </section>`;
  viewers.push(new Viewer($('#model'),q.item,groupOf(q.item),{quiz:true}));
}
function answer(i){
  const q=quiz.round[quiz.index];
  if(!q||q.answer||!q.choices[i])return;
  q.answer=q.choices[i];const correct=q.answer===q.item;
  if(correct)wrong.delete(q.item.id);else wrong.add(q.item.id);
  save('review',wrong);
  // Keep the student's chosen viewing angle when revealing the answer.
  const v=viewers[0],before={view:v.view,rot:v.rot,zoom:v.zoom,pan:v.pan,moved:v.moved};
  practice();
  const next=viewers[0];next.preset(before.view,false);Object.assign(next,before);next.paint(false);
  if(innerWidth<800)$('.feedback').scrollIntoView({block:'nearest'});
}
function summary(){
  const misses=quiz.round.filter(q=>q.item!==q.answer);
  const n=quiz.round.length,hits=n-misses.length;
  main.innerHTML=`<section class="panel results"><div class="badge">${icon('quiz',30)}</div><h1>本轮练习完成</h1>
    <div class="grade">${hits}<span> / ${n}</span></div>
    <p>答对 ${hits} 题，正确率 ${Math.round(100*hits/n)}%</p>
    <div class="finish">${misses.length?'<button class="btn primary" data-do="retry">重练本轮错题</button>':''}<button class="btn ${misses.length?'':'primary'}" data-do="again">再练一轮</button><button class="btn" data-do="range">更换练习范围</button><button class="btn" data-mode="learn">回到图鉴</button></div>
    ${misses.length?`<div class="mistakes"><h2>本轮错题</h2>${misses.map(q=>`<button class="listrow" data-open="${q.item.id}">${thumb(q.item)}<span><strong>${q.item.name}</strong><small>你选了${q.answer.name}</small></span>${icon('next')}</button>`).join('')}</div>`:''}</section>`;
}
function modal(title,html,type=''){
  dialog.dataset.type=type;
  dialog.innerHTML=`<div class="modal-head"><h2 id="dialog-title">${title}</h2><button class="tool" data-do="close" aria-label="关闭">${icon('close')}</button></div><div class="modal-body">${html}</div>`;
  for(const link of $$('a[href]',dialog)){link.target='_blank';link.rel='noopener'}
  if(!dialog.open)dialog.showModal();
}
function savedList(review=false){
  const list=[...(review?wrong:favorites)].map(find);
  modal((review?'错题本':'我的收藏')+' · '+list.length,`
    ${list.length?list.map(it=>`<div class="savedrow"><button class="listrow" data-open="${it.id}">${thumb(it)}<span><strong>${it.name}</strong><small>${[it.type||it.area,it.feature||it.parts?.[0]].filter(Boolean).join(' · ')}</small></span></button>${star(it)}</div>`).join(''):`<p class="empty">${review?'还没有错题。答错的器械会出现在这里，重新答对就会移出。':'点器械名称旁的星标，就能把它加入收藏夹。'}</p>`}
    ${list.length?`<button class="btn primary wide" data-pool="${review?'review':'saved'}">${review?'重练错题':'练习已收藏器械'}${icon('right',17)}</button>`:''}
    <p class="tiny">${stored?'记录只保存在当前浏览器。':'当前浏览器未允许存储，记录只在本次打开时保留。'}</p>`,review?'review':'favorites');
}
function pool(key){
  const v=groupOf(current).items;
  if(key==='全部')return v;
  if(key==='saved')return [...favorites].map(find);
  if(key==='review')return [...wrong].map(find);
  return v.filter(it=>facet(it)===key);
}
function ranges(){
  const group=groupOf(current);
  const ranges=[['全部','全部'+group.name],...topics(group).map(x=>[x,x+(group.id==='forceps'?'牙钳':'')]),['saved','我的收藏'],['review','错题本']];
  modal('选择练习范围',`<p>选择后会开始一轮新练习。收藏和错题可跨分类复习。</p><div class="ranges">${ranges.map(([k,name])=>{
    const n=pool(k).length;
    return `<button class="btn" data-pool="${k}" ${!n?'disabled':''}>${name}<span>${n} 题</span>${icon('next',16)}</button>`;
  }).join('')}${trayLabels[group.id]?`<button class="btn" data-mode="tray">${trayLabels[group.id]}整盘识别<span>${TrayPractice.count(group.id)} 套</span>${icon('next',16)}</button>`:''}</div>`);
}
function start(pool,name){
  if(!pool.length)return;
  if(dialog.open)dialog.close();newQuiz(pool,name);
  const dest=quizPath(groupOf(current),name);
  if(mode!=='quiz'||location.hash!=='#'+dest)send(dest);else{practice();pageTop()}
}
function sourcesFor(id){
  return Object.values(ATLAS.find(g=>g.id===id).sources)
    .map(([label,url])=>`<a target="_blank" rel="noopener" href="${url}">${label}</a>`).join('、');
}
function help(){
  modal('使用说明与资料来源',`<div class="docs">
    <h3>怎样观察</h3>
    <p>拖动旋转，滚轮或双指缩放。按住 Shift 拖动或用双指平移，双击复位。选中模型后可用方向键旋转、加减键缩放，Home 键复位。</p>
    <p>先看侧面轮廓，再看钳喙特写。左右型可切到「辨侧」，模型按面对患者的方向摆放。<b>画面左侧对应患者右侧。</b>自由旋转后请重新点「辨侧」恢复方向。</p>
    <p>修复器械可按印模制取、牙体预备、固定修复、义齿制作、数字化和桩道预备筛选。点第一个部件标注查看特写。进入识图练习，点题数按钮可单练一个场景，再点分享即可生成该专题的练习链接。</p>
    <h3>摆盘练习</h3>
    <p>影像科分根尖片拍摄、CBCT 检查两套。图鉴中部分条目可切换到整机、支架或组装位置，蓝色标出对应部件。每套有 18 道专项题和 6 道共用的防护与警示题。第 4 组是辅助辨认，图中用品不表示各项检查都需使用。</p>
    <p>黏膜科有口腔黏膜检查、口腔黏膜活检两套自编练习。检查盘后两组为辅助项目。活检盘第 2 组可以同时放大工作端。各组为辨认而编排，顺序不表示临床步骤。</p>
    <p>儿牙有乳牙拔除和窝沟封闭两套练习。乳牙拔除是自编辨认组合，最后一组比较 6 种乳牙钳。窝沟封闭前两组为图谱 16 项，另有 8 项补充。两套均可分组看图、查看局部特写和重练错题。</p>
    <p>颌面外科有普通拔牙和阻生智齿拔除两套练习，前两组保留图谱示例，末组为补充题。点「看图学习」可切换分组，点「放大观察」可先看局部再确认答案。图中的弯向标记不指患者牙位。</p>
    <p>牙周有龈上洁治和龈下刮治两套，每套分两组连续答题，单独保存最高分。点「看图学习」可分组查器械，点「放大观察」可看工作端。牙周图鉴中还能按牙面查 Gracey 型号。</p>
    <p>牙体牙髓有六套练习。根管全套按隔离、检查与开髓、测长与预备、干燥与充填四组自动换盘。看图学习时点分组即可跳转，答题时可先点「放大观察」再选器械，确认编号后计分。开髓盘、充填盘还可分别按图谱练习。</p>
    <p>正畸图鉴包括弓丝钳、分牙带环、托槽粘接、结扎、拆除和矫治附件。切换到正畸分类再选「摆盘练习」，可以选择正畸分牙、托槽粘接、弓丝结扎及带环托槽拆除。</p>
    <p>种植图鉴分为设备导向、备洞器械、测量维护、连接驱动、种植组件、印模转移、骨与软组织、窦内提升和窦外提升。点「上颌窦提升工具包」下的内提升或外提升，可按编号看图学习。手用器械与机用工具按辨认目的组合，名称和配置可能因系统而异。</p>
    <p>选择器械盘后，按题目点选盘中的器械或材料。选择「看图学习」可以逐件查看名称和辨认特征。各套摆盘分别计分，答完可单练本轮错题，成绩与单件识图的错题本分开保存。</p>
    <h3>牙位和编号</h3>
    <p>蓝色标出示例牙位。按 FDI 两位数记录恒牙，第一位 1、2、3、4 依次指患者右上、左上、左下、右下，第二位从中线向后数。乳牙用 5、6、7、8 表示右上、左上、左下、右下，第二位从中线向后数 1 至 5。儿牙中搜索 54 可查右上第一乳磨牙的示例钳型。搜索 16 可找到对应右上第一磨牙的器械。图鉴序号仅用于浏览，和厂商货号无关。</p>
    <h3>学习范围</h3>
    <p>本版共 363 件，包括 42 件口腔影像科设备、部件及用品、24 件口腔黏膜科器械及用品、28 件儿童口腔科器械、材料及装置、32 件口腔颌面外科器械及材料、40 件牙周器械及材料、52 件牙体牙髓器械及材料、14 把成人拔牙钳、41 件口腔修复器械、34 件正畸器械及附件、56 件种植器械及组件。不同厂家的结构、弯度和命名可能有差异。三维模型为原创教学示意，比例和细节有所简化，颜色、色环与刻度仅作示意。内容未经独立临床审校，仅供辨认学习，不能作为临床选械、操作、比色或加工依据。</p>
    <h3>口腔影像科器械</h3><ul>
      <li>参考 Boyd《口腔器械图谱》中译第 5 版第 342、344、347、352–353、363–364、366–367 页及英文第 6 版 PDF 第 382–383、386–392、400–405、409 页。示例包含不同接收方式和机型，外形、位置和配色依产品而异。</li>
      <li>设备和附件图示参考${sourcesFor('imaging')}。</li></ul>
    <h3>口腔黏膜科器械</h3><ul>
      <li>口镜、棉用镊及外科器械参考 Boyd 中译第 5 版第 2、4、248–259 页及英文第 6 版 PDF 第 25、27–28、284–298 页。两套均为教学选编，包含备选器械及辅助用品。</li>
      <li>专题资料见${sourcesFor('mucosa')}。</li></ul>
    <h3>儿童口腔科器械</h3><ul>
      <li>对照 Boyd《口腔器械图谱》中译第 5 版第 21、23、30、35、126、198–199、206、295 页及英文第 6 版 PDF 第 49、51、59、65、81–82、165–166、231–233、240、335–336 页。乳牙钳按类别简化，牙位图用于理解分类。外观相似的材料请以实物标签为准。</li>
      <li>补充参考${sourcesFor('pediatric')}。</li></ul>
    <h3>口腔颌面外科器械</h3><ul>
      <li>对照 Boyd《口腔器械图谱》中译第 5 版第 36、52、246–259、272–297 页及英文第 6 版 PDF 第 66–67、85–86、281–298、308–337 页。前两组为图谱原盘分组，末组为补充练习。图谱原盘中的 16 号钳与第三磨牙钳分开学习。</li>
      <li>补充参考${sourcesFor('surgery')}。模型用于识别，具体型号请查实物标识。</li></ul>
    <h3>牙周器械</h3><ul>
      <li>对照 Boyd《口腔器械图谱》中译第 5 版第 174–195、262–268 页及英文第 6 版 PDF 第 211–230、299–306 页。两套练习按辨认主题编排，具体依据见各盘下方。</li>
      <li>补充参考${sourcesFor('perio')}。刃缘和刻度作了放大。实物型号需核对器械标识。</li></ul>
    <h3>牙体牙髓器械</h3><ul>
      <li>Boyd《口腔器械图谱》中译第 5 版，第 7–9 章及第 11 章。根管器械及摆盘见第 146–171 页，英文第 6 版 PDF 第 185–210 页。单件图鉴另列检查和辅助器械的对应页码。</li>
      <li>补充资料包括${sourcesFor('endo')}。手用锉放大了刃纹，颜色只作示意。请结合实物包装辨认材料和型号。</li></ul>
    <h3>种植器械参考资料</h3><ul>
      <li>Boyd《口腔器械图谱》中译第 5 版第 52、183、262、293–294 页，英文第 6 版 PDF 第 85–86、219、299–300、333–335 页。整盒器械另参考厂商图解拆分学习。</li>
      <li>参考资料包括${sourcesFor('implant')}。上颌窦提升参考 Hiossen 第 90–95 页及 devemed 第 6–9 页。不同系统的接口与色标可能不同。</li></ul>
    <h3>正畸器械参考资料</h3><ul>
      <li>Boyd《口腔器械图谱》中译第 5 版第 14 章，第 210–244 页。英文第 6 版 Dental Instruments: A Pocket Guide 第 14 章，PDF 第 242–280 页。单件页标明对应页码，支抗钉按英文版补入。口内扫描仪可在修复图鉴查看。</li>
      <li>另对照 HuFriedyGroup 的<a href="https://catalog.hu-friedy.com/orthodontic/files/basic-html/page18.html">末端切断钳</a>、<a href="https://catalog.hu-friedy.com/product/files/basic-html/page386.html">正畸多用钳</a>、<a href="https://catalog.hu-friedy.com/orthodontic/files/basic-html/page21.html">托槽拆除钳</a>和<a href="https://catalog.hu-friedy.com/orthodontic/files/basic-html/page28.html">带环推压器</a>。同名器械有不同设计，外形只代表本例。</li></ul>
    <h3>口腔修复器械参考资料</h3><ul>
      <li>修复专题另参考${sourcesFor('prostho')}。G 钻见中译第 5 版第 158 页、英文第 6 版 PDF 第 197 页。P 钻、G 钻与成套纤维桩钻按不同结构辨认。</li>
      <li>Boyd《口腔器械图谱》中译第 5 版，第 71、78、133–136、138–139、142–143、326、328、331 页。英文第 6 版 Dental Instruments: A Pocket Guide，PDF 第 104–105、112–113、173、175–180、182–184、363–366、369–370 页。</li>
      <li>《口腔修复学》第 9 版，第 34、38 页，第 126–127 页，第 196、200 页和第 292–295、305、335–337 页。重点参考图 3-5-1、图 5-3-1、图 6-5-14、图 6-5-22、图 6-5-23 和表 9-0-1。</li>
      <li>Medesy 的<a href="https://www.medesy.it/en/products/perforated-impression-tray-with-retention-rim/">有孔托盘</a>、<a href="https://www.medesy.it/en/products/plaster-and-alginate-spatula/">调拌刀</a>、<a href="https://www.medesy.it/en/products/gingival-cord-packer/">排龈器</a>、<a href="https://www.medesy.it/en/products/miller-paper-tweezers/">咬合纸夹</a>、<a href="https://www.medesy.it/en/products/cement-spatula/">水门汀调拌刀</a>和<a href="https://www.medesy.it/en/products/wax-knife/">蜡刀</a>。</li>
      <li><a href="https://www.solventum.com/en-us/home/v/v000182947/">Solventum 印模材料分配器</a>、<a href="https://osungusa.com/products/willis-gauge-premium-osung-dental-wlg1">Osung 垂直距离测量尺</a>、<a href="https://www.bashadent.com/index.php?id=NDI5&amp;lan=ZW4%3D&amp;op=ZGlzcGxheV9wcm9kdWN0X2RldGFpbHM%3D&amp;page=cHJvZHVjdA%3D%3D">Bashadent 手动去冠器</a>。</li>
    </ul>
    <h3>拔牙钳参考资料</h3><ul>
      <li>《口腔颌面外科学》第 9 版，第 4 章第 1 节，第 66、72 页。牙钳构造、分类及牛角钳。</li>
      <li><a href="https://www.shsmu.edu.cn/__local/9/57/AE/900A08DB0B5E21982403EA3FC99_25C51BF4_D2335.pdf#page=9" target="_blank" rel="noopener">上海交通大学医学院《口外实训教材》</a>，实验三，拔牙器械识别。</li>
      <li><a href="https://faculty.uobasrah.edu.iq/uploads/teaching/1663569336.pdf#page=2" target="_blank" rel="noopener">巴士拉大学 Ahmed Al-Marashi 拔牙钳讲义</a>，图 1–12，上下颌钳的外形及变型。</li>
      <li><a href="https://www.medesy.it/en/products/english-pattern-tooth-forceps/" target="_blank" rel="noopener">Medesy 英式拔牙钳目录</a>，牙位分类和根钳形态。</li>
      <li><a href="https://catalog.hu-friedy.com/surgical/files/basic-html/page66.html" target="_blank" rel="noopener">HuFriedyGroup 器械目录</a>，左右型上颌分叉喙钳。另见<a href="https://iunajaf.edu.iq/Gradual/Publicationoflectures/uploadsPdf/7%2B8_General_arrangement_for_extraction_and_Dental_forceps_types%3D%3D7%2B8%3D%3D%3D2022.pdf%20-%202023.04.29%20-%2008.16.17am.pdf#page=18" target="_blank" rel="noopener">拔牙钳分类讲义</a>。</li>
    </ul><p class="tiny">收藏和错题仅保存在本机浏览器，分享链接不包含个人学习记录。网站使用本地三维绘制程序和 qrcode-generator（MIT）。</p>
    </div>`,'help');
}
function share(){
  const study=mode==='tray'&&!!$('.study-tray');
  const path=mode==='tray'?'tray/'+trayId+(study?'/study':''):mode==='learn'?'learn/'+current.id+(alt?'/alt':''):mode==='compare'?'compare/'+current.id+'/'+vs.id:quizPath(groupOf(current),quiz.scope);
  const url=(location.protocol==='https:'?location.href.split('#')[0].split('?')[0]:publicBase)+'#'+path;
  const qr=qrcode(0,'M');qr.addData(url);qr.make();
  modal('分享学习页',`<div class="sharebox"><p>${mode==='tray'?TrayPractice.title(trayId).replace('整盘识别',study?'看图学习':'整盘识别'):mode==='quiz'?groupOf(current).name+' · '+(topicCodes[quiz.scope]?quiz.scope:'识图练习'):current.name+(alt?' · '+current.variants[1]:'')+(mode==='compare'?' 与 '+vs.name:'')}</p>
    ${qr.createSvgTag(5,20)}<p class="tiny">用手机扫码打开，或复制链接发给同学。</p>
    <input readonly aria-label="页面链接"><button class="btn primary wide" data-do="copy">${icon('copy',17)}复制链接</button></div>`,'share');
  $('.sharebox input').value=url;
}
async function copy(){
  const input=$('.sharebox input');let ok=false;
  try{await navigator.clipboard.writeText(input.value);ok=true}catch{
    input.select();try{ok=document.execCommand('copy')}catch{}
  }
  if(ok){dialog.close();notify('已复制学习页链接')}else{input.select();$('.sharebox button').textContent='链接已选中，请手动复制'}
}
const actions={
  appearance:appearanceMenu,saved:()=>savedList(),review:()=>savedList(true),share,copy,help,range:ranges,
  close:()=>dialog.close(),
  clear(){search='';filter='全部';$('.search input').value='';list()},
  sync(){sync=!sync;$('.sync').setAttribute('aria-pressed',sync);if(sync)viewers[1].sync(viewers[0],'transform')},
  clue(){
    const q=quiz.round[quiz.index];q.clue=!q.clue;
    const b=$('[data-do="clue"]');b.setAttribute('aria-expanded',q.clue);
    b.innerHTML=icon('bulb',17)+(q.clue?'收起提示':'给我提示');
    $('.feedback p').hidden=!q.clue;
  },
  continue(){quiz.index++;practice();pageTop()},
  retry(){start(quiz.round.filter(q=>q.item!==q.answer).map(q=>q.item),'本轮错题')},
  again(){start(quiz.pool,quiz.scope)}
};
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||b.disabled)return;
  const d=b.dataset;
  if(d.appearance)setTheme(d.appearance,true);
  if(d.do)actions[d.do]?.();
  if(d.group)switchSeries(d.group);
  if(d.mode)gotoMode(d.mode);
  if(d.star)updateStar(d.star);
  if(d.step)step(+d.step);
  if(d.filter){
    filter=d.filter;list();
    if(subset.length&&!subset.includes(current))jump(subset[0].id);
  }
  if(d.variant!==undefined&&current.variants)send('learn/'+current.id+(d.variant==='1'?'/alt':''));
  if(d.item)jump(d.item);
  if(d.open)jump(d.open,true);
  if(d.duo)send('compare/'+d.duo);
  if(d.option!==undefined)answer(+d.option);
  if(d.pool)start(pool(d.pool),({saved:'收藏',review:'错题'})[d.pool]||d.pool);
});
document.addEventListener('keydown',e=>{
  if(dialog.open||e.altKey||e.ctrlKey||e.metaKey||e.isComposing||e.repeat)return;
  const full=viewers.find(v=>v.root.classList.contains('full'));
  if(full){if(e.key==='Escape')full.fullscreen(false);return}
  if(e.target.matches('select,input,textarea,canvas'))return;
  if(mode==='learn'&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();step(e.key==='ArrowLeft'?-1:1)}
  if(mode==='quiz'&&/^[1-4]$/.test(e.key))answer(+e.key-1);
});
dialog.addEventListener('click',e=>{if(e.target===dialog){
  const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
}});
$('#foot').innerHTML=`<span>三维模型仅供器械辨认学习</span><div><button data-do="help">使用说明与资料来源</button><a target="_blank" rel="noopener" href="https://github.com/1748982597ylx-beep/dental-instruments">GitHub</a></div>`;
window.addEventListener('hashchange',route);route();
})();
