// Optional local browser regression test. Requires playwright and Chromium.
// Only uses local files and a disposable test profile.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),path=require('node:path');
const src=pathToFileURL(path.resolve(process.argv[2]||path.join(__dirname,'..','index.html'))).href;
const errors=[];
(async()=>{
  const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN||undefined});
  try{
    const page=await browser.newPage({viewport:{width:1400,height:900},locale:'zh-CN',hasTouch:true});
    await page.route(/^https?:/,r=>r.abort());
    page.setDefaultTimeout(14000);page.setDefaultNavigationTimeout(45000);
    page.on('pageerror',e=>{errors.push(e.message);console.error(e)});
    page.on('requestfailed',r=>errors.push(r.url().slice(0,80)));
    const loc=s=>page.locator(s);
    const click=s=>loc(s).first().click();
    const read=s=>loc(s).first().innerText();
    const count=s=>loc(s).count();
    const act=s=>click('[data-do="'+s+'"]');
    const pressed=async s=>assert.equal(await loc(s).first().getAttribute('aria-pressed'),'true',s);
    const wait=s=>loc(s).first().waitFor({state:'visible'});
    const width=async w=>{
      await page.setViewportSize({width:w,height:844});
      await page.evaluate(()=>new Promise(res=>requestAnimationFrame(()=>requestAnimationFrame(()=>res()))));
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow '+w);
    };
    await page.goto(src);await wait('canvas');assert.equal(await count('.card'),14);
    assert.equal(await count('.lit'),6);assert.equal(await count('.pin'),3);
    assert.equal(await page.evaluate(()=>[...document.images].some(i=>i.naturalWidth===0)),false);
    const realCanvas=()=>page.evaluate(async()=>{await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));const c=document.querySelector('canvas'),p=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let s=0;for(let i=3;i<p.length;i+=4)if(p[i]>0)s+=i;return s});
    const px=await realCanvas();assert.ok(px>1e5);await click('.toggle');assert.equal(await count('.pin'),0);await click('.toggle');
    await click('.presets [data-view=side]');assert.notEqual(px,await realCanvas());await click('[data-tool=reset]');assert.equal(px,await realCanvas());
    await click('[data-tool=plus]');assert.notEqual(px,await realCanvas());await click('[data-tool=reset]');
    const rect=await loc('canvas').first().boundingBox();
    await page.mouse.move(rect.x+rect.width*.52,rect.y+rect.height*.56);await page.mouse.down();
    await page.mouse.move(rect.x+rect.width*.64,rect.y+rect.height*.65,{steps:5});await page.mouse.up();
    assert.notEqual(px,await realCanvas());
    await click('[data-tool=expand]');await wait('.full');await page.keyboard.press('Escape');assert.equal(await count('.full'),0);
    await click('[data-step="1"]');await wait('[data-item=upper-premolar][aria-pressed=true]');
    await click('.star');await page.reload();await wait('.star[aria-pressed=true]');await act('saved');await wait('.savedrow');await act('close');
    await click('[data-filter=下颌]');assert.equal(await count('.card'),6);
    await click('[data-filter=全部]');await loc('.search input').fill('16');assert.equal(await count('.card'),2);
    await loc('.search input').fill('不存在的器械');assert.equal(await count('.card'),0);await act('clear');
    await loc('.search input').fill('根钳');assert.equal(await count('.card'),2);
    await loc('.search input').fill('');await click('[data-item=upper-molar-r]');await wait('[data-item=upper-molar-r][aria-pressed=true]');
    await click('.presets [data-view=orient]');assert.match(await read('.labels'),/患者右/);
    await act('share');await wait('dialog svg');assert.match(await loc('.sharebox input').inputValue(),/dental-instruments\/#learn\/upper-molar-r$/);await act('close');
    await act('help');assert.ok(await count('.docs a')>=4);await act('close');
    await click('[data-mode=compare]');await wait('.pairs');assert.equal(await count('.pairs canvas'),2);
    await click('#pane0 [data-view=side]');await pressed('#pane1 [data-view=side]');
    await act('sync');await click('#pane0 [data-view=front]');await pressed('#pane1 [data-view=side]');
    await act('sync');await pressed('#pane1 [data-view=front]');
    await loc('[data-pick="1"]').selectOption('lower-molar');await page.waitForURL('**/lower-molar');
    await click('[data-duo="upper-molar-r/upper-molar-l"]');await wait('#pane0 [data-view=orient][aria-pressed=true]');
    for(const w of [320,360,390,568,640,768,960,1200,1440]){
      await width(w);
      assert.equal(await count('.pairs .pin'),4,'missing orientation labels at '+w);
    }
    await width(390);await click('[data-mode=quiz]');await wait('.question');
    assert.equal(await count('.question .pin'),0);await act('clue');assert.ok(await loc('.feedback p').isVisible());await act('clue');
    const seen=new Set();
    for(let i=0;i<14;i++){
      await wait('[data-option="0"]');assert.equal(await count('[data-option]'),4);
      assert.equal(new Set(await loc('.answers button').allInnerTexts()).size,4);
      await click('[data-option="0"]');await wait('.correct');assert.equal(await count('.answers button:disabled'),4);
      seen.add((await read('.correct')).slice(1).trim());
      await act('continue');
    }
    assert.equal(seen.size,14);await wait('.grade');const err=await count('.mistakes button');
    assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('dental-atlas.review')||'[]').length),err);
    if(err){await act('retry');await wait('.qhead');assert.match(await read('.qhead .btn'),new RegExp(err+' 题'))}
    await act('range');await click('[data-pool=saved]');await wait('.question');
    const savedIndex=(await loc('.answers button').allInnerTexts()).findIndex(s=>s.includes('上颌前磨牙钳'));
    assert.ok(savedIndex>=0);await click('[data-option="'+savedIndex+'"]');await wait('.ok');await act('continue');await wait('.grade');assert.match(await read('.results p'),/100%/);
    await page.reload();await act('review');await wait('dialog');assert.equal(await count('.savedrow'),await page.evaluate(()=>JSON.parse(localStorage.getItem('dental-atlas.review')||'[]').length));await act('close');
    await click('[data-mode=learn]');await wait('.library');
    for(const w of [320,360,390,428,640,768,834,1024,1280,1440,1920]){
      await width(w);assert.equal(await count('.card'),14);
      assert.ok(await page.evaluate(()=>[...document.querySelectorAll('.card,.info,.presets')].every(el=>el.scrollWidth<=el.clientWidth+1)),'component overflow '+w);
    }
    // Second collection, lesson links, mixed saved sets and per-topic quizzes.
    const group=id=>click('[data-group="'+id+'"]');
    await group('prostho');await wait('.by-area');
    const names=await loc('.card-name').allInnerTexts();
    assert.equal(names.length,41);assert.equal(new Set(names).size,41);
    assert.equal(await count('[data-view=orient]'),0);
    assert.equal(await count('.pin'),3);
    assert.ok(await page.evaluate(()=>[...document.images].every(i=>i.naturalWidth>0)));
    await click('.star');await act('saved');assert.equal(await count('.savedrow'),2);
    await click('[data-pool=saved]');await wait('.question');
    const prompts=new Set();
    for(let i=0;i<2;i++){
      prompts.add(await read('.question h2'));
      await click('[data-option="0"]');await act('continue');
    }
    assert.equal(prompts.size,2);await wait('.grade');
    await click('[data-mode=learn]');await wait('.by-area');
    assert.equal(await count('.info [data-star=tray-upper][aria-pressed=true]'),1);
    for(const [area,size] of [['印模制取',9],['牙体预备',6],['固定修复',14],['义齿制作',7],['数字化',2],['桩道预备',3],['全部',41]]){
      await click('[data-filter="'+area+'"]');assert.equal(await count('.card'),size);
    }
    await loc('.search input').fill('就位道');assert.equal(await count('.card'),1);
    await loc('.search input').fill('16');assert.equal(await count('.card'),1);
    await loc('.search input').fill('');await click('[data-item=tray-upper]');await wait('[data-item=tray-upper][aria-pressed=true]');await width(390);
    for(let i=0;i<41;i++){
      await wait('.info h1');assert.equal(await read('.info h1'),names[i]);
      assert.equal(await count('.pin'),3,names[i]+' missing label');
      assert.equal(await count('.usage'),1);assert.equal(await count('.arch'),0);
      await click('.pin[data-view=detail]');await pressed('.presets [data-view=detail]');
      assert.ok(await realCanvas()>1e5);
      await click('[data-step="1"]');await wait('.presets [data-view=iso][aria-pressed=true]');
    }
    await click('.quick');await wait('.difference');assert.match(await read('.difference'),/腭部/);
    await click('#pane0 [data-view=detail]');await pressed('#pane1 [data-view=detail]');
    await click('[data-duo="bur-round/bur-flat"]');await page.waitForURL('**/bur-flat');
    for(const w of [320,360,390,430,640,768,1024,1440])await width(w);
    await group('forceps');await wait('#pane0 [data-view=orient]');
    await group('prostho');await wait('[data-group=prostho][aria-pressed=true]');await wait('#pane0 [data-view=detail]');assert.equal(await count('[data-view=orient]'),0);
    await page.goto(src+'#compare/tray-upper/upper-molar-r');
    await wait('.difference');assert.equal(await loc('[data-pick="1"]').inputValue(),'tray-lower');
    await click('[data-mode=learn]');await wait('.by-area');
    for(const w of [320,360,390,428,431,540,640,760,768,834,931,1024,1280,1440,1920]){
      await width(w);assert.equal(await count('.card'),41);
      assert.ok(await page.evaluate(()=>[...document.querySelectorAll('.card,.info,.presets,.filters')].every(el=>el.scrollWidth<=el.clientWidth+1)),'overflow '+w);
    }
    await width(390);
    await page.goto(src+'#quiz/prostho/prep');await wait('.question');
    assert.match(await read('.qhead .btn'),/牙体预备 · 6/);
    await act('share');assert.match(await loc('.sharebox input').inputValue(),/quiz\/prostho\/prep$/);await act('close');
    await page.reload();await wait('.question');assert.match(await read('.qhead .btn'),/牙体预备 · 6/);
    await group('forceps');await wait('[data-group=forceps][aria-pressed=true]');assert.match(await read('.qhead .btn'),/14 题/);
    await group('prostho');await wait('[data-group=prostho][aria-pressed=true]');assert.match(await read('.qhead .btn'),/牙体预备 · 6/);
    await act('range');await click('[data-pool=全部]');await page.waitForURL('**#quiz/prostho');await wait('.qhead .btn:has-text("41 题")');assert.match(await read('.qhead .btn'),/41 题/);
    const second=new Set();
    for(let i=0;i<41;i++){
      assert.equal(await count('.pin'),0);assert.equal(await count('[data-view=orient]'),0);
      assert.equal(new Set(await loc('.answers button').allInnerTexts()).size,4);
      await click('[data-option="0"]');await wait('.correct');
      second.add((await read('.correct')).slice(1).trim());await act('continue');
    }
    assert.deepEqual(second,new Set(names));await wait('.grade');
    await act('again');await wait('.question');await act('review');await wait('dialog');
    assert.equal(await count('.savedrow'),await page.evaluate(()=>JSON.parse(localStorage.getItem('dental-atlas.review')||'[]').length));
    await act('close');
    // Two variants share one entry and can still be linked directly.
    for(const id of ['tray-quadrant','trial-remover','onegloss']){
      await page.goto(src+'#learn/'+id);
      await wait('[data-variant="0"][aria-pressed=true]');
      const front=await realCanvas();await click('[data-variant="1"]');
      await wait('[data-variant="1"][aria-pressed=true]');assert.notEqual(await realCanvas(),front);
      await act('share');assert.ok((await loc('.sharebox input').inputValue()).endsWith('#learn/'+id+'/alt'));await act('close');
      await click('[data-variant="0"]');await wait('[data-variant="0"][aria-pressed=true]');
      assert.equal(await realCanvas(),front);
    }
    await page.goto(src+'#quiz/prostho/digital');
    await wait('.qhead');assert.match(await read('.qhead .btn'),/数字化 · 2/);
    const records=()=>page.evaluate(()=>['saved','review'].map(s=>localStorage.getItem('dental-atlas.'+s)));
    await act('range');await click('dialog [data-mode=tray]');await wait('.tray-page');
    const use=a=>click('[data-action="'+a+'"]');
    const common='mirror explorer cotton spoon curette';
    const layouts={prep:'cord floss burs '+common+' pack woodson scissors spatula paper temp syringe water hve',cement:'burs rolls floss '+common+' woodson spatula stick paper temp trial water hve'};
    const getOrder=()=>loc('.tray-slot').evaluateAll(xs=>xs.map(x=>x.dataset.slot));
    async function checkTrays(layouts,linked,matchName,magnified){
      const old=await records();
      for(const [id,layout] of Object.entries(layouts)){
        const target=layout.split(' '),n=target.length;
        await click('[data-tray='+id+']');await wait('[data-tray='+id+'][aria-pressed=true]');
        assert.deepEqual(await getOrder(),target);
        await act('share');assert.ok((await loc('.sharebox input').inputValue()).endsWith('#tray/'+id));await act('close');
        const heading=await read('.tray-prompt h1');
        await use('study');assert.equal(await count('.tray-index button'),n);
        const byName=await loc('.tray-index button').evaluateAll(xs=>Object.fromEntries(xs.map(x=>[x.textContent.slice(2),x.dataset.slot])));
        assert.equal(Object.keys(byName).length,n);
        await click('.tray-slot[data-slot='+linked+']');assert.match(await read('.tray-detail h2'),matchName);
        await use('following');await use('previous');assert.match(await read('.tray-detail h2'),matchName);
        await click('.tray-detail [data-open]');await wait('.library');assert.match(await read('.info h1'),matchName);
        await page.goBack();await wait('.tray-detail');await use('play');assert.equal(await read('.tray-prompt h1'),heading);
        await use('hint');await wait('.tray-tip p');await use('hint');
        await use('lens');await click('.tray-slot[data-slot='+magnified+']');await wait('.tray-slot.picked[data-slot='+magnified+']');
        assert.equal(await count('.tray-slot:disabled'),0);
        for(const w of [320,360,390,431,600,640,641,760,768,834,900,901,1024,1120,1280,1440]){
          await width(w);
          assert.ok(await page.evaluate(()=>[...document.querySelectorAll('.tray-head,.tray-stage,.tray-task,nav')].every(el=>el.scrollWidth<=el.clientWidth+1)),'tray overflow '+w);
        }
        await width(['prep','tie','bond','site','transfer','restoration','crestal','lateral','access','shaping','operative'].includes(id)?390:1440);
        const asked=new Set(),bad=new Set();
        for(let j=0;j<n;j++){
          const name=await read('.tray-prompt h1'),k=byName[name];assert.ok(k,name);
          assert.ok(!asked.has(k));asked.add(k);
          const miss=j<2,choice=miss?target.find(x=>x!==k):k;
          if(miss)bad.add(k);
          await click('.tray-slot[data-slot='+choice+']');
          if(!j)await use('confirm');
          assert.equal(await count('.tray-slot:disabled'),n);assert.equal(await count('.tray-slot.hit[data-slot='+k+']'),1);
          assert.equal(await count('.tray-slot.missed'),Number(miss));
          await use('next');
        }
        assert.equal(asked.size,n);assert.equal(await count('.tray-errors button'),2);
        assert.equal(await read('.grade'),(n-2)+' / '+n);
        await use('retry');
        for(let j=0;j<2;j++){
          const k=byName[await read('.tray-prompt h1')];assert.ok(bad.delete(k));await click('.tray-slot[data-slot='+k+']');await use('next');
        }
        assert.match(await read('.grade'),/2 \/ 2/);
        await use('mix');const mixed=await getOrder();
        assert.deepEqual(new Set(mixed),new Set(target));assert.notDeepEqual(mixed,target);
        assert.match(await read('.tray-note'),/打乱位置/);
        const k=byName[await read('.tray-prompt h1')];await click('.tray-slot[data-slot='+k+']');await wait('.hit');
        await page.reload();await wait('.tray-page');assert.deepEqual(await getOrder(),target);
        assert.equal(await page.evaluate(id=>localStorage.getItem('dental-atlas.tray.'+id),id),String(n-2));
      }
      assert.deepEqual(await records(),old);
    }
    await checkTrays(layouts,'temp',/临时冠移除钳/,'woodson');
    await group('forceps');await wait('.library');assert.equal(await count('.card'),14);
    // Orthodontic entries, book references, labels, saved items and quiz.
    await group('ortho');await wait('[data-item=bird-beak][aria-pressed=true]');
    const orthoNames=await loc('.card-name').allInnerTexts();
    assert.equal(new Set(orthoNames).size,34);
    await click('.star');await act('saved');assert.equal(await count('.savedrow'),3);await act('close');
    for(const [area,size] of [['弓丝钳',7],['分牙带环',8],['托槽粘接',6],['结扎',4],['拆除',3],['矫治附件',6],['全部',34]]){
      await click('[data-filter="'+area+'"]');assert.equal(await count('.card'),size,area);
    }
    await loc('.search input').fill('三爪钳');assert.equal(await read('.card-name'),'三喙钳');
    await loc('.search input').fill('');
    await click('[data-item=bird-beak]');await wait('[data-item=bird-beak][aria-pressed=true]');
    for(const w of [320,360,390,430,471,540,640,760,768,931,1024,1280,1440,1920]){
      await width(w);
      assert.ok(await page.evaluate(()=>[...document.querySelectorAll('.series,.card,.info,.presets,.filters')].every(el=>el.scrollWidth<=el.clientWidth+1)),'ortho overflow '+w);
    }
    await width(390);
    for(const name of orthoNames){
      assert.equal(await read('.info h1'),name);assert.equal(await count('.pin'),3,name);
      assert.match(await read('.atlas-pages'),/英文 6 版/);
      await click('.pin[data-view=detail]');await pressed('.presets [data-view=detail]');
      assert.ok(await realCanvas()>1e5,name);
      await click('[data-step="1"]');await wait('.presets [data-view=iso][aria-pressed=true]');
    }
    await click('.quick');await wait('.difference');assert.match(await read('.difference'),/喙/);
    await click('[data-duo="metal-bracket/self-bracket"]');await page.waitForURL('**/self-bracket');
    await click('#pane0 [data-view=side]');await pressed('#pane1 [data-view=side]');
    await page.goto(src+'#quiz/ortho/removal');await wait('.question');
    assert.match(await read('.qhead .btn'),/拆除 · 3/);
    await act('range');await click('[data-pool=全部]');await page.waitForURL('**#quiz/ortho');await wait('.qhead .btn:has-text("34 题")');
    const third=new Set();
    for(let i=0;i<34;i++){
      assert.equal(await count('.pin'),0);
      assert.equal(new Set(await loc('.answers button').allInnerTexts()).size,4);
      await click('[data-option="0"]');await wait('.correct');
      third.add((await read('.correct')).slice(1).trim());await act('continue');
    }
    assert.deepEqual(third,new Set(orthoNames));await wait('.grade');
    await act('again');await wait('.question');await act('range');await click('dialog [data-mode=tray]');
    await wait('[data-tray=separate][aria-pressed=true]');
    await group('prostho');await wait('[data-tray=cement][aria-pressed=true]');
    await group('ortho');await wait('[data-tray=separate][aria-pressed=true]');
    await checkTrays({
      separate:'elastic-separator spring-separator floss mirror explorer cotton ortho-scaler separator-pliers mathieu water saliva hve',
      bond:'bracket-card molar-band paste prophy mirror explorer cotton ortho-scaler bite-stick band-remover anterior-tweezer posterior-tweezer spatula saliva hve brush lip-retractor water',
      tie:'archwire elastic-tie wire-tie mirror explorer cotton ortho-scaler ligature-director mathieu coon bird-beak arch-bender distal-cutter howe ligature-cutter',
      debond:'mirror explorer cotton ortho-scaler band-remover bird-beak universal saliva hve water'
    },'ortho-scaler',/正畸刮治器/,'cotton');
    await group('forceps');await wait('.library');assert.equal(await count('.card'),14);
    // Implant entries, sources, labels, saved items and quiz.
    await group('implant');await wait('[data-item=implant-kit][aria-pressed=true]');
    const implantNames=await loc('.card-name').allInnerTexts();
    assert.equal(new Set(implantNames).size,56);
    await click('.star');await act('saved');assert.equal(await count('.savedrow'),4);await act('close');
    for(const [area,size] of [['设备导向',5],['备洞器械',6],['测量维护',5],['连接驱动',6],['种植组件',6],['印模转移',4],['骨与软组织',4],['窦内提升',12],['窦外提升',8],['全部',56]]){
      await click('[data-filter="'+area+'"]');assert.equal(await count('.card'),size,area);
    }
    await loc('.search input').fill('平行杆');assert.equal(await read('.card-name'),'方向指示杆');
    await loc('.search input').fill('');
    await click('[data-item=implant-kit]');await wait('[data-item=implant-kit][aria-pressed=true]');
    for(const w of [320,360,390,430,471,540,640,760,768,931,1024,1280,1440,1920]){
      await width(w);
      assert.ok(await page.evaluate(()=>[...document.querySelectorAll('.series,.card,.info,.presets,.filters')].every(el=>el.scrollWidth<=el.clientWidth+1)),'implant overflow '+w);
    }
    await width(390);
    for(const name of implantNames){
      assert.equal(await read('.info h1'),name);assert.equal(await count('.pin'),3,name);
      await wait('.atlas-pages');
      await click('.pin[data-view=detail]');await pressed('.presets [data-view=detail]');
      assert.ok(await realCanvas()>1e5,name);
      await click('[data-step="1"]');await wait('.presets [data-view=iso][aria-pressed=true]');
    }
    await click('.quick');await wait('.difference');assert.match(await read('.difference'),/工具盒/);
    await click('[data-duo="cover-screw/healing-abutment"]');await page.waitForURL('**/healing-abutment');
    await click('#pane0 [data-view=side]');await pressed('#pane1 [data-view=side]');
    await page.goto(src+'#quiz/implant/components');await wait('.question');
    assert.match(await read('.qhead .btn'),/种植组件 · 6/);
    await act('range');await click('[data-pool=全部]');await page.waitForURL('**#quiz/implant');await wait('.qhead .btn:has-text("56 题")');
    const fourth=new Set();
    for(let i=0;i<56;i++){
      assert.equal(await count('.pin'),0);
      assert.equal(new Set(await loc('.answers button').allInnerTexts()).size,4);
      await click('[data-option="0"]');await wait('.correct');
      fourth.add((await read('.correct')).slice(1).trim());await act('continue');
    }
    assert.deepEqual(fourth,new Set(implantNames));await wait('.grade');
    await act('again');await wait('.question');await act('range');await click('dialog [data-mode=tray]');
    await wait('[data-tray=site][aria-pressed=true]');
    await group('ortho');await wait('[data-tray=debond][aria-pressed=true]');
    await group('implant');await wait('[data-tray=site][aria-pressed=true]');
    await checkTrays({
      site:'implant-kit implant-motor surgical-guide drill-stop implant-handpiece drill-extender round-drill needle-drill pilot-drill tapered-drill profile-drill bone-tap align-pin depth-gauge'
    },'pilot-drill',/先导钻/,'depth-gauge');
    await checkTrays({
      placement:'distance-indicator implant-body cover-screw healing-abutment implant-handpiece implant-driver ratchet-adapter hex-driver ratchet torque-wrench',
      transfer:'straight-abutment angled-abutment abutment-screw scanbody healing-abutment open-transfer closed-transfer implant-analog hex-driver torque-wrench implant-probe implant-scaler'
    },'torque-wrench',/种植扭矩扳手/,'hex-driver');
    await checkTrays({augmentation:'surgical-guide titanium-mesh round-drill pineapple-bur tissue-punch profile-drill cortical-perforator pilot-drill'},'tissue-punch',/牙龈环切钻/,'pineapple-bur');
    await checkTrays({
      crestal:'drill-stop hydraulic-lifter lift-tube lift-connector crestal-guide pilot-drill crestal-drill sinus-gauge membrane-lifter bone-funnel bone-condenser bone-spreader sinus-osteotome bone-mallet',
      lateral:'dome-drill core-drill side-cutter drill-stop bone-separator sinus-elevator oblique-elevator recurved-elevator graft-applicator bone-condenser'
    },'bone-condenser',/双头骨粉充填器/,'drill-stop');
    await group('prostho');await wait('[data-tray=restoration]');
    await checkTrays({restoration:'thickness-gauge plaster-shears splitter-straight splitter-angled post-drill peeso gates onegloss'},'peeso',/P 钻/,'gates');
    // Operative dentistry and endodontics. Each study model has three
    // anchors, a page or source, and a separate working-end projection.
    await page.goto(src+'#learn/oral-mirror');await wait('.endo.by-area');await width(390);
    const endoNames=await loc('.card-name').allInnerTexts();
    assert.equal(new Set(endoNames).size,52);
    for(const w of [320,360,375,390,414,470,471,560,640,641,760,844,901,1024,1200,1440]){
      await width(w);
      assert.ok(await page.evaluate(()=>[...document.querySelectorAll('.series,.series button,.card,.info,.presets,.filters,.endo-links')].every(el=>el.scrollWidth<=el.clientWidth+1)),'endo overflow '+w);
    }
    await width(390);
    for(const name of endoNames){
      assert.equal(await read('.info h1'),name);assert.equal(await count('.pin'),3,name);await wait('.atlas-pages');
      await click('.pin[data-view=detail]');await pressed('.presets [data-view=detail]');
      assert.ok(await realCanvas()>1e5,name);await click('[data-step="1"]');await wait('.presets [data-view=iso][aria-pressed=true]');
    }
    await click('.kit-links a[href="#compare/k-file/h-file"]');await wait('.difference');assert.match(await read('.difference'),/叠/);
    await click('#pane0 [data-view=detail]');await pressed('#pane1 [data-view=detail]');
    await page.goto(src+'#quiz/endo');await wait('.question');
    const fifth=new Set();
    for(let i=0;i<52;i++){
      assert.equal(await count('.pin'),0);
      assert.equal(new Set(await loc('.answers button').allInnerTexts()).size,4);
      await click('[data-option="0"]');await wait('.correct');
      fifth.add((await read('.correct')).slice(1).trim());await act('continue');
    }
    assert.deepEqual(fifth,new Set(endoNames));await wait('.grade');
    await act('again');await wait('.question');await act('range');await click('dialog [data-mode=tray]');
    await wait('[data-tray=rootcanal][aria-pressed=true]');
    const stageLists=["dam-sheet dam-template dam-frame dam-clamp dental-floss dam-punch dam-forceps beavertail endo-shears","pulp-tester bur-block oral-mirror endo-explorer endo-lock endo-spoon access-round endo-z broach aspirator air-tip suction-tip","endo-ruler file-stop file-stand apex-locator k-file h-file k-reamer rotary-file endo-motor gates irrigator","paper-point gutta-point gutta-gun spreader plugger glick lentulo heat-pen woodson-fill"].map(s=>s.split(' '));
    const rootKeys=stageLists.flat();
    assert.equal(new Set(rootKeys).size,41);await width(390);
    const rootHeading=await read('.tray-prompt h1');await use('study');
    const rootNames=await loc('.tray-index button').evaluateAll(xs=>Object.fromEntries(xs.map(x=>[x.textContent.slice(2),x.dataset.slot])));
    assert.equal(Object.keys(rootNames).length,41);
    await act('share');assert.ok((await loc('.sharebox input').inputValue()).endsWith('#tray/rootcanal/study'));await act('close');
    for(let i=0;i<stageLists.length;i++){
      await click('[data-part="'+i+'"]');assert.deepEqual(await getOrder(),stageLists[i]);
      for(const w of [320,365,390,641,901,1159,1160,1440]){
        await width(w);
        assert.ok(await page.evaluate(()=>[...document.querySelectorAll('.tray-head,.tray-tabs button,.endo-steps,.tray-stage,.tray-task')].every(el=>el.scrollWidth<=el.clientWidth+1)),'root overflow '+w);
      }
    }
    await click('.tray-index [data-slot=dam-sheet]');await use('previous');assert.match(await read('.tray-detail h2'),/Woodson/);
    await use('following');assert.match(await read('.tray-detail h2'),/橡皮障布/);
    await use('play');assert.equal(await read('.tray-prompt h1'),rootHeading);await width(390);
    const rootBad=new Set(),rootSeen=new Set(),prior=await records();
    for(let j=0;j<41;j++){
      const k=rootNames[await read('.tray-prompt h1')],stage=stageLists.findIndex(a=>a.includes(k));
      assert.ok(k&&!rootSeen.has(k));rootSeen.add(k);assert.deepEqual(await getOrder(),stageLists[stage]);
      assert.equal(await read('.endo-steps [aria-current=step] b'),String(stage+1));
      const miss=[0,10,24,37].includes(j),pick=miss?stageLists[stage].find(v=>v!==k):k;
      if(miss){rootBad.add(k);await use('lens')}
      await click('.tray-slot[data-slot='+pick+']');if(miss)await use('confirm');
      await wait('.tray-slot.hit[data-slot='+k+']');await use('next');
    }
    assert.equal(await read('.grade'),'37 / 41');assert.equal(await count('.tray-errors button'),4);
    assert.deepEqual(await loc('.endo-grades b').allInnerTexts(),['8 / 9','11 / 12','10 / 11','8 / 9']);
    await click('.tray-errors button');await wait('.tray-detail');await use('play');await use('retry');
    for(let j=0;j<4;j++){
      const k=rootNames[await read('.tray-prompt h1')];assert.ok(rootBad.delete(k));
      await click('.tray-slot[data-slot='+k+']');await use('next');
    }
    assert.equal(await read('.grade'),'4 / 4');await use('mix');
    const mixedRoot=await getOrder();assert.deepEqual(new Set(mixedRoot),new Set(stageLists[0]));assert.notDeepEqual(mixedRoot,stageLists[0]);
    assert.equal(await page.evaluate(()=>localStorage.getItem('dental-atlas.tray.rootcanal')),'37');
    assert.deepEqual(await records(),prior);
    await checkTrays({dam:'dam-sheet dam-template dam-frame dam-clamp dental-floss dam-punch dam-forceps beavertail endo-shears'},'dam-punch',/橡皮障打孔钳/,'dam-forceps');
    await checkTrays({access:'endo-ruler paper-point bur-block oral-mirror endo-explorer endo-lock endo-spoon glick woodson-fill irrigator endo-shears broach k-file aspirator air-tip suction-tip'},'endo-lock',/牙髓用锁定镊/,'broach');
    await checkTrays({shaping:'endo-ruler file-stop file-stand apex-locator access-round endo-z broach k-file h-file k-reamer rotary-file endo-motor gates irrigator'},'k-file',/K 锉/,'h-file');
    await checkTrays({obturation:'endo-ruler gutta-point paper-point bur-block oral-mirror endo-explorer endo-lock endo-spoon spreader plugger glick woodson-fill irrigator endo-shears k-file aspirator air-tip suction-tip'},'plugger',/牙胶垂直加压器/,'spreader');
    await checkTrays({operative:'section-band section-ring wood-wedge dental-floss oral-mirror hook-probe cotton-pliers dentin-spoon matrix-retainer microbrush liner-tool resin-instrument beavertail woodson-fill curing-light finishing-strip'},'section-ring',/分离环/,'section-band');


    // The two periodontal practices must work with an empty accessory row
    // on the book tray, and a populated row on the second tray.
    await page.goto(src+'#learn/williams');await wait('.perio.by-area');await width(390);
    const perioNames=await loc('.card-name').allInnerTexts();
    assert.equal(new Set(perioNames).size,40);
    assert.equal(await count('.series button'),10);
    assert.ok(await page.evaluate(()=>[...document.images].every(im=>im.naturalWidth>0)));
    for(const name of perioNames){
      assert.equal(await read('.info h1'),name);
      assert.equal(await count('.pin'),3,name);await wait('.atlas-pages');
      await click('.pin[data-view=detail]');await pressed('.presets [data-view=detail]');
      assert.ok(await realCanvas()>1e5,name);
      await click('[data-step="1"]');await wait('.presets [data-view=iso][aria-pressed=true]');
    }
    await click('.gracey-index summary');assert.equal(await count('.gracey-index button'),9);
    await click('.gracey-index [data-open=gracey-11]');await wait('.gracey-index [data-open=gracey-11][aria-pressed=true]');
    assert.match(await read('.info h1'),/11\/12/);assert.match(await read('.usage p'),/近中面/);
    const perioWidths=[320,360,375,390,414,429,430,471,540,640,641,720,768,834,901,1024,1091,1160,1280,1440];
    const fits=async(sel,w)=>{
      await width(w);
      const bad=await loc(sel).evaluateAll(els=>els.filter(el=>el.scrollWidth>el.clientWidth+1).map(el=>el.className+' '+el.textContent.slice(0,18)));
      assert.deepEqual(bad,[],'Overflow '+w+' '+JSON.stringify(bad));
    };
    for(const w of perioWidths)await fits('.series,.series button,.card,.info,.presets,.filters,.endo-links,.gracey-index',w);
    await click('.gracey-index a');await wait('.difference');assert.match(await read('.difference'),/远中面/);
    await click('#pane0 [data-view=detail]');await pressed('#pane1 [data-view=detail]');
    await width(390);await page.goto(src+'#quiz/perio');await wait('.question');
    const sixth=new Set();
    for(let i=0;i<40;i++){
      assert.equal(await count('.pin'),0);
      assert.equal(new Set(await loc('.answers button').allInnerTexts()).size,4);
      await click('[data-option="0"]');await wait('.correct');
      sixth.add((await read('.correct')).slice(1).trim());await act('continue');
    }
    assert.deepEqual(sixth,new Set(perioNames));await wait('.grade');
    await act('again');await wait('.question');await act('range');await click('dialog [data-mode=tray]');
    await wait('[data-tray=supra][aria-pressed=true]');
    // The surgery lessons have a separate supplemental group and share
    // existing forceps, diagnostic instruments and a mallet with other series.
    await page.goto(src+'#learn/straight-elevator');await wait('.surgery.by-area');await width(390);
    const surgeryNames=await loc('.card-name').allInnerTexts();
    assert.equal(new Set(surgeryNames).size,32);
    assert.ok(await page.evaluate(()=>[...document.images].every(im=>im.naturalWidth>0)));
    for(const name of surgeryNames){
      assert.equal(await read('.info h1'),name);
      assert.equal(await count('.pin'),3,name);await wait('.atlas-pages');
      await click('.pin[data-view=detail]');await pressed('.presets [data-view=detail]');
      assert.ok(await realCanvas()>1e5,name);
      await click('[data-step="1"]');await wait('.presets [data-view=iso][aria-pressed=true]');
    }
    for(const w of perioWidths)await fits('.series,.series button,.card,.info,.presets,.filters,.endo-links',w);
    await click('.surgery-index summary');await click('.surgery-index a');await wait('.difference');
    await width(390);await page.goto(src+'#quiz/surgery');await wait('.question');
    const seventh=new Set();
    for(let i=0;i<32;i++){
      assert.equal(await count('.pin'),0);
      assert.equal(new Set(await loc('.answers button').allInnerTexts()).size,4);
      await click('[data-option="0"]');await wait('.correct');
      seventh.add((await read('.correct')).slice(1).trim());await act('continue');
    }
    assert.deepEqual(seventh,new Set(surgeryNames));await wait('.grade');
    await act('again');await wait('.question');await act('range');await click('dialog [data-mode=tray]');
    await wait('[data-tray=extraction][aria-pressed=true]');
    // Oral imaging. Inspect all close-ups and the links between quiz and trays.
    await page.goto(src+'#learn/intraoral-unit');await wait('.imaging.by-area');await width(390);
    const imagingNames=await loc('.card-name').allInnerTexts();
    assert.equal(new Set(imagingNames).size,42);
    assert.ok(await page.evaluate(()=>[...document.images].every(im=>im.naturalWidth>0)));
    let assemblies=0;
    for(const name of imagingNames){
      assert.equal(await read('.info h1'),name);
      assert.equal(await count('.pin'),3,name);await wait('.atlas-pages');
      if(await count('.variants')){
        const url=page.url();
        await click('[data-variant="1"]');await wait('[data-variant="1"][aria-pressed=true]');
        assert.equal(page.url(),url+'/alt');
        assert.equal(await count('.pin'),3,name);
        assert.ok(await realCanvas()>1e5,name+' assembly');
        await click('[data-variant="0"]');await wait('[data-variant="0"][aria-pressed=true]');
        assert.equal(page.url(),url);assemblies++;
      }
      await click('.pin[data-view=detail]');await pressed('.presets [data-view=detail]');
      assert.ok(await realCanvas()>1e5,name);
      await click('[data-step="1"]');await wait('.presets [data-view=iso][aria-pressed=true]');
    }
    assert.equal(assemblies,20);
    for(const w of perioWidths)await fits('.series,.series button,.card,.info,.presets,.filters,.endo-links,.imaging-index',w);
    await click('.imaging-index summary');await click('.imaging-index a');await wait('.difference');
    assert.match(await read('.difference'),/咬块/);
    await click('#pane0 [data-view=detail]');await pressed('#pane1 [data-view=detail]');
    await width(390);await page.goto(src+'#quiz/imaging');await wait('.question');
    const tenth=new Set();
    for(let i=0;i<42;i++){
      assert.equal(await count('.pin'),0);
      assert.equal(new Set(await loc('.answers button').allInnerTexts()).size,4);
      await click('[data-option="0"]');await wait('.correct');
      tenth.add((await read('.correct')).slice(1).trim());await act('continue');
    }
    assert.deepEqual(tenth,new Set(imagingNames));await wait('.grade');
    await act('again');await wait('.question');await act('range');await click('dialog [data-mode=tray]');
    await wait('[data-tray=periapical][aria-pressed=true]');

    // Oral medicine. Inspect all close-ups and the links between quiz and trays.
    await page.goto(src+'#learn/tongue-blade');await wait('.mucosa.by-area');await width(390);
    const mucosaNames=await loc('.card-name').allInnerTexts();
    assert.equal(new Set(mucosaNames).size,24);
    assert.ok(await page.evaluate(()=>[...document.images].every(im=>im.naturalWidth>0)));
    for(const name of mucosaNames){
      assert.equal(await read('.info h1'),name);
      assert.equal(await count('.pin'),3,name);await wait('.atlas-pages');
      await click('.pin[data-view=detail]');await pressed('.presets [data-view=detail]');
      assert.ok(await realCanvas()>1e5,name);
      await click('[data-step="1"]');await wait('.presets [data-view=iso][aria-pressed=true]');
    }
    for(const w of perioWidths)await fits('.series,.series button,.card,.info,.presets,.filters,.endo-links,.mucosa-index',w);
    await click('.mucosa-index summary');await click('.mucosa-index a');await wait('.difference');
    assert.match(await read('.difference'),/刷毛/);
    await click('#pane0 [data-view=detail]');await pressed('#pane1 [data-view=detail]');
    await width(390);await page.goto(src+'#quiz/mucosa');await wait('.question');
    const ninth=new Set();
    for(let i=0;i<24;i++){
      assert.equal(await count('.pin'),0);
      assert.equal(new Set(await loc('.answers button').allInnerTexts()).size,4);
      await click('[data-option="0"]');await wait('.correct');
      ninth.add((await read('.correct')).slice(1).trim());await act('continue');
    }
    assert.deepEqual(ninth,new Set(mucosaNames));await wait('.grade');
    await act('again');await wait('.question');await act('range');await click('dialog [data-mode=tray]');
    await wait('[data-tray=mucosal-exam][aria-pressed=true]');

    // Pediatric dentition, classroom set and the sealant plate plus supplement.
    await page.goto(src+'#learn/pedo-150s');await wait('.pediatric.by-area');await width(390);
    const pediatricNames=await loc('.card-name').allInnerTexts();
    assert.equal(new Set(pediatricNames).size,28);
    assert.ok(await page.evaluate(()=>[...document.images].every(im=>im.naturalWidth>0)));
    assert.deepEqual(await loc('.primary-arch span').allTextContents(),['55','54','53','52','51','61','62','63','64','65']);
    for(const name of pediatricNames){
      assert.equal(await read('.info h1'),name);
      assert.equal(await count('.pin'),3,name);await wait('.atlas-pages');
      await click('.pin[data-view=detail]');await pressed('.presets [data-view=detail]');
      assert.ok(await realCanvas()>1e5,name);
      await click('[data-step="1"]');await wait('.presets [data-view=iso][aria-pressed=true]');
    }
    for(const w of perioWidths)await fits('.series,.series button,.card,.info,.presets,.filters,.endo-links',w);
    await click('.pediatric-index summary');await click('.pediatric-index a');await wait('.difference');
    assert.equal(await count('.primary-arch'),2);
    await click('#pane0 [data-view=side]');await pressed('#pane1 [data-view=side]');
    await page.goto(src+'#learn/pedo-lower-molar');await wait('.primary-arch');
    assert.deepEqual(await loc('.primary-arch .lit').allTextContents(),['85','84','74','75']);
    await width(390);await page.goto(src+'#quiz/pediatric');await wait('.question');
    const eighth=new Set();
    for(let i=0;i<28;i++){
      assert.equal(await count('.pin'),0);
      assert.equal(new Set(await loc('.answers button').allInnerTexts()).size,4);
      await click('[data-option="0"]');await wait('.correct');
      eighth.add((await read('.correct')).slice(1).trim());await act('continue');
    }
    assert.deepEqual(eighth,new Set(pediatricNames));await wait('.grade');
    await act('again');await wait('.question');await act('range');await click('dialog [data-mode=tray]');
    await wait('[data-tray=primary][aria-pressed=true]');
    const practices={
      primary:[
        'topical-pack anesthetic-cartridge oral-mirror hook-probe cotton-pliers aspirator anesthetic-short suction-tip',
        'gauze-pad ped-bite saliva-ejector gingival-separator straight-elevator hemostat',
        'pedo-150s pedo-151s pedo-upper-front pedo-lower-front pedo-upper-molar pedo-lower-molar'],
      sealant:[
        'dry-pad roll-holder oral-mirror hook-probe cotton-pliers air-tip suction-tip mand-evac',
        'ped-bite dental-floss prophy-motor prophy-cone etch-gel microbrush fissure-sealant paper-fork',
        'prophy-paste dam-sheet dam-frame dam-clamp dam-punch dam-forceps curing-light light-shield'],
      periapical:[
        'intraoral-unit xray-arm xray-head round-pid rect-collimator xray-timer',
        'rv-sensor sensor-cover psp-plate plate-envelope plate-scanner film-packet',
        'xcp-front xcp-back xcp-endo film-grip aim-ring aim-arm',
        'thyroid-collar dental-apron shield-cap dose-badge radiation-sign room-lamp'],
      cbct:[
        'cbct-unit cbct-column cbct-rotor cbct-source cbct-panel cbct-workstation',
        'cbct-rest temple-pads chin-rest patient-grips temple-knob position-pad',
        'bite-post bite-standard bite-offset bite-sheath emergency-stop exposure-remote',
        'thyroid-collar dental-apron shield-cap dose-badge radiation-sign room-lamp'],
      'mucosal-exam':[
        'exam-headlight gauze-pad exam-light oral-mirror tongue-blade weider cotton-pliers saliva-ejector',
        'exam-retractor opening-scale mucosa-ruler unc15 photo-mirror photo-contrast',
        'glass-slide slide-mailer oral-swab oral-brush smear-spatula cyto-fix',
        'moisture-meter saliva-cup saliva-ph saliva-buffer'],
      biopsy:[
        'topical-pack anesthetic-cartridge mouth-prop oral-mirror cotton-pliers aspirator anesthetic-short surgical-suction',
        'weider minnesota chalazion adson blade-15 biopsy-punch biopsy-cup tissue-shears',
        'suture-pack gauze-pad specimen-bag pathology-form hemostat needle-driver suture-shears specimen-jar'],
      extraction:[
        'oral-mirror hook-probe cotton-pliers molt-nine straight-elevator surgical-spoon tissue-forceps upper-horn-r',
        'mouth-prop suture-pack hemostat tissue-shears needle-driver suture-shears minnesota surgical-suction',
        'aspirator gingival-separator luxator periotome upper-anterior upper-premolar lower-molar lower-root'],
      wisdom:[
        'oral-mirror hook-probe cotton-pliers blade-12 molt-nine straight-elevator tip-elevator-r tip-elevator-l surgical-spoon tissue-forceps rongeur bone-file',
        'suture-pack surgical-burs mouth-prop surgical-chisel op-mallet tissue-shears hemostat needle-driver suture-shears minnesota surgical-suction lower-horn',
        'aspirator cryer-l cryer-r surgical-angle surgical-round surgical-fissure curved-irrigator lower-third'],
      supra:['oral-mirror hook-probe williams cotton-pliers straight-sickle sickle-h6 sickle-204 hoe-md hoe-bl',
        'ultra-unit air-polisher prophy-cup prophy-brush prophy-paste supra-tip air-tip saliva-ejector suction-tip'],
      sub:['oral-mirror hook-probe unc15 cotton-pliers gracey-1 gracey-3 gracey-7 gracey-11 gracey-13 air-tip saliva-ejector suction-tip',
        'ultra-unit odu-explorer nabers columbia langer gracey-5 gracey-9 perio-file sub-tip furcation-tip']
    };
    const oldRecords=await records();
    for(const [tray,parts] of Object.entries(practices)){
      const stages=parts.map(v=>v.split(' ')),keys=stages.flat(),len=keys.length;
      if(tray==='sealant')await click('[data-tray=sealant]');
      if(tray==='periapical')await page.goto(src+'#tray/periapical');
      if(tray==='cbct')await click('[data-tray=cbct]');
      if(tray==='mucosal-exam')await page.goto(src+'#tray/mucosal-exam');
      if(tray==='biopsy')await click('[data-tray=biopsy]');
      if(tray==='extraction')await page.goto(src+'#tray/extraction');
      if(tray==='supra')await page.goto(src+'#tray/supra');
      if(tray==='wisdom')await click('[data-tray=wisdom]');
      if(tray==='sub')await click('[data-tray=sub]');
      await wait('[data-tray='+tray+'][aria-pressed=true]');
      await wait('.perio-page .tray-prompt');
      const first=await read('.tray-prompt h1');
      assert.equal(await read('.tray-signature'),'呼伦贝尔新羊羊');
      await use('study');await wait('.tray-detail');
      assert.ok(page.url().endsWith('#tray/'+tray+'/study'));
      const lookUp=await loc('.tray-index button').evaluateAll(xs=>Object.fromEntries(xs.map(x=>[x.textContent.slice(2),x.dataset.slot])));
      assert.equal(Object.keys(lookUp).length,len);
      assert.deepEqual(Object.values(lookUp),keys);
      await act('share');assert.ok((await loc('.sharebox input').inputValue()).endsWith('#tray/'+tray+'/study'));await act('close');
      for(const i of stages.keys()){
        await click('[data-part="'+i+'"]');assert.deepEqual(await getOrder(),stages[i]);
        assert.equal(await count('.tray-slot .sprite'),stages[i].length);
        if(tray==='periapical'||tray==='cbct'){
          const crops=()=>loc('.tray-slot .sprite svg').evaluateAll(els=>els.map(el=>el.getAttribute('viewBox')));
          const full=await crops();
          assert.equal(new Set(full).size,6);
          await use('tips');
          assert.equal(await count('.show-tips .tray-slot .sprite'),6);
          assert.ok((await crops()).every((v,j)=>v!==full[j]));
          assert.deepEqual(await getOrder(),stages[i]);
          await use('tips');assert.deepEqual(await crops(),full);
        }
        if((tray==='mucosal-exam'&&i===2)||(tray==='biopsy'&&i===1)){
          await use('tips');
          assert.equal(await count('.show-tips .tray-tools .sprite[viewBox="0 0 300 336"]'),tray==='biopsy'?8:4);
          assert.deepEqual(await getOrder(),stages[i]);
          await use('tips');assert.equal(await count('.show-tips'),0);
        }
        if(tray==='primary'&&i===2){
          await use('beaks');
          assert.equal(await count('.show-beaks .tray-slot .sprite[viewBox="0 0 300 336"]'),6);
          assert.deepEqual(await getOrder(),stages[i]);
          await use('beaks');
          assert.equal(await count('.show-beaks'),0);
        }
        for(const w of perioWidths)await fits('.series,.series button,.tray-head,.tray-tabs button,.endo-steps,.tray-stage,.tray-task,.tray-index button',w);
      }
      await width(390);
      for(const key of keys){
        await click('.tray-index [data-slot='+key+']');
        assert.equal(await count('.tray-slot.picked[data-slot='+key+']'),1);
        assert.equal(await count('.tray-detail [data-open='+({'op-mallet':'bone-mallet','smear-spatula':'cement-spatula','exam-retractor':'lip-retractor'}[key]||key)+']'),1,key);
        assert.equal(await count('.tray-close .sprite'),1);
      }
      await use('following');assert.equal(await count('.tray-slot.picked[data-slot='+keys[0]+']'),1);
      await use('play');assert.equal(await read('.tray-prompt h1'),first);
      const missed=new Set(),found=new Set();
      for(let i=0;i<len;i++){
        const k=lookUp[await read('.tray-prompt h1')],p=stages.findIndex(a=>a.includes(k));
        assert.ok(stages[p].includes(k)&&!found.has(k));found.add(k);
        assert.deepEqual(await getOrder(),stages[p]);
        assert.equal(await read('.endo-steps [aria-current=step] b'),String(p+1));
        const miss=i===stages.slice(0,p).flat().length;
        if(miss&&(tray==='cbct'||tray==='periapical'||(tray==='biopsy'&&p===1)||(tray==='mucosal-exam'&&p===2))){
          await use('tips');assert.equal(lookUp[await read('.tray-prompt h1')],k);
          assert.equal(await count('.tray-answer'),0);await use('tips');
        }
        if(miss){
          missed.add(k);await use('lens');
          await click('.tray-slot[data-slot='+stages[p].find(v=>v!==k)+']');
          assert.equal(await count('.tray-answer'),0);
          await use('confirm');
        }else await click('.tray-slot[data-slot='+k+']');
        await wait('.tray-slot.hit[data-slot='+k+']');await use('next');
      }
      assert.equal(await read('.grade'),(len-stages.length)+' / '+len);
      assert.deepEqual(await loc('.endo-grades b').allInnerTexts(),stages.map(a=>(a.length-1)+' / '+a.length));
      await click('.tray-errors button');await wait('.tray-detail');await use('play');await use('retry');
      for(let i=0;i<stages.length;i++){
        const k=lookUp[await read('.tray-prompt h1')];assert.ok(missed.delete(k));
        await click('.tray-slot[data-slot='+k+']');await use('next');
      }
      assert.equal(await read('.grade'),stages.length+' / '+stages.length);await use('mix');
      assert.deepEqual(new Set(await getOrder()),new Set(stages[0]));
      assert.equal(await page.evaluate(t=>localStorage.getItem('dental-atlas.tray.'+t),tray),String(len-stages.length));
      assert.deepEqual(await records(),oldRecords);
      if(tray==='sealant'){
        await use('study');await click('[data-tray=primary]');await wait('[data-tray=primary][aria-pressed=true]');
        assert.ok(page.url().endsWith('#tray/primary/study'));
      }
      if(tray==='cbct'){
        await use('study');await click('[data-tray=periapical]');await wait('[data-tray=periapical][aria-pressed=true]');
        assert.ok(page.url().endsWith('#tray/periapical/study'));
      }
      if(tray==='biopsy'){
        await use('study');await click('[data-tray=mucosal-exam]');await wait('[data-tray=mucosal-exam][aria-pressed=true]');
        assert.ok(page.url().endsWith('#tray/mucosal-exam/study'));
      }
      if(tray==='wisdom'){
        await use('study');await click('[data-tray=extraction]');await wait('[data-tray=extraction][aria-pressed=true]');
        assert.ok(page.url().endsWith('#tray/extraction/study'));
      }
    }
    await use('study');await click('[data-tray=supra]');await wait('[data-tray=supra][aria-pressed=true]');
    assert.ok(page.url().endsWith('#tray/supra/study'));

    for(const [key,scope,n] of [['imaging','intraoral',6],['imaging','receptors',6],['imaging','holders',6],['imaging','gantry',6],['imaging','positioning',6],['imaging','controls',6],['imaging','protection',6],['mucosa','visual',4],['mucosa','record',4],['mucosa','cytology',4],['mucosa','saliva',4],['mucosa','biopsy',4],['mucosa','pathology',4],['pediatric','forceps',6],['pediatric','supplies',4],['pediatric','isolation',4],['pediatric','sealant',6],['pediatric','prevention',4],['pediatric','space',4],['surgery','elevators',10],['surgery','retraction',5],['surgery','bone',4],['surgery','suture',9],['surgery','rotary',4],['perio','probes',6],['perio','scalers',6],['perio','universal',3],['perio','gracey',11],['perio','power',8],['perio','surgery',6],['endo','exam',8],['endo','dam',8],['endo','access',7],['endo','shaping',11],['endo','obturation',8],['endo','operative',10],['implant','augmentation',4],['implant','crestal',12],['implant','lateral',8],['prostho','post',3]]){
      const path='quiz/'+key+'/'+scope;
      await page.goto(src+'#'+path);await wait('.question');assert.ok((await read('.qhead .btn')).includes(n+' 题'));
      await act('share');assert.ok((await loc('.sharebox input').inputValue()).endsWith('#'+path));await act('close');
    }
    for(const [id,query,n] of [['intraoral-unit','PSP',3],['cbct-rest','偏置咬块',1],['cbct-source','RVG',1],['xcp-front','XCP',5],['tongue-blade','粘膜湿度',1],['oral-brush','脱落细胞刷',1],['tongue-blade','环切器',1],['pedo-150s','54',2],['pedo-150s','75',2],['pedo-150s','151S',1],['pedo-150s','乳牙钳',6],['pedo-150s','SSC',1],['straight-elevator','Cryer',2],['molt-nine','骨膜分离器',1],['williams','UNC15',1],['williams','根分叉',2],['gracey-11','Gracey11/12',3],['williams','牛角型',1],['pineapple-bur','骨皮质穿孔钻',1],['crestal-drill','上颌窦提升工具包',20],['k-file','拔髓针',1],['k-file','DG16',1],['k-file','H锉',1],['gates','矽离子',1],['onegloss','破冠挺',2]]){
      await page.goto(src+'#learn/'+id);await wait('.library');await loc('.search input').fill(query);
      assert.equal(await count('.card'),n,query);await loc('.search input').fill('');
    }
    for(const [id,tray,n] of [['intraoral-unit','periapical',24],['cbct-unit','cbct',24],['tongue-blade','mucosal-exam',24],['biopsy-cup','biopsy',24],['pedo-150s','primary',20],['etch-gel','sealant',24],['molt-nine','extraction',24],['blade-12','wisdom',32],['williams','supra',18],['gracey-11','sub',22],['titanium-mesh','augmentation',8],['crestal-drill','crestal',14],['core-drill','lateral',10],['thickness-gauge','restoration',8],['k-file','rootcanal',41],['oral-mirror','operative',16]]){
      await page.goto(src+'#learn/'+id);await wait('.kit-links');
      const url='#tray/'+tray+'/study';await click('.kit-links a[href="'+url+'"]');
      await wait('.study-tray');assert.equal(await count('.tray-index button'),n);
      await act('share');assert.ok((await loc('.sharebox input').inputValue()).endsWith(url));await act('close');
      await use('play');await wait('.tray-prompt');assert.ok(page.url().endsWith('#tray/'+tray));
    }
    assert.deepEqual(errors,[]);
    console.log('Pass: rendering, rotation, zoom, labels, fullscreen, paging, persistence, filters, sharing, comparison, 363 atlas questions, 514 tray questions, magnification, alternate models, ten series, topic links, retries, saved set, scores and responsive widths.');
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
