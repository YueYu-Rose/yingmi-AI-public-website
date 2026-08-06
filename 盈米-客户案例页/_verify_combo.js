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

  // Switch to preview mode
  await page.click('[data-mode="preview"]');
  await page.waitForTimeout(900);
  await page.screenshot({ path: 'F:/WorkBuddy/MyFiles/_shot_combo_default.png' });

  // Inspect layout
  const layout = await page.evaluate(() => {
    const sc = document.querySelector('.shelf-scroll');
    const cd = document.getElementById('comboDetail');
    const track = document.getElementById('bookshelf');
    const r = el => { const b = el.getBoundingClientRect(); return { x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height) }; };
    return {
      shelfScroll: r(sc), comboDetail: r(cd),
      trackTransform: getComputedStyle(track).transform,
      comboDisplay: getComputedStyle(cd).display,
      comboTitle: document.getElementById('comboTitle').textContent,
      comboCoverHTML: document.getElementById('comboCover').innerHTML.length,
    };
  });

  // Hover last book
  const books = await page.$$('.combo-book');
  await books[books.length - 1].hover({ force: true });
  await page.waitForTimeout(700);
  await page.screenshot({ path: 'F:/WorkBuddy/MyFiles/_shot_combo_last.png' });

  // Hover first book
  await page.mouse.move(0, 0); await page.waitForTimeout(300);
  await books[0].hover({ force: true });
  await page.waitForTimeout(700);
  await page.screenshot({ path: 'F:/WorkBuddy/MyFiles/_shot_combo_first.png' });

  console.log('LAYOUT:', JSON.stringify(layout, null, 0));
  console.log('BOOKS:', books.length, 'ERRORS:', errors.length ? errors.join(' | ') : 'none');
  await browser.close();
})();
