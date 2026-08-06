const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', e => errors.push(String(e)));

  await page.goto('file:///F:/WorkBuddy/MyFiles/%E6%A1%88%E4%BE%8B%E4%B8%80%E7%BA%A7%E9%A1%B5_%E4%B8%89%E6%A8%A1%E5%BC%8F%E6%BC%94%E7%A4%BA.html');
  await page.waitForTimeout(800);
  await page.click('[data-mode="hover"]');
  await page.waitForTimeout(800);

  const books = await page.$$('.book-3d');
  console.log('books:', books.length);

  // hover 第 1 本（深色）
  await books[0].hover();
  await page.waitForTimeout(900);
  const check1 = await page.evaluate(() => {
    const el = document.querySelectorAll('.book-3d')[0];
    const orn = el.querySelector('.hc-ornament');
    return {
      hasOrnament: !!orn,
      corners: el.querySelectorAll('.hc-corner').length,
      mids: el.querySelectorAll('.hc-mid').length,
      cat: el.querySelector('.hc-orn-cat')?.textContent,
      title: el.querySelector('.hc-orn-title')?.textContent?.slice(0, 12),
      sub: el.querySelector('.hc-orn-sub')?.textContent,
      darkBorder: orn?.classList.contains('dark-border'),
      oldOverlay: !!el.querySelector('.hc-front-overlay'),
    };
  });
  console.log('book0:', JSON.stringify(check1));
  await page.screenshot({ path: 'F:/WorkBuddy/MyFiles/_shot_hcov_dark.png' });

  // hover 浅色书（找 darkBorder=true 的，比如财富健康诊断 index5 或看颜色）
  await books[5].hover();
  await page.waitForTimeout(900);
  const check2 = await page.evaluate(() => {
    const el = document.querySelectorAll('.book-3d')[5];
    const orn = el.querySelector('.hc-ornament');
    return { hasOrnament: !!orn, darkBorder: orn?.classList.contains('dark-border'), title: el.querySelector('.hc-orn-title')?.textContent?.slice(0, 12) };
  });
  console.log('book5:', JSON.stringify(check2));
  await page.screenshot({ path: 'F:/WorkBuddy/MyFiles/_shot_hcov_light.png' });

  console.log('errors:', errors.length ? errors : 'none');
  await browser.close();
})();
