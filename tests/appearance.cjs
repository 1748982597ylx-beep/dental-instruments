// Playwright and Chromium. Only uses local files in a disposable browser context.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),path=require('node:path');
const src=pathToFileURL(path.resolve(process.argv[2]||path.join(__dirname,'..','index.html'))).href;
(async()=>{
  const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN||undefined});
  try{
    const page=await browser.newPage({locale:'zh-CN',hasTouch:true,colorScheme:'light'});
    const errors=[];
    await page.route(/^https?:/,r=>r.abort());
    page.on('pageerror',e=>errors.push(e.message));
    page.setDefaultTimeout(7500);
    const loc=s=>page.locator(s);
    const tap=s=>loc(s).first().tap();
    const wait=s=>loc(s).first().waitFor({state:'visible'});
    const theme=t=>wait('html[data-theme='+t+']');
    const choose=async t=>{
      await tap('[data-do=appearance]');
      assert.equal(await loc('[data-appearance]').count(),3);
      await tap('[data-appearance='+t+']');
      assert.equal(await page.evaluate(()=>localStorage.getItem('dental-atlas.appearance')),t);
    };
    const widths=[320,360,375,390,430,600,640,760,761,768,900,930,931,980,1024,1130,1131,1220,1230,1231,1280,1366,1440];
    await page.goto(src+'#learn/upper-molar-r');
    await wait('canvas');
    for(const width of widths){
      await page.setViewportSize({width,height:844});
      await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
      const layout=await page.evaluate(()=>{
        const issues=[],q=s=>document.querySelector(s),rect=s=>q(s).getBoundingClientRect();
        const separate=(a,b)=>{
          const x=rect(a),y=rect(b);
          if(x.right>y.left+.5&&y.right>x.left+.5&&x.bottom>y.top+.5&&y.bottom>x.top+.5)issues.push([a,b]);
        };
        if(document.documentElement.scrollWidth>innerWidth||q('#page').scrollWidth>innerWidth)issues.push('overflow');
        separate('.brand','.utils');separate('.brand','#nav');separate('#nav','.utils');
        separate('.zoom','.presets');separate('.toggle','.expand');
        if(innerWidth<=760)separate('#page','#nav');
        return issues;
      });
      assert.deepEqual(layout,[],String(width)+'px '+JSON.stringify(layout));
    }
    await page.setViewportSize({width:390,height:844});
    await tap('.card[aria-pressed=false]');await wait('.card[data-item=upper-anterior][aria-pressed=true]');
    assert.equal(await page.evaluate(()=>document.querySelector('#page').scrollTop),0);
    await tap('.meta .star');await wait('.meta .star[aria-pressed=true]');
    const geometry=()=>loc('.leaders path').evaluateAll(ps=>ps.map(p=>p.getAttribute('d')));
    await tap('[data-view=side]');
    const side=await geometry();
    await tap('[data-tool=plus]');
    // Zoom first renders a fast frame, then the full density canvas.
    await page.waitForFunction(prev=>{
      const canvas=document.querySelector('canvas');
      const lines=[...document.querySelectorAll('.leaders path')].map(p=>p.getAttribute('d'));
      return canvas.width>=canvas.clientWidth*2&&JSON.stringify(lines)!==JSON.stringify(prev);
    },side);
    const before=await geometry();
    assert.ok(before.length);
    await page.emulateMedia({colorScheme:'dark'});await theme('dark');
    await choose('light');await theme('light');
    assert.deepEqual(await geometry(),before);
    await wait('[data-view=side][aria-pressed=true]');
    await page.reload();await theme('light');await wait('.meta .star[aria-pressed=true]');
    await choose('auto');await theme('dark');
    await page.emulateMedia({colorScheme:'light'});await theme('light');
    await tap('[data-mode=compare]');await wait('.compact');
    await choose('dark');await theme('dark');
    assert.equal(await loc('canvas').count(),2);
    await tap('[data-mode=quiz]');await tap('.answers button');await wait('.correct');
    const answer=await loc('.question').innerText();
    await choose('light');await theme('light');
    assert.equal(await loc('.question').innerText(),answer);
    assert.equal(await loc('.answers button:disabled').count(),4);
    await page.goto(src+'#tray/wisdom/study');await wait('.study-tray');
    await tap('[data-slot=tip-elevator-l]');await wait('.tray-detail h2');
    const name=await loc('.tray-detail h2').innerText();
    await choose('dark');await theme('dark');
    assert.equal(await loc('.tray-detail h2').innerText(),name);
    assert.deepEqual(errors,[]);
    console.log('Pass: '+widths.length+' widths, touch navigation, themes, system changes, saved preference, view geometry, quiz and tray state.');
  } finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
