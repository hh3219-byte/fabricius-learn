const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined});
 try{
 const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(process.env.BASE_URL || pathToFileURL(path.resolve(__dirname,'../dist/index.html')).href);
 assert.deepEqual(await page.locator('[data-lesson]').evaluateAll(bs=>bs.map(b=>b.dataset.lesson)),['4','5','6']);
 assert.deepEqual(await page.locator('[data-lesson] .num').allTextContents(),['Stage 1','Stage 2','Stage 3']);
 await page.setViewportSize({width:390,height:844});await page.locator('#menu-btn').click();assert.deepEqual(await page.locator('#dialog [data-lesson]').locator('strong').allTextContents(),["Find the Starting Point","Read a Royal Name","Explore the Museums"]);
 await page.locator('#dialog .close').click();await page.setViewportSize({width:1024,height:800});await page.locator('#start').click();
 assert.deepEqual(await page.locator('[data-section]').allTextContents().then(xs=>xs.map(s=>s.trim())),["Stage 1 · Find the Starting Point","Stage 2 · Read a Royal Name","Stage 3 · Explore the Museums"]);
 assert.equal(await page.locator('#previous').count(),0);
 const pick=(key,v)=>page.locator('[data-'+key+'="'+v+'"]').click();
 const check=()=>page.locator('#check-row').click();
 await pick('edge','right');await pick('clue',1);
 assert.ok(await page.locator('#check-row').isDisabled());
 await page.getByLabel('I’m guessing').check();await check();
 assert.equal(await page.locator('#feedback').innerText(),'You found the starting point. Now look at the bird’s face. Which way is it facing?');
 assert.equal(await page.locator('#next').isEnabled(),false);
 assert.equal(await page.locator('[data-edge=right]').getAttribute('aria-pressed'),'true');
 for(const clue of [0,2]){await pick('clue',clue);await check();assert.ok((await page.locator('#feedback').innerText()).includes('Both choices match.'))}
 await page.locator('.advance-row').click();await pick('edge','right');await pick('clue',1);await check();
 assert.ok((await page.locator('#feedback').innerText()).startsWith('The bird is a useful clue.'));
 await pick('clue',0);await check();assert.ok((await page.locator('#feedback').innerText()).startsWith('Recheck both'));
 await pick('edge','left');await pick('clue',1);await check();await page.locator('.advance-row').click();
 await page.locator('.on-stone img').evaluate(el=>el.decode());await pick('edge','right');await pick('clue',2);await check();assert.ok(await page.locator('#next').isDisabled());
 for(const clue of [0,1]){await pick('clue',clue);await check();assert.ok(await page.locator('#next').isEnabled());assert.ok((await page.locator('#feedback').innerText()).startsWith('Both choices match.'))}
 await page.locator('#next').click();await page.locator('.name-visual img').evaluate(el=>el.decode());
 await pick('meaning',0);assert.equal(await page.locator('#meaning-result').innerText(),'You identified the picture: a game board. Here it represents the sound “mn” in Amun’s name.');
 assert.ok(await page.locator('.amun-mark').isVisible());assert.ok(await page.locator('.board-mark.answered').isVisible());assert.ok(await page.locator('#order-note').isVisible());
 await page.locator('#own-words').fill('A board can write part of a name.');await page.locator('.self-check summary').click();assert.ok(await page.locator('.self-check details p').isVisible());assert.ok(await page.locator('#next').isDisabled());
 await pick('meaning',2);assert.ok((await page.locator('#meaning-result').innerText()).startsWith('The outline can look like furniture.'));assert.ok(await page.locator('#next').isDisabled());
 await pick('meaning',1);assert.ok(await page.locator('#next').isEnabled());assert.equal(await page.locator('#own-words').inputValue(),'A board can write part of a name.');
 await page.locator('#next').click();
 const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
 const mobile=await context.newPage();await mobile.goto(page.url());await mobile.locator('[data-lesson="6"]').tap();
 const fixtures=[
  ['The Met','https://www.metmuseum.org/art/collection',[
   ['544320.jpg','Stela of the Steward Mentuwoser','https://www.metmuseum.org/art/collection/search/544320','outlined bird faces that edge'],
   ['545701.jpg','Scarab Inscribed with Hieroglyphs','https://www.metmuseum.org/art/collection/search/545701','pillar and the paired eyes']]],
  ['Victoria and Albert Museum','https://collections.vam.ac.uk/',[
   ['va-shabti.jpg','Shabti','https://collections.vam.ac.uk/item/O5407/','top of the marked column'],
   ['va-kohl.jpg','Fragment of a kohl jar','https://collections.vam.ac.uk/item/O340477/','oval is a cartouche']]],
  ['Egyptian Museum','https://egyptianmuseumcairo.eg/the-collection/',[
   ['tetisheri.jpg','Tetisheri Stela','https://egyptianmuseumcairo.eg/artefacts/stela-of-the-king-ahmose/','bird beside the name frame faces right'],
   ['narmer.png','Narmer Palette','https://egyptianmuseumcairo.eg/artefacts/narmer-palette-collection/','fish writes the first part of Narmer']]]];
 const prompts=['Where would you start reading, and what visual clue helped you decide?','What job is the outlined sign doing here? What in the surrounding inscription helped you decide?'];
 for(const [mode,p] of [['mouse',page],['keyboard',page],['touch',mobile]]){
  const activate=async(el,back=false)=>{if(mode==='keyboard'){await el.focus();await el.press(back?'Enter':'Space')}else if(mode==='touch')await el.tap();else await el.click()};
  for(const k of [0,1,2,0]){
   const [museum,url,objects]=fixtures[k];
   assert.equal(await p.locator('.photo-card').count(),0);assert.deepEqual(await p.locator('[data-museum] strong').allTextContents(),fixtures.map(f=>f[0]));
   await activate(p.locator('[data-museum]').nth(k));
   assert.equal(await p.locator('#museum-heading').innerText(),museum);
   assert.equal(await p.locator('.collection-links a').getAttribute('href'),url);
   assert.equal(await p.locator('.photo-card').count(),2);
   for(const [i,[file,title,record,explanation]] of objects.entries()){
    const card=p.locator('.photo-card').nth(i),button=card.locator('.reveal'),img=card.locator('img'),clues=card.locator('.clue-overlay'),note=card.locator('[id^="clues-"]');
    assert.equal(await card.locator('h2').innerText(),prompts[i]);
    assert.equal(await card.locator('.object-record').innerText(),title);
    assert.equal(await card.locator('.object-record').getAttribute('href'),record);
    assert.ok((await card.locator('figcaption').innerText()).includes(museum));assert.equal(await img.getAttribute('src'),'photos/'+file);
    await img.evaluate(el=>el.decode());assert.ok(await img.evaluate(el=>el.naturalWidth>0),file);assert.equal(await clues.isVisible(),false);
    assert.ok(await card.locator(i?'.sign-outline rect':'.clue-overlay .reading-arrow').count());
    for(const show of [true,false]){
     await activate(button,!show);assert.equal(await button.getAttribute('aria-expanded'),String(show));
     assert.equal(await clues.isVisible(),show);assert.equal(await note.isVisible(),show);
     if(show)assert.ok((await note.innerText()).includes(explanation));
     assert.equal(await img.getAttribute('src'),'photos/'+file);
     assert.ok(await img.evaluate(el=>{const a=el.getBoundingClientRect(),b=el.nextElementSibling.getBoundingClientRect();return ['width','height','x','y'].every(k=>Math.abs(a[k]-b[k])<1)}));
    }
   }
   await activate(p.locator(k%2===0?'#choose-museum':'#back-museums'),true);assert.ok(await p.locator('[data-museum]').nth(k).evaluate(el=>el===document.activeElement));
  }
 }
 assert.equal(await page.locator('[data-section]').count(),3);
 assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('fabricius-three-stage-progress')).includes(6)),false);
 await page.locator('[data-museum]').first().click();
 await page.locator('#finish-museums').click();
 assert.ok(await page.evaluate(()=>JSON.parse(localStorage.getItem('fabricius-three-stage-progress')).includes(6)));
 await page.locator('#more-museums').click();
 await page.locator('[data-museum]').nth(2).click();
 assert.equal(await page.locator('#museum-heading').innerText(),'Egyptian Museum');
 await page.locator('[data-section="6"]').click();
 await page.locator('[data-museum]').nth(1).click();
 assert.equal(await page.locator('#museum-heading').innerText(),'Victoria and Albert Museum');
 assert.ok(await page.evaluate(()=>JSON.parse(localStorage.getItem('fabricius-three-stage-progress')).includes(6)));
 assert.deepEqual(errors,[]);console.log('PASS: three-stage navigation, partial evidence, both alternative photo clues, confidence, sound vs. object, self-reflection, all three entrances, return navigation, and all six photo cards by mouse, keyboard and emulated touch, stable overlays and source URLs.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
