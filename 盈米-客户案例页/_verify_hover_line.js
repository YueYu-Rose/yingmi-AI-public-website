const { chromium } = require('playwright');
const path = 'F:/WorkBuddy/MyFiles/案例一级页_三模式演示.html';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', e => errors.push('PAGEERR: ' + e.message));
  await page.goto('file://' + path);
  await page.waitForTimeout(1200);

  // Switch to hover mode
  await page.click('[data-mode="hover"]');
  await page.waitForTimeout(700);

  const books = await page.$$('.hover-mode-book');
  const n = books.length;

  // Hover second-to-last
  await books[n - 2].hover({ force: true });
  await page.waitForTimeout(800);
  await page.screenshot({ path: 'F:/WorkBuddy/MyFiles/_shot_hover_2ndlast.png' });

  // reset hover
  await page.mouse.move(0, 0);
  await page.waitForTimeout(400);

  // Hover last
  await books[n - 1].hover({ force: true });
  await page.waitForTimeout(800);
  await page.screenshot({ path: 'F:/WorkBuddy/MyFiles/_shot_hover_last.png' });

  // reset hover
  await page.mouse.move(0, 0);
  await page.waitForTimeout(400);

  // Hover 5th for comparison
  await books[4].hover({ force: true });
  await page.waitForTimeout(800);
  await page.screenshot({ path: 'F:/WorkBuddy/MyFiles/_shot_hover_5th.png' });

  console.log('BOOKS:', n, 'ERRORS:', errors.length ? errors.join(' | ') : 'none');
  await browser.close();
})();
