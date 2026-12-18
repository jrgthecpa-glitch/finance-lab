const { test } = require('node:test');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { pathToFileURL } = require('node:url');
const path = require('node:path');

async function openCase(t) {
  const browser = await chromium.launch({channel:process.env.BROWSER_CHANNEL || undefined});
  t.after(() => browser.close());
  const page = await browser.newPage({offline:true, viewport:{width:1280,height:900}});
  await page.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href);
  return page;
}

test('unread records open before citation and a partial decision survives the detour', async t => {
  const page=await openCase(t);
  const click = selector => page.locator(selector).click();
  const memo = await page.locator('.memo').innerText();
  assert.match(memo,/\$70,000.*\$2,500 a month/);
  await click('nav [data-i="1"]');
  assert.equal(await page.locator('.memo').innerText(),memo);
  assert.equal(await page.locator('[name=evidence]').count(),1);
  await click('[value=condition]');
  await page.locator('select').selectOption('0');
  await click('[name=evidence][value="0"]');
  for (const i of [1,2,3,4]) {
    await click(`.evidence button[data-i="${i}"]`);
    assert.equal(await page.locator('.paper .meta .label').innerText(),`FILE 0${i+1} / 05`);
    await click('nav [data-i="1"]');
    await click(`[name=evidence][value="${i}"]`);
  }
  assert.equal(await page.locator('select').inputValue(),'0');
  assert.equal(await page.locator('[name=evidence]:checked').count(),5);
  await click('[data-do=commit]');
  assert.match(await page.locator('.reflection').innerText(),/at least \$2,500 a month/);
  assert.equal(await page.locator('.reflection li').count(),0);
});

test('the evidence, CFO reply and budget follow the selected decisions', async t => {
  const page=await openCase(t);
  const click = selector => page.locator(selector).click();
  assert.match(await page.locator('.big').innerText(),/\$80,000/);
  for (let i=1;i<5;i++) await click(`.fileBtn[data-i="${i}"]`);
  await click('.paperNav [data-do=call]');
  await click('[value=return]');
  await click('[data-do=commit]');
  assert.match(await page.locator('.alert').innerText(),/supporting/);
  for (const i of [3,4]) await click(`[name=evidence][value="${i}"]`);
  await click('[data-do=commit]');
  assert.match(await page.locator('.stage h2').innerText(),/\$30,000 short/);
  const missed=await page.locator('.reflection li').allTextContents();
  assert.equal(missed.length,2);
  assert.match(missed[0],/Service acceptance.*\$47,600/);
  assert.match(missed[1],/Project schedule.*\$22,400/);

  const results = [
    {totals:['$10,000 over','$30,000 over'],reply:/\$30,000 short.*\$2,500 a month/,amounts:['$0','−$150,000','$30,000']},
    {totals:['$2,000 under','$6,000 under'],reply:/exits April 30.*\$6,000.*handoff/,amounts:['$36,000','−$150,000','$6,000']},
    {totals:['$40,000 under','$120,000 under'],reply:/leaving the role open.*\$120,000/,amounts:['$0','$0','$120,000']}
  ];
  for (const [i,{totals,reply,amounts}] of results.entries()) {
    await click(`[name=route][value="${i}"]`);
    await click(i===1?'nav [data-i="2"]':'[data-do=result]');
    assert.deepEqual(await page.locator('.picked td').allTextContents(),totals);
    assert.match(await page.locator('blockquote').innerText(),reply);
    assert.match(await page.locator('.results > .copy').innerText(),/year two.*April 30.*renewal price.*budget/);
    assert.deepEqual(await page.locator('.math strong').allTextContents(),['$120,000',...amounts]);
    assert.equal(await page.locator('.math .kv:last-child span').innerText(),i===0?'Funding gap':'Budget remaining');
    await page.locator('#month').fill('12');
    assert.equal(await page.locator('.picked td').first().innerText(),totals[1]);
    assert.match(await page.locator('.tie').innerText(),/reconciled/);
    await click('.results [data-do=call]');
  }
});
