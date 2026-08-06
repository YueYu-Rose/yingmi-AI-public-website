const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', e => errors.push(String(e)));
  await page.goto('file:///F:/WorkBuddy/MyFiles/%E6%A1%88%E4%BE%8B%E4%B8%80%E7%BA%A7%E9%A1%B5_%E4%B8%89%E6%A8%A1%E5%BC%8F%E6%BC%94%E7%A4%BA.html');
  await page.waitForTimeout(600);
  for (const mode of ['unified', 'mixed', 'hover', 'lighting']) {
    await page.click(`.mode-btn[data-mode="${mode}"]`);
    await page.waitForTimeout(900);
    await page.screenshot({ path: `F:/WorkBuddy/MyFiles/_shot_mode_${mode}_v2.png` });
  }
  console.log('errors:', errors);
  await browser.close();
})();
