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

  const modes = ['unified', 'mixed', 'hover', 'lighting'];
  for (const m of modes) {
    await page.click(`[data-mode="${m}"]`);
    await page.waitForTimeout(800);
    await page.screenshot({ path: `F:/WorkBuddy/MyFiles/_shot_mode_${m}.png` });
  }

  console.log('ERRORS:', errors.length ? errors.join(' | ') : 'none');
  await browser.close();
})();
