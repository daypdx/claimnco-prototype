// Run with node --test tests/content.test.cjs and Playwright on NODE_PATH.
// Isolated Chrome, no network, no real records, no live clipboard or printer.
const { test, before, after, beforeEach } = require('node:test');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const path = require('node:path');
const { chromium } = require('playwright');
const url = pathToFileURL(path.resolve(__dirname, '../index.html')).href;
let browser, page;
const errors = [];
const tap = selector => page.locator(selector).first().click();
const text = (selector = '#screen') => page.locator(selector).innerText();
const stage = async id => {
  await tap('#screen [data-next]');
  await tap(`[name=stage][value="${id}"]`);
  await tap('[data-stage-continue]');
};
const answer = async (id, expectedUrl) => {
  await tap('#askNcoButton');
  await tap(`[data-ask-scenario="${id}"]`);
  if (expectedUrl) {
    assert.equal(await page.locator(`#askNcoContent a[href="${expectedUrl}"]`).count(), 1, id);
  }
  const result = await text('#askNcoContent');
  await page.keyboard.press('Escape');
  return result;
};
before(async () => {
  browser = await chromium.launch({channel: 'chrome'});
  page = await browser.newPage({viewport: {width: 390, height: 844}});
  page.setDefaultTimeout(3500);
  page.on('pageerror', error => errors.push(error.message));
  await page.route(/^https?:/, route => route.abort());
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {value: {writeText: async value => {window.copied = value;}}});
    window.print = () => {window.printed = document.querySelector('#summaryOutput').textContent;};
  });
});
beforeEach(async () => { await page.goto(url); });
after(async () => {
  await browser?.close();
  assert.deepEqual(errors, []);
});

test('ITF explains a verified online start, a potential date and a separate review clock', async () => {
  const t = await answer('intent');
  for (const term of [/identity-verified/i, /Supplemental Claim/i, /1 year/, /not a guarantee/i, /review deadline/i]) assert.match(t, term);
});

test('evidence depends on the claim, not six mandatory boxes', async () => {
  assert.match(await answer('evidence-basics'), /presumptive/i);
  assert.match(await answer('possible-conditions'), /secondary/i);
  assert.match(await answer('no-sick-call'), /firsthand/i);
  assert.match(await answer('increase'), /disagree/i);
  assert.match(await answer('dont-know-claim'), /own words/i);
  assert.match(await answer('benefits-not-sure'), /not a diagnosis/i);
});

test('a pending claim, an evidence request and an exam have different instructions', async () => {
  assert.match(await answer('missed-exam'), /800-827-1000/);
  assert.match(await answer('missed-exam'), /good cause/i);
  assert.match(await answer('cp-exam'), /48 hours/);
  assert.match(await answer('submitted-waiting'), /back to evidence/i);
  assert.match(await answer('va-request'), /30 days/);
  assert.match(await answer('not-sure'), /mail or fax/i);
  await stage('submitted');
  assert.match(await text(), /Fully Developed Claim/);
  assert.doesNotMatch(await text(), /Future app area/);
});

test('review options, exceptions and mixed outcomes are not interchangeable', async () => {
  const denial = await answer('denied');
  for (const term of [/no new evidence/i, /new and relevant/i, /Board Appeal/, /change in law/i]) assert.match(denial, term);
  const letter = await answer('decision-received');
  for (const term of [/1 year/, /60 days/, /120 days/, /decision letter/i]) assert.match(letter, term);
  assert.match(await answer('zero-percent'), /not a denial/i);
  assert.match(await answer('deferred'), /other issues/i);
  await stage('decision');
  assert.match(await text(), /no new evidence/i);
  assert.doesNotMatch(await text(), /Future app area/);
});

test('help routes distinguish service, verification and paid help', async () => {
  assert.match(await answer('need-vso'), /fee agreement/i);
  assert.match(await answer('sign-in-trouble'), /password/i);
  await stage('unsure');
  assert.doesNotMatch(await text(), /need a Login.gov or ID.me account/i);
  await tap('#screen [data-next]');
  await tap('#screen [data-screen-jump="6"]');
  const urls = await page.locator('#screen a').evaluateAll(links => links.map(link=>link.href));
  for (const fragment of ['/find-rep/','/free-help-filing-va-claims','/service-officer-locator/','/find-your-local-office/','/ogc/apps/accreditation/']) assert.ok(urls.some(url=>url.includes(fragment)), fragment);
});

async function packetFromBranch(id) {
  await stage(id);
  await tap('#screen [data-screen-jump="6"]');
  await tap('[data-generate-summary]');
  return text('#summaryOutput');
}
test('unanswered shortcuts never invent case facts and only ask about the active stage', async () => {
  for (const id of ['decision','submitted']) {
    await page.goto(url);
    const packet = await packetFromBranch(id);
    assert.doesNotMatch(packet, /Back condition|Ringing in ears|need help with sign-in|Should I submit|original claim|before filing/i);
    assert.match(packet, /VA.gov access: Not answered/);
    assert.match(packet, /No conditions entered/);
    assert.match(packet, id === 'decision' ? /review options/i : /outstanding|waiting on/i);
    assert.doesNotMatch(await text(), /Intent to File/);
  }
});
test('empty evidence route is usable, a started form is not a confirmed intent and reset clears entries', async () => {
  await stage('intent');
  assert.equal(await page.locator('#screen input:checked').count(), 0);
  await tap('[name="intentToFile"][value="Yes"]');
  await tap('#screen [data-next]');
  await tap('#screen [data-next]');
  await tap('#screen [data-add-condition]');
  await page.fill('#conditionName','Mock concern');
  await tap('[data-condition-form] [type=submit]');
  await tap('#screen [data-screen-jump="6"]');
  await tap('[data-generate-summary]');
  const packet = await text('#summaryOutput');
  assert.match(packet, /application.*not verified.*Yes/i);
  assert.doesNotMatch(packet, /Back condition|Ringing in ears|Intent to File: Yes/);
  await tap('[data-reset-prototype]');
  await tap('[data-reset-prototype]');
  assert.match(await text(), /fictional/i);
  assert.doesNotMatch(await packetFromBranch('decision'), /Mock concern/);
});

const prompts = Array.from({length:8},(_,i) => `Question ${i+1} about <test> & timing?`);
async function addExample() {
  await tap('#screen [data-add-condition]');
  await page.fill('#conditionName','Mock concern');
  await page.fill('#vsoQuestions',prompts.join('\n'));
  await tap('[data-condition-form] [type=submit]');
}
test('all written questions survive once per condition in each export and keep their attribution', async () => {
  await stage('gathering');
  await tap('#screen [data-next]');
  await addExample();
  await tap('#screen [data-screen-jump="5"]');
  assert.ok((await text()).includes(prompts.at(-1)));
  await tap('#screen [data-next]');
  await tap('[data-generate-summary]');
  const packet = await page.locator('#summaryOutput').textContent();
  assert.match(packet, /Questions entered/);
  assert.match(packet, /Suggested questions/);
  for (const prompt of prompts) assert.equal(packet.split(prompt).length, 2, prompt);
  const topicSuggestions = (packet.match(/^\s*Suggested by ClaimNCO:/gm) || []).length;
  const stageSuggestions = (packet.split('Suggested questions for this stage').at(-1).match(/^\d+\. /gm) || []).length;
  const label = page.locator('.packet-snapshot .stat-tile').filter({hasText: 'VSO questions'});
  assert.equal(Number(await label.locator('span').innerText()), prompts.length + topicSuggestions + stageSuggestions);
  await tap('[data-copy-summary]');
  assert.equal(await page.evaluate(()=>window.copied), packet);
  const [file] = await Promise.all([page.waitForEvent('download'),tap('[data-download-summary]')]);
  assert.equal(require('node:fs').readFileSync(await file.path(), 'utf8'), packet);
  await tap('[data-print-summary]');
  await page.waitForFunction(()=>window.printed);
  assert.equal(await page.evaluate(()=>window.printed), packet);
});

test('a cleared place stays cleared on generation, option selection or direct summary navigation', async () => {
  for (const action of ['[data-generate-summary]','[data-save-vso]','[data-screen-jump="7"]']) {
    await page.goto(url);
    await stage('decision');
    await tap('#screen [data-screen-jump="6"]');
    await page.fill('#vsoLocation', 'Exampleville');
    await tap('[data-vso-form] [type=submit]');
    await page.fill('#vsoLocation', '  ');
    // Scroll past the sticky Generate row before using the footer shortcut.
    if (action.includes("screen-jump")) await page.locator("#screen").evaluate(el => {el.scrollTop = el.scrollHeight;});
    await tap(action);
    if (action === '[data-save-vso]') await tap('[data-generate-summary]');
    assert.doesNotMatch(await text('#summaryOutput'), /Exampleville/);
  }
});

for (const [label, saved, current, stale] of [
  ['cleared', 'Exampleville', '  ', /Search area set for summary/i],
  ['refilled', '', 'Exampleville', /Search area cleared/i],
]) {
  test(`VSO feedback stays accurate when a saved area is ${label} without saving again`, async () => {
    await stage('decision');
    await tap('#screen [data-screen-jump="6"]');
    await page.fill('#vsoLocation', saved);
    await tap('[data-vso-form] [type=submit]');
    assert.match(await text('.save-banner'), stale);
    await page.fill('#vsoLocation', current);
    assert.equal(await text('[data-search-preview]'), `Search area: ${current.trim() || 'Not listed'}`);
    const feedback = () => page.locator('.save-banner, .toast').allInnerTexts();
    const editing = await feedback();
    await tap('[data-generate-summary]');
    assert.ok((await text('#summaryOutput')).includes(`VSO search area / selected option: ${current.trim() || 'Not listed'} /`));
    assert.doesNotMatch((await feedback()).join(' '), stale, 'summary contradicts current area');
    assert.doesNotMatch(editing.join(' '), stale, 'editing feedback contradicts preview');
  });
}

test('not-started path can add its first issue via the empty Ask NCO evidence shortcut', async () => {
  await stage('not-started');
  assert.equal(await text('#screenTitle'), 'Basics');
  await tap('#askNcoButton');
  await tap('[data-ask-scenario="evidence-basics"]');
  await tap('#askNcoContent [data-screen-jump="4"]');
  assert.equal(await text('#screenTitle'), 'Evidence');
  assert.equal(await page.locator('[data-evidence-form]').count(), 0);
  await tap('#screen [data-add-condition]');
  await page.fill('#conditionName', 'Fictional new concern');
  await tap('[data-condition-form] [type=submit]');
  await tap('#screen [data-screen-jump="6"]');
  await tap('[data-generate-summary]');
  assert.match(await text('#summaryOutput'), /Stage: Not started[\s\S]*Fictional new concern/);
});

test('menu and secondary guidance have dated, specific sources and no obsolete help routes', async () => {
  assert.match(await page.locator('#resourceDrawer').textContent(), /December 16, 2026/);
  const material = await page.evaluate(()=>({cards:askNcoScenarios,menu:askNcoEntryOptions,resources,nationalVsoOptions}));
  assert.equal(material.cards.length, 20);
  assert.equal(new Set(material.menu.map(item=>item.scenarioId)).size, 18);
  const urls = JSON.stringify(material);
  assert.doesNotMatch(urls, /support-for-common-logingov|amvets.org\/veterans-services|vva.org\/what-we-do\/veterans-benefits/);
  for (const card of material.cards) {
    assert.ok(card.sourceLabel && card.sourceUrl.startsWith('https://') && card.actions.length);
    assert.match(card.sourceLabel, /^(VA:|Veterans Court:)/);
  }
  const byId = id=>material.cards.find(item=>item.id===id);
  assert.match(byId('pfn').sourceUrl,/what-your-claim-status-means/);
  assert.match(byId('more-evidence').sourceUrl,/fully-developed-claims/);
  assert.match(byId('zero-percent').sourceUrl,/non-compensable-disability/);
  assert.match(byId('deferred').sourceUrl,/Shipley/);
  assert.match(byId('increase').why,/medical professional/i);
  assert.match(byId('need-vso').why,/21-22a/);
  assert.ok(byId('decision-received').actions.some(a=>a.url?.endsWith('/appeal.php')));
});

test('current sign-in choices and Court wording do not exclude new providers or deem mail late', async()=>{
  assert.match(await answer('sign-in-trouble'), /CLEAR/);
  const t = await answer('decision-received');
  assert.match(t,/Notice of Appeal/);
  assert.doesNotMatch(t,/must receive/i);
  assert.match(await answer('cp-exam'), /appointment must be within 5 days/i);
  await stage('unsure');
  assert.match(await page.locator('#screen').textContent(), /CLEAR/);
});

test('untouched evidence is unanswered; private item notes stay separate from packet questions', async () => {
  await stage('gathering');
  await tap('#screen [data-next]');
  await addExample();
  await tap('[data-evidence-condition]');
  assert.equal(await page.locator('[data-evidence-form] input:checked').count(), 0);
  await tap('[name=currentCondition][value="Not sure"]');
  await tap('[name=nexusLink][value="Need to ask VSO"]');
  await tap('[name=serviceEvent][value="Have it"]');
  await tap('[data-add-evidence-item]');
  assert.equal(await page.locator('[data-evidence-item-form] input:checked').count(), 0);
  assert.match(await text(), /not included in the summary/i);
  await page.fill('#evidenceTitle','Test record');
  await page.fill('#evidenceLocation','Test shelf');
  await page.fill('#evidenceNotes','Test memo');
  await tap('[data-evidence-item-form] [type=submit]');
  assert.match(await text(), /Test memo/);
  await tap('[data-save-evidence-next]');
  assert.match(await text(), /1 marked have \/ 5 open/);
  await tap('#screen [data-next]');
  await tap('[data-generate-summary]');
  const s = await text('#summaryOutput');
  assert.match(s,/Current condition: Not sure/);
  assert.match(s,/Nexus\/link: Need to ask VSO/);
  assert.match(s,/Test record \(Not answered;/);
  assert.match(s,/Work\/life impact: Not listed/);
  for (const topic of ['Severity/current impact','Treatment history','Lay/buddy statement']) {
    assert.ok(s.includes(`${topic}: Not answered`),topic);
  }
  assert.doesNotMatch(s,/Test shelf|Test memo/);
  await page.reload();
  assert.doesNotMatch(await packetFromBranch('submitted'),/Mock concern|Test record|Test memo/);
});

test('stage screens link directly to the rules they mention and the increase answer includes lay evidence', async () => {
  assert.match(await answer('increase'), /lay evidence/i);
  for (const [id, expected] of [['decision',['/appeal.php','/contested-claims/','/decision-reviews-faqs/']],['submitted',['/fully-developed-claims/']]]) {
    await page.goto(url);
    await stage(id);
    const targets = await page.locator('#screen a').evaluateAll(as => as.map(a=>a.href));
    for (const path of expected) assert.ok(targets.some(href=>href.endsWith(path)),path);
  }
});

test('a notice, the prior record and Court filing rules are not interchangeable', async () => {
  const request = await answer('va-request', 'https://www.ecfr.gov/current/title-38/chapter-I/part-3/subpart-A/subject-group-ECFR7629a1b1e9bf6f8/section-3.159');
  assert.match(request, /30 days.*notice/i);
  assert.match(request, /from the (date of the )?notice/i);
  assert.match(request, /upload.*not a decision review/i);
  const denial = await answer('denied', 'https://www.ecfr.gov/current/title-38/chapter-I/part-3/subpart-D/subject-group-ECFR005f4054f4b08c3/section-3.2501');
  assert.match(denial, /not (already )?in the (prior )?record/i);
  assert.match(denial, /contested claim/i);
  assert.match(denial, /not mention|not list|not discussed|left out|does not mention/i);
  await tap('#askNcoButton');
  await tap('[data-ask-scenario="decision-received"]');
  assert.equal(await page.locator('#askNcoContent a[href$="/rule4.php"]').count(), 1);
  await page.keyboard.press('Escape');
  await stage('decision');
  assert.equal(await page.locator('#screen a[href$="/rule4.php"]').count(), 1);
});
