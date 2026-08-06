const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', e => errors.push(String(e)));
  await page.goto('file:///F:/WorkBuddy/MyFiles/%E6%A1%88%E4%BE%8B%E4%B8%80%E7%BA%A7%E9%A1%B5_%E4%B8%89%E6%A8%A1%E5%BC%8F%E6%BC%94%E7%A4%BA.html');
  await page.waitForTimeout(600);
  await page.click('.mode-btn[data-mode="preview"]');
  await page.waitForTimeout(1200);

  const m = await page.evaluate(() => {
    const nav = document.querySelector('.yingmi-nav').getBoundingClientRect();
    const hint = document.querySelector('.hint').getBoundingClientRect();
    const brand = document.querySelector('.yingmi-logo-text').getBoundingClientRect();
    const cover = document.getElementById('comboCover').getBoundingClientRect();
    const track = document.querySelector('.bookshelf-track').getBoundingClientRect();
    const left = document.querySelector('.combo-left').getBoundingClientRect();
    const right = document.querySelector('.combo-right').getBoundingClientRect();
    return {
      hintGapBelowNav: Math.round(hint.top - nav.bottom),
      brandRight: Math.round(brand.right),
      coverRight: Math.round(cover.right),
      coverRightDelta: Math.round(cover.right - brand.right),
      trackTop: Math.round(track.top),
      hintBottom: Math.round(hint.bottom),
      leftX: Math.round(left.left), rightX: Math.round(right.left),
      title: document.getElementById('comboTitle').textContent,
      hintText: document.querySelector('.hint').textContent,
    };
  });
  console.log(JSON.stringify(m, null, 2));

  await page.screenshot({ path: 'F:/WorkBuddy/MyFiles/_shot_combo2_default.png' });

  // hover 第一本书
  const books = await page.$$('.book-item');
  await books[0].hover();
  await page.waitForTimeout(900);
  await page.screenshot({ path: 'F:/WorkBuddy/MyFiles/_shot_combo2_first.png' });

  // 点击应无 toast
  await books[0].click();
  await page.waitForTimeout(500);
  const toastShown = await page.evaluate(() => {
    const t = document.getElementById('previewToast');
    return t ? t.classList.contains('show') : false;
  });
  console.log('toast after click (should be false):', toastShown);
  console.log('errors:', errors);
  await browser.close();
})();
