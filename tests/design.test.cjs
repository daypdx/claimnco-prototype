const {test,before,after}=require('node:test'),assert=require('node:assert/strict'),{chromium}=require('playwright');
const url=require('node:url').pathToFileURL(require('node:path').resolve(__dirname,process.env.ONE?'../../ClaimNCO.html':'../index.html')).href;
const problems=[];
let b;
before(async()=>{b=await chromium.launch({channel:'chrome'})});
after(async()=>{await b.close();assert.deepEqual(problems,[])});
async function page(w=390,h=844) {
 const p=await b.newPage({viewport:{width:w,height:h}});p.setDefaultTimeout(2100);
 p.on('pageerror',e=>problems.push(e.message));await p.route(/^https?:/,r=>{problems.push(r.request().url());return r.abort()});
 await p.goto(url);await p.evaluate(()=>document.fonts.ready);return p;
}
async function visible(p,s){return p.locator(s).first().evaluate(e=>{const r=e.getBoundingClientRect(),top=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return r.width>20&&r.height>=43&&r.bottom<=innerHeight&&r.top>=0&&e.contains(top)})}
test('Home offers guidance, a notice, a first issue and a packet without an intake gate',async()=>{
 for(const w of [390,1360]){const p=await page(w);assert.equal(await p.locator('#screen [data-add-condition]').count(),1);assert.ok(await visible(p,'[data-next]'));assert.ok(await visible(p,'#packetButton'));assert.match(await p.locator('body').innerText(),/fictional/i);await p.click('#screen [data-ask-open-scenario="va-request"]');assert.match(await p.locator('#askNcoContent').innerText(),/evidence/i);await p.keyboard.press('Escape');await p.click('#screen [data-add-condition]');assert.ok(await p.locator('#conditionName').isVisible());await p.close()}
});
test('Export controls are immediately usable even with long notes; packet has editing paths',async()=>{
 const p=await page(320,568);await p.click('#screen [data-add-condition]');await p.fill('#conditionName','Sample issue');await p.fill('#vsoQuestions',Array.from({length:12},(_,i)=>`Question ${i}?`).join('\n'));await p.click('[data-condition-form] [type=submit]');await p.click('#packetButton');
 for(const x of ['copy','download','print'])assert.ok(await visible(p,`[data-${x}-summary]`),x);
 assert.ok(await p.locator('#screen [data-screen-jump="3"]').isVisible());assert.equal(await p.locator('#summaryOutput').textContent(),await p.evaluate(()=>prepSummaryText()));await p.click('#screen [data-screen-jump="3"]');await p.click('[data-edit-condition]');assert.match(await p.inputValue('#vsoQuestions'),/Question 11/);await p.close();
});
test('Ask NCO is browsable and filterable without leaking a draft, including keyboard return',async()=>{
 const p=await page();await p.click('#screen [data-add-condition]');await p.fill('#conditionName','Fictional note');await p.click('#askNcoButton');assert.equal(await p.locator('[data-ask-scenario]:visible').count(),18);assert.ok(await p.locator('#topicFilter').isVisible());assert.equal(await p.locator('#workspace').evaluate(e=>e.inert),true);await p.fill('#topicFilter','deferred');assert.ok(await p.locator('[data-ask-scenario="deferred"]').isVisible());assert.ok(await p.locator('[data-ask-scenario]:visible').count()<18);await p.fill('#topicFilter','zzzznotatopic');assert.ok(await p.locator('#noMatch').isVisible());await p.fill('#topicFilter','denied');await p.click('[data-ask-scenario="denied"]');await p.keyboard.press('Escape');assert.equal(await p.evaluate(()=>document.activeElement.id),'askNcoButton');assert.equal(await p.inputValue('#conditionName'),'Fictional note');await p.click('#resourcesButton');assert.ok(await p.evaluate(()=>document.querySelector('#workspace').inert));await p.keyboard.press('Escape');assert.equal(await p.inputValue('#conditionName'),'Fictional note');assert.equal(await p.evaluate(()=>document.activeElement.id),'resourcesButton');await p.close();
});
test('Draft exits require an explicit choice; Back returns to the originating page',async()=>{
 const p=await page();await p.click('#screen [data-add-condition]');await p.fill('#conditionName','Mock draft A');await p.click('#packetButton');assert.ok(await p.locator('dialog[open]').isVisible());await p.keyboard.press('Escape');assert.equal(await p.inputValue('#conditionName'),'Mock draft A');await p.click('#backButton');await p.click('[data-discard]');assert.ok(await p.locator('.landscape').isVisible());await p.click('#packetButton');assert.doesNotMatch(await p.innerText('#summaryOutput'),/Mock draft A/);await p.click('#backButton');assert.ok(await p.locator('.landscape').isVisible());await p.close();
});
test('Stage, evidence and basics changes keep radio focus, update the overview, and do not invite uploads',async()=>{
 const p=await page(1360,900);await p.click('[data-next]');await p.click('[name=stage][value=gathering]');assert.match(await p.innerText('#binder'),/Gathering evidence/);await p.click('[data-stage-continue]');await p.click('[name=filedBefore][value=Yes]');assert.equal(await p.evaluate(()=>document.activeElement.name),'filedBefore');assert.match(await p.innerText('#binder'),/1 of 5/);await p.click('[data-next]');assert.equal(await p.locator('#screen [data-add-condition]').count(),1);await p.click('#screen [data-add-condition]');await p.fill('#conditionName','Mock ankle');await p.click('[data-condition-form] [type=submit]');await p.click('[data-evidence-condition]');await p.click('[name=nexusLink][value="Not sure"]');assert.equal(await p.evaluate(()=>document.activeElement.name),'nexusLink');await p.click('[data-add-evidence-item]');assert.equal(await p.locator('input[type=file]').count(),0);await p.close();
});
test('A letter is one tap from the phone’s first view; packet text starts in the first view',async()=>{
 const p=await page();assert.ok(await visible(p,'[data-notice]'));await p.click('[data-notice]');assert.match(await p.innerText('#askNcoContent'),/letter/i);await p.keyboard.press('Escape');await p.click('#packetButton');const pg=await p.locator('#summaryOutput').boundingBox();assert.ok(pg.y<775, String(pg.y));await p.close();
});
test('An official finder comes before the optional area; a VSO choice is reversible and review never covers packet text',async()=>{
 const p=await page();await p.click('#miniMap [data-screen="6"]');
 const finder='#screen a[href$="/find-rep/"]';assert.ok(await visible(p,finder),'VA finder not in first screen');
 assert.ok((await p.locator(finder).first().boundingBox()).y < (await p.locator('#vsoLocation').boundingBox()).y);
 await p.fill('#vsoLocation','Exampleville');const opt=p.locator('[data-save-vso]').first(), name=await opt.getAttribute('data-save-vso');await opt.click();
 assert.equal(await opt.getAttribute('aria-pressed'),'true');await p.click('[data-clear-vso]');assert.equal(await opt.getAttribute('aria-pressed'),'false');
 await p.click('[data-generate-summary]');const text=await p.innerText('#summaryOutput');assert.ok(text.includes('Exampleville'));assert.ok(!text.includes(name));assert.equal(await p.locator('.toast').count(),0);await p.close();
});
test('Correct one evidence entry in place; undo removal without losing a different concern',async()=>{
 const p=await page(320,568);
 for(const title of ['Mock A','Mock B']){
  await p.click('#screen [data-add-condition]');await p.fill('#conditionName',title);await p.fill('#vsoQuestions',title+' question?');await p.click('[data-condition-form] [type=submit]');
 }
 await p.locator('[data-evidence-condition]').last().click();await p.click('[data-add-evidence-item]');
 await p.fill('#evidenceTitle','Draft record');await p.fill('#evidenceLocation','Mock drawer');await p.fill('#evidenceNotes','Private mock note');await p.click('[name=status][value="Have it"]');await p.locator('[name=supports]').first().check();await p.click('[data-evidence-item-form] [type=submit]');
 assert.equal(await p.locator('[data-edit-item]').count(),1);await p.click('[data-edit-item]');
 assert.equal(await p.inputValue('#evidenceLocation'),'Mock drawer');assert.ok(await p.locator('[name=supports]').first().isChecked());assert.ok(await p.locator('[name=status][value="Have it"]').isChecked());
 await p.fill('#evidenceTitle','Corrected <note> & form');await p.click('#packetButton');await p.click('dialog[open] [value=keep]');assert.equal(await p.inputValue('#evidenceTitle'),'Corrected <note> & form');await p.click('[data-evidence-item-form] [type=submit]');
 assert.equal(await p.locator('[data-edit-item]').count(),1);await p.click('#packetButton');const text=await p.textContent('#summaryOutput');assert.ok(text.includes('Corrected <note> & form'));assert.doesNotMatch(text,/Private mock note|Mock drawer|Draft record/);assert.equal(await p.locator('#summaryOutput note').count(),0);
 await p.click('#backButton');await p.click('[data-remove-item]');await p.keyboard.press('Escape');assert.equal(await p.locator('[data-edit-item]').count(),1);
 await p.click('[data-remove-item]');await p.click('[data-confirm-remove]');assert.equal(await p.locator('[data-edit-item]').count(),0);await p.click('[data-undo-remove]');assert.equal(await p.locator('[data-edit-item]').count(),1);
 await p.click('#miniMap [data-screen="3"]');await p.locator('[data-remove-condition]').last().click();assert.match(await p.innerText('dialog[open]'),/Mock B/);await p.click('[data-confirm-remove]');await p.click('#packetButton');assert.doesNotMatch(await p.textContent('#summaryOutput'),/Mock B|Corrected/);assert.match(await p.textContent('#summaryOutput'),/Mock A question/);await p.close();
});
test('Ask NCO keeps the filter and returns focus to the topic, with a clean new session on close',async()=>{
 const p=await page(320,568);await p.click('#askNcoButton');await p.fill('#topicFilter','exam');
 await p.click('[data-ask-scenario="missed-exam"]');await p.click('[data-ask-reset]');assert.equal(await p.inputValue('#topicFilter'),'exam');
 assert.equal(await p.evaluate(()=>document.activeElement.dataset.askScenario),'missed-exam');assert.equal(await p.locator('[data-ask-scenario="denied"]').isVisible(),false);
 await p.keyboard.press('Escape');await p.click('#askNcoButton');assert.equal(await p.inputValue('#topicFilter'),'');await p.keyboard.press('Shift+Tab');assert.ok(await p.evaluate(()=>document.querySelector('#askNcoPanel').contains(document.activeElement)));await p.keyboard.press('Tab');assert.equal(await p.evaluate(()=>document.activeElement.id),'closeAskNcoButton');await p.keyboard.press('Escape');await p.close();
});
test('Keyboard order matches the first visible task and the header at phone and desktop widths',async()=>{
 for(const width of [390,1360]){
  const p=await page(width,844);await p.focus('.landscape [data-next]');await p.keyboard.press('Tab');
  assert.equal(await p.evaluate(()=>document.activeElement===[...document.querySelectorAll('.task')].sort((a,b)=>a.offsetTop-b.offsetTop || a.offsetLeft-b.offsetLeft)[0]),true,'first task order');
  await p.focus('.brand');await p.keyboard.press('Tab');assert.equal(await p.evaluate(()=>document.activeElement===document.querySelector(innerWidth<500?'#askNcoButton':'#miniMap [data-screen="0"]')),true,'header order');
  await p.close();
 }
});
test('A stage correction cannot resurrect stale decision or post-filing advice through Back',async()=>{
 for(const priorStage of ['decision','submitted']){
  const p=await page();await p.click('[data-next]');await p.click(`[name=stage][value="${priorStage}"]`);await p.click('[data-stage-continue]');
  await p.click('#packetButton');await p.click('.corrections summary');await p.click('.corrections [data-screen-jump="1"]');await p.click('[name=stage][value=gathering]');
  await p.click('#backButton');assert.match(await p.innerText('#summaryOutput'),/Stage: Gathering evidence/);await p.click('#backButton');
  assert.equal(await p.innerText('#screenTitle'),'Claim stage');assert.equal(await p.locator('[name=stage]:checked').getAttribute('value'),'gathering');await p.close();
 }
});
test('The questions page leads with the user’s questions and gives each issue an edit path',async()=>{
 const p=await page(320,568);await p.click('#screen [data-add-condition]');await p.fill('#conditionName','Mock A');await p.fill('#vsoQuestions','What should I bring?');await p.click('[data-condition-form] [type=submit]');await p.click('#screen [data-screen-jump="5"]');
 const box=await p.getByText('What should I bring?',{exact:false}).first().boundingBox();assert.ok(box.y+box.height<=568,'first question buried at '+box.y);
 assert.equal(await p.locator('[data-edit-questions]').count(),1);await p.click('[data-edit-questions]');assert.equal(await p.inputValue('#vsoQuestions'),'What should I bring?');
 await p.fill('#vsoQuestions','What should I bring?\nWhat is next?');await p.click('[data-condition-form] [type=submit]');assert.equal(await p.innerText('#screenTitle'),'Questions');
 const packet=await p.innerText('#screen');assert.equal(packet.split('What is next?').length,2);await p.click('#packetButton');assert.match(await p.innerText('#summaryOutput'),/What is next/);await p.close();
});
