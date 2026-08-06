const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', e => errors.push(String(e)));

  await page.goto('file:///F:/WorkBuddy/MyFiles/madrepunk-replica.html');
  await page.waitForTimeout(1500);

  // 展开
  await page.click('#toggleBtn');
  await page.waitForTimeout(1800); // 等展开动画 + settled

  const getXs = () => page.$$eval('.card', els => els.map(el => parseFloat(getComputedStyle(el).getPropertyValue('--hx'))));

  // 1) 自动向右漂移：采样两次
  const xs1 = await getXs();
  await page.waitForTimeout(1000);
  const xs2 = await getXs();
  const drift = xs2[0] - xs1[0];
  console.log('auto drift over 1s (should be >0, ~21px):', drift.toFixed(1));

  await page.screenshot({ path: 'F:/WorkBuddy/MyFiles/_shot_loop_open.png' });

  // 2) 向左猛拖 3000px（远超原边界），确认卡片仍在环上循环、无空档
  await page.mouse.move(720, 450);
  await page.mouse.down();
  for (let i = 0; i < 30; i++) { await page.mouse.move(720 - (i + 1) * 100, 450); await page.waitForTimeout(16); }
  await page.mouse.up();
  await page.waitForTimeout(600);
  const xsL = await getXs();
  const visibleL = xsL.filter(x => Math.abs(x) < 860).length;
  console.log('after drag-left 3000px, xs:', xsL.map(x => x.toFixed(0)).join(','), '| visible cards:', visibleL);
  await page.screenshot({ path: 'F:/WorkBuddy/MyFiles/_shot_loop_dragleft.png' });

  // 3) 向右猛拖 3000px
  await page.mouse.move(200, 450);
  await page.mouse.down();
  for (let i = 0; i < 30; i++) { await page.mouse.move(200 + (i + 1) * 100, 450); await page.waitForTimeout(16); }
  await page.mouse.up();
  await page.waitForTimeout(600);
  const xsR = await getXs();
  const visibleR = xsR.filter(x => Math.abs(x) < 860).length;
  console.log('after drag-right 3000px, xs:', xsR.map(x => x.toFixed(0)).join(','), '| visible cards:', visibleR);
  await page.screenshot({ path: 'F:/WorkBuddy/MyFiles/_shot_loop_dragright.png' });

  // 4) 收回环形再展开，确认状态切换正常
  await page.click('#toggleBtn');
  await page.waitForTimeout(800);
  const ringTransform = await page.$eval('#ring', el => getComputedStyle(el).transform);
  console.log('back to ring, transform:', ringTransform.slice(0, 40));

  console.log('errors:', errors.length ? errors : 'none');
  await browser.close();
})();
