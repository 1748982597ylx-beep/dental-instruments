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
let filter='全部',search='',subset=[],stored=true;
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
function utilities(){
  $('#utils').innerHTML=`<button data-do="saved" title="我的收藏" aria-label="我的收藏">${icon('star',18)}<span>我的收藏</span>${favorites.size?`<b>${favorites.size}</b>`:''}</button><i></i><button data-do="share" title="分享" aria-label="分享">${icon('share',19)}</button><button data-do="help" title="使用说明" aria-label="使用说明">${icon('help',20)}</button>`;
}
function navigation(){
  const nav=[['learn','book','图鉴学习'],['compare','compare','器械对比'],['quiz','quiz','识图练习']];
  $('#nav').innerHTML=nav.map(([id,svg,text])=>`<button data-mode="${id}" ${mode===id?'aria-current="page"':''}>${icon(svg,19)}${text}</button>`).join('');
  utilities();
}
function send(path){
  if(dialog.open)dialog.close();
  if(location.hash==='#'+path)route();else location.hash=path;
}
function gotoMode(v){
  if(v===mode)return;
  send(v==='quiz'?'quiz':v==='learn'?'learn/'+current.id:'compare/'+current.id+'/'+(current.pair||vs.id));
}
function jump(id,reset=false){
  if(reset){filter='全部';search=''}
  send('learn/'+id);
}
function clean(){
  for(const v of viewers)v.close();viewers=[];
}
function route(){
  const [page,id,other]=location.hash.slice(1).split('/');
  if(dialog.open)dialog.close();clean();
  mode=['compare','quiz'].includes(page)?page:'learn';
  if(mode!=='quiz'){
    const selected=find(id)||all[0];
    if(groupOf(current)!==groupOf(selected)){filter='全部';search=''}
    current=selected;
    vs=find(other)!==current&&find(other)||find(current.pair)||groupOf(current).items.find(v=>v!==current);
  }
  navigation();
  document.title=(mode==='quiz'?'识图练习':mode==='compare'?'器械对比':current.name)+' · 口腔器械图鉴';
  if(mode==='learn')learn();else if(mode==='compare')compare();else{if(!quiz)newQuiz();practice()}
  window.scrollTo(0,0);
}
function tags(item){
  return `<div class="tags">${[item.jaw,item.type,item.feature].filter(Boolean).map(v=>`<span>${v}</span>`).join('')}</div>`;
}
function points(v){
  return `<section class="points"><h3>${icon('scan')}识别要点</h3><ul>${v.points.map(p=>`<li>${p}</li>`).join('')}</ul></section>`;
}
function learn(){
  const v=current,g=groupOf(v);
  main.innerHTML=`<article class="study panel">
    <div id="model"></div>
    <div class="info">
      <div class="title"><h1>${v.name}</h1>${star(v)}</div>
      <p class="english" lang="en">${v.en}</p>
      ${tags(v)}${points(v)}${dentition(v)}
      <div class="pager"><button data-step="-1" class="btn">${icon('left',18)}上一${g.unit}</button><span id="count" aria-live="polite"></span><button data-step="1" class="btn primary">下一${g.unit}${icon('right',18)}</button></div>
    </div>
  </article>
  <section class="library"><div class="libhead">
      <div class="libtitle">${ATLAS.length===1?`<h2>${g.name}图鉴</h2>`:`<select class="group" aria-label="器械分类">${ATLAS.map(o=>`<option value="${o.id}" ${o===g?'selected':''}>${o.name}</option>`).join('')}</select>`}<span class="total"></span></div>
      <div class="filters">${['全部',...new Set(g.items.map(it=>it.jaw).filter(Boolean))].map(x=>`<button aria-pressed="${filter===x}" data-filter="${x}">${x}</button>`).join('')}</div>
      <label class="search">${icon('search',18)}<input type="search" placeholder="搜索器械名称或牙位" aria-label="搜索器械名称或牙位" autocomplete="off" maxlength="48"></label>
    </div><div class="grid" id="cards"></div>
  </section>`;
  const view=new Viewer($('#model'),v,g,{labels,onLabels:value=>{labels=value}});
  viewers.push(view);
  const field=$('.search input');field.value=search;
  field.addEventListener('input',e=>{search=e.target.value;list()});
  field.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing&&subset.length)jump(subset[0].id)});
  $('.group')?.addEventListener('change',e=>jump(ATLAS.find(gr=>gr.id===e.target.value).items[0].id,true));
  list();
}
const norm=s=>s.toLowerCase().normalize('NFKC').replace(/牙位|[\s、（）()侧#号]/g,'');
function list(){
  const g=groupOf(current);
  const q=norm(search.trim());
  subset=g.items.filter(it=>{
    if(filter!=='全部'&&it.jaw!==filter)return false;
    if(!q)return true;
    if(/^\d{2}$/.test(q))return it.teeth.includes(+q);
    return [it.name,it.en,it.alias,it.jaw+it.region,it.type,it.feature,g.name,...it.teeth.map(String)].some(s=>norm(s).includes(q));
  });
  $$('.filters button').forEach(el=>el.setAttribute('aria-pressed',el.dataset.filter===filter));
  $('.total').textContent=subset.length;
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
    current.jaw!==vs.jaw?'先切到侧面对照钳喙与钳柄的夹角，再用钳喙特写检查两侧是否对称。':
    '切到「钳喙特写」，比较两者的喙缘宽度、尖突的位置和形状，再从侧面看转折。';
  const pick=(v,i)=>`<div class="pick"><select aria-label="选择第 ${i+1} ${g.unit}器械" data-pick="${i}">${g.items.map(it=>`<option value="${it.id}" ${it===v?'selected':''} ${it===duo[1-i]?'disabled':''}>${it.name}</option>`).join('')}</select>${icon('down')}</div>`;
  const suggestions=[['upper-molar-r','upper-molar-l','上颌左右磨牙钳'],['upper-third','upper-root','第三磨牙钳与根钳'],['lower-anterior','lower-premolar','下颌前牙钳与前磨牙钳'],['lower-molar','lower-horn','下颌磨牙钳与牛角钳'],['upper-horn-r','upper-horn-l','上颌左右牛角钳']];
  main.innerHTML=`<section class="compare">
    <div class="compare-head"><h1>器械对比</h1><button class="sync" aria-pressed="${sync}" data-do="sync">${icon('link',17)}同步视角<i></i></button></div>
    <div class="pairs">${duo.map((it,i)=>`<article class="panel"><div class="pickrow">${pick(it,i)}${star(it)}</div><div id="pane${i}"></div><div class="pairtext">${tags(it)}${points(it)}${dentition(it)}</div></article>`).join('')}</div>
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
  const similar=entries.filter(it=>it.jaw===v.jaw&&it!==v);
  const mirror=v.side?entries.find(it=>it.side===-v.side&&it.shape===v.shape):undefined;
  const options=[...new Set([v,mirror,find(v.pair),...shuffle(similar),...shuffle(entries)].filter(Boolean))];
  return shuffle(options.slice(0,4));
}
function newQuiz(pool=groupOf(current).items,scope='全部'){
  if(!pool.length)return;
  quiz={pool,scope,round:shuffle(pool).map(v=>({item:v,choices:choices(v)})),index:0};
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
    <div class="qfoot"><span>可旋转模型、查看侧面或放大钳喙。左右按患者方向判断。</span><button class="text" data-do="review">错题本（${wrong.size}）</button></div>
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
    <div class="finish">${misses.length?'<button class="btn primary" data-do="retry">重练本轮错题</button>':''}<button class="btn ${misses.length?'':'primary'}" data-do="again">再练一轮</button><button class="btn" data-mode="learn">回到图鉴</button></div>
    ${misses.length?`<div class="mistakes"><h2>本轮错题</h2>${misses.map(q=>`<button class="listrow" data-open="${q.item.id}">${thumb(q.item)}<span><strong>${q.item.name}</strong><small>你选了${q.answer.name}</small></span>${icon('next')}</button>`).join('')}</div>`:''}</section>`;
}
function modal(title,html,type=''){
  dialog.dataset.type=type;
  dialog.innerHTML=`<div class="modal-head"><h2 id="dialog-title">${title}</h2><button class="tool" data-do="close" aria-label="关闭">${icon('close')}</button></div><div class="modal-body">${html}</div>`;
  if(!dialog.open)dialog.showModal();
}
function savedList(review=false){
  const list=[...(review?wrong:favorites)].map(find);
  modal((review?'错题本':'我的收藏')+' · '+list.length,`
    ${list.length?list.map(it=>`<div class="savedrow"><button class="listrow" data-open="${it.id}">${thumb(it)}<span><strong>${it.name}</strong><small>${it.type} · ${it.feature}</small></span></button>${star(it)}</div>`).join(''):`<p class="empty">${review?'还没有错题。答错的器械会出现在这里，重新答对就会移出。':'点器械名称旁的星标，就能把它加入收藏夹。'}</p>`}
    ${list.length?`<button class="btn primary wide" data-pool="${review?'review':'saved'}">${review?'重练错题':'练习已收藏器械'}${icon('right',17)}</button>`:''}
    <p class="tiny">${stored?'记录只保存在当前浏览器。':'当前浏览器未允许存储，记录只在本次打开时保留。'}</p>`,review?'review':'favorites');
}
function pool(key){
  const v=groupOf(current).items;
  if(key==='全部')return v;
  if(key==='saved')return [...favorites].map(find);
  if(key==='review')return [...wrong].map(find);
  return v.filter(it=>it.jaw===key);
}
function ranges(){
  modal('选择练习范围',`<p>选择后会重新开始一轮练习。已记录的错题仍然保留。</p><div class="ranges">${[['全部','全部'+groupOf(current).name],...[...new Set(groupOf(current).items.map(it=>it.jaw).filter(Boolean))].map(x=>[x,x+'牙钳']),['saved','我的收藏'],['review','错题本']].map(([k,name])=>{
    const n=pool(k).length;
    return `<button class="btn" data-pool="${k}" ${!n?'disabled':''}>${name}<span>${n} 题</span>${icon('next',16)}</button>`;
  }).join('')}</div>`);
}
function start(pool,name){
  if(!pool.length)return;
  if(dialog.open)dialog.close();newQuiz(pool,name);
  if(mode!=='quiz')send('quiz');else{practice();scrollTo(0,0)}
}
function help(){
  modal('使用说明与资料来源',`<div class="docs">
    <h3>怎样观察</h3>
    <p>拖动旋转，滚轮或双指缩放。按住 Shift 拖动或用双指平移，双击复位。选中模型后可用方向键旋转、加减键缩放，Home 键复位。</p>
    <p>先看侧面轮廓，再看钳喙特写。左右型可切到「辨侧」，模型按面对患者的方向摆放。<b>画面左侧对应患者右侧。</b>自由旋转后请重新点「辨侧」恢复方向。</p>
    <h3>牙位和编号</h3>
    <p>蓝色标出示例牙位。按 FDI 两位数记录恒牙，第一位 1、2、3、4 依次指患者右上、左上、左下、右下，第二位从中线向后数。搜索 16 可找到对应右上第一磨牙的器械。图鉴序号仅用于浏览，和厂商货号无关。</p>
    <h3>学习范围</h3>
    <p>本版展示成人拔牙钳的代表性外形。不同厂家的弯度、钳喙和命名会有差异。模型为原创教学示意，尺寸与开合间隙有简化，未经独立临床审校。仅供形态辨认，不能用于临床选械、手术指导或加工。</p>
    <h3>参考资料</h3><ul>
      <li>《口腔颌面外科学》第 9 版，第 4 章第 1 节，第 66、72 页。牙钳构造、分类及牛角钳。</li>
      <li><a href="https://www.shsmu.edu.cn/__local/9/57/AE/900A08DB0B5E21982403EA3FC99_25C51BF4_D2335.pdf#page=9" target="_blank" rel="noopener">上海交通大学医学院《口外实训教材》</a>，实验三，拔牙器械识别。</li>
      <li><a href="https://faculty.uobasrah.edu.iq/uploads/teaching/1663569336.pdf#page=2" target="_blank" rel="noopener">巴士拉大学 Ahmed Al-Marashi 拔牙钳讲义</a>，图 1–12，上下颌钳的外形及变型。</li>
      <li><a href="https://www.medesy.it/en/products/english-pattern-tooth-forceps/" target="_blank" rel="noopener">Medesy 英式拔牙钳目录</a>，牙位分类和根钳形态。</li>
      <li><a href="https://catalog.hu-friedy.com/surgical/files/basic-html/page66.html" target="_blank" rel="noopener">HuFriedyGroup 器械目录</a>，左右型上颌分叉喙钳。另见<a href="https://iunajaf.edu.iq/Gradual/Publicationoflectures/uploadsPdf/7%2B8_General_arrangement_for_extraction_and_Dental_forceps_types%3D%3D7%2B8%3D%3D%3D2022.pdf%20-%202023.04.29%20-%2008.16.17am.pdf#page=18" target="_blank" rel="noopener">拔牙钳分类讲义</a>。</li>
    </ul><p class="tiny">收藏和错题仅保存在本机浏览器，分享链接不包含个人学习记录。网站使用本地三维绘制程序和 qrcode-generator（MIT）。</p>
    </div>`,'help');
}
function share(){
  const path=mode==='learn'?'learn/'+current.id:mode==='compare'?'compare/'+current.id+'/'+vs.id:'quiz';
  const url=(location.protocol==='https:'?location.href.split('#')[0].split('?')[0]:publicBase)+'#'+path;
  const qr=qrcode(0,'M');qr.addData(url);qr.make();
  modal('分享学习页',`<div class="sharebox"><p>${mode==='quiz'?'识图练习 · 随机出题':current.name+(mode==='compare'?' 与 '+vs.name:'')}</p>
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
  saved:()=>savedList(),review:()=>savedList(true),share,copy,help,range:ranges,
  close:()=>dialog.close(),
  clear(){search='';filter='全部';$('.search input').value='';list()},
  sync(){sync=!sync;$('.sync').setAttribute('aria-pressed',sync);if(sync)viewers[1].sync(viewers[0],'transform')},
  clue(){
    const q=quiz.round[quiz.index];q.clue=!q.clue;
    const b=$('[data-do="clue"]');b.setAttribute('aria-expanded',q.clue);
    b.innerHTML=icon('bulb',17)+(q.clue?'收起提示':'给我提示');
    $('.feedback p').hidden=!q.clue;
  },
  continue(){quiz.index++;practice();scrollTo(0,0)},
  retry(){start(quiz.round.filter(q=>q.item!==q.answer).map(q=>q.item),'本轮错题')},
  again(){start(quiz.pool,quiz.scope)}
};
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||b.disabled)return;
  const d=b.dataset;
  if(d.do)actions[d.do]?.();
  if(d.mode)gotoMode(d.mode);
  if(d.star)updateStar(d.star);
  if(d.step)step(+d.step);
  if(d.filter){filter=d.filter;list()}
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
