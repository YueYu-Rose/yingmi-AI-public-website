const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('file:///F:/WorkBuddy/MyFiles/%E6%A1%88%E4%BE%8B%E4%B8%80%E7%BA%A7%E9%A1%B5_%E4%B8%89%E6%A8%A1%E5%BC%8F%E6%BC%94%E7%A4%BA.html');
  await page.waitForTimeout(800);
  await page.click('[data-mode="hover"]');
  await page.waitForTimeout(800);

  const rows = await page.evaluate(() => {
    return [...document.querySelectorAll('.book-3d')].map((el, i) => {
      const orn = el.querySelector('.hc-ornament');
      const cs = getComputedStyle(orn);
      return `${i} dark=${orn.classList.contains('dark-border')} color=${cs.color}`;
    });
  });
  console.log(rows.join('\n'));

  // 截一张浅色书（如果有 dark=true 的就 hover 它）
  const idx = rows.findIndex(r => r.includes('dark=true'));
  if (idx >= 0) {
    const books = await page.$$('.book-3d');
    await books[idx].hover();
    await page.waitForTimeout(900);
    await page.screenshot({ path: 'F:/WorkBuddy/MyFiles/_shot_hcov_light.png' });
    console.log('light-book screenshot at index', idx);
  }
  await browser.close();
})();
