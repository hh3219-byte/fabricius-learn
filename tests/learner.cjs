const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined});
 try{
 const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(process.env.BASE_URL || pathToFileURL(path.resolve(__dirname,'../dist/index.html')).href);
 await page.locator('[data-lesson="4"]').click();
 for(const [idx,expected] of ['rtl','ltr'].entries()){
  const matrix=await page.locator('.reading-row > svg').first().evaluate(el=>getComputedStyle(el).transform);
  assert.equal(matrix,idx?'matrix(-1, 0, 0, 1, 0, 0)':'none');
  for(const [direction,stack] of [[false,false],[true,false],[false,true],[true,true]]){
   await page.locator('input[value="'+(direction?expected:expected==='rtl'?'ltr':'rtl')+'"]').check();
   await page.locator('input[value="'+(stack?'sun':'water')+'"]').check();
   await page.getByRole('button',{name:'Check both choices'}).click();
   const fb=await page.locator('#feedback').innerText();
   assert.ok(fb.startsWith(direction?'Direction matches.':'Recheck the direction.'));
   assert.ok(fb.includes(stack?'Stack order matches.':'Recheck the stack.'));
   if(!idx&&direction&&!stack)assert.equal(fb,'Direction matches. The beaks point to the right edge, where this row begins. Recheck the stack. You chose water first, but the sun is above it.');
   if(!idx)assert.equal(await page.locator('#next').isEnabled(),direction&&stack);
  }
  if(!idx)await page.locator('#other-row').click();
 }
 await page.locator('#next').click();
 for(const [label,prefix] of [['Water','Water fits the ripples beside the outlined sign.'],['Sun','Sun fits the round disk beside the outlined sign.'],['Life','Life matches the ankh.']]){
  await page.getByRole('button',{name:label,exact:true}).click();
  assert.ok((await page.locator('#feedback').innerText()).startsWith(prefix));assert.equal(await page.locator('#next').isEnabled(),label==='Life');
 }
 await page.locator('#next').click();
 const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
 const mobile=await context.newPage();await mobile.goto(page.url());await mobile.locator('[data-lesson="6"]').tap();
 for(const [mode,p] of [['mouse',page],['keyboard',page],['touch',mobile]]){
  const cards=p.locator('.photo-card');assert.equal(await cards.count(),2);
  for(const [i,id] of ['544320.jpg','narmer.png'].entries()){
   const card=cards.nth(i),button=card.locator('.reveal'),img=card.locator('img'),overlay=card.locator('.clue-overlay');
   assert.ok(await img.evaluate(el=>el.complete&&el.naturalWidth>0));
   const file=await img.getAttribute('src');assert.equal(file,'photos/'+id);assert.ok(await card.locator('figcaption .object-record').isVisible());assert.ok((await card.locator('figcaption').innerText()).includes(i?'Egyptian Museum · Cairo':'The Met · New York'));
   for(const show of [true,false]){
    if(mode==='keyboard'){await button.focus();await button.press(show?'Space':'Enter')}else if(mode==='touch')await button.tap();else await button.click();
    assert.equal(await button.getAttribute('aria-expanded'),String(show));assert.equal(await overlay.isVisible(),show);
    assert.equal(await card.locator('[id^="clues-"]').isVisible(),show);assert.equal(await img.getAttribute('src'),file);
    const aligned=await img.evaluate(el=>{const a=el.getBoundingClientRect(),b=el.nextElementSibling.getBoundingClientRect();return ['width','height','x','y'].every(k=>Math.abs(a[k]-b[k])<1)});
    assert.ok(aligned);assert.equal(await card.locator('.object-record').getAttribute('href'),i?'https://egyptianmuseumcairo.eg/artefacts/narmer-palette-collection/':'https://www.metmuseum.org/art/collection/search/544320');
   }
  }
 }
 assert.equal(await page.locator('[data-section]').count(),7);
 assert.equal(await page.locator('.clue-overlay path.reading-arrow').count(),1);
 assert.equal(await page.locator('.clue-overlay ellipse').count(),1);
 assert.deepEqual(await page.locator('.collection-links a').evaluateAll(els=>els.map(el=>el.href)),['https://www.metmuseum.org/art/collection','https://collections.vam.ac.uk/','https://egyptianmuseumcairo.eg/the-collection/']);
 assert.equal(await page.locator('[data-museum]').count(),0);
 assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('fabricius-learn-progress')).includes(6)),false);
 await page.locator('#finish-museums').click();
 assert.ok(await page.evaluate(()=>JSON.parse(localStorage.getItem('fabricius-learn-progress')).includes(6)));
 assert.deepEqual(errors,[]);console.log('PASS: both row orientations × four outcomes, three meanings, both photo cards by mouse, keyboard and emulated touch, stable overlays and source URLs.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
