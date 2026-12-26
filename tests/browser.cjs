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
    page.setDefaultTimeout(6000);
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
    assert.deepEqual(errors,[]);
    console.log('Pass: rendering, rotation, zoom, labels, fullscreen, paging, persistence, filters, sharing, comparison, 14 questions, retries, saved set, scores and responsive widths.');
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
