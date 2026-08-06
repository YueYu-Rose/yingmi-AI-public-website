const { chromium } = require('C:/Users/user1/.workbuddy/binaries/node/workspace/node_modules/playwright');
const path = require('path');

const fileUrl = 'file://' + path.resolve('F:/WorkBuddy/MyFiles/方案B_点击后聚焦_无预览_原版备份.html');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', e => errors.push('PAGEERR: ' + e.message));

  await page.goto(fileUrl, { waitUntil: 'load' });
  await page.waitForTimeout(1600); // 等 ring 自动展开

  // 点第一本书
  const books = page.locator('.ring-book');
  const bookCount = await books.count();
  console.log('ring-book count =', bookCount);
  await books.first().click();
  await page.waitForTimeout(700);

  const spreadHiddenAfterOpen = await page.locator('#spreadStage').evaluate(el => el.classList.contains('hidden'));
  console.log('spreadStage hidden after click book =', spreadHiddenAfterOpen, '(false=已打开详情)');

  // 测：点击返回案例按钮
  const closeBtn = page.locator('#bookSpread .spread-close');
  const closeExists = await closeBtn.count();
  console.log('返回案例 button exists =', closeExists);
  if (closeExists) {
    await closeBtn.click({ timeout: 2000 }).catch(e => console.log('click 返回案例 ERROR:', String(e).slice(0,160)));
    await page.waitForTimeout(400);
  }
  const spreadHiddenAfterCloseBtn = await page.locator('#spreadStage').evaluate(el => el.classList.contains('hidden'));
  console.log('spreadStage hidden after 返回案例 click =', spreadHiddenAfterCloseBtn, '(true=已退出)');

  // 若没退出，再测点击空白（非卡片区）
  if (!spreadHiddenAfterCloseBtn) {
    await page.locator('#spreadStage').click({ position: { x: 20, y: 20 } }).catch(e => console.log('click backdrop ERROR:', String(e).slice(0,160)));
    await page.waitForTimeout(400);
    const h3 = await page.locator('#spreadStage').evaluate(el => el.classList.contains('hidden'));
    console.log('spreadStage hidden after backdrop click =', h3);
  }

  // 测数字是否从0开始：重新打开，读取 metric-num 首帧
  await page.locator('.ring-book').first().click();
  await page.waitForTimeout(150);
  const firstNum = await page.locator('#metricCards .metric-num').first().textContent().catch(() => '(none)');
  console.log('metric-num 首帧文本 =', JSON.stringify(firstNum));
  await page.waitForTimeout(1500);
  const finalNum = await page.locator('#metricCards .metric-num').first().textContent().catch(() => '(none)');
  console.log('metric-num 末帧文本 =', JSON.stringify(finalNum));

  console.log('=== console/page errors ===');
  console.log(errors.length ? errors.join('\n') : '(none)');

  await browser.close();
})();
