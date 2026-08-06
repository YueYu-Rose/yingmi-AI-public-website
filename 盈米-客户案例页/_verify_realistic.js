const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', e => errors.push(String(e)));
  await page.goto('file:///F:/WorkBuddy/MyFiles/%E6%A1%88%E4%BE%8B%E4%B8%80%E7%BA%A7%E9%A1%B5_%E4%B8%89%E6%A8%A1%E5%BC%8F%E6%BC%94%E7%A4%BA.html');
  await page.waitForTimeout(900);

  const info = await page.evaluate(() => {
    const stage = document.getElementById('shelfStage');
    const items = Array.from(document.querySelectorAll('.book-item'));
    return {
      hasMixedRealistic: stage.classList.contains('mixed-realistic'),
      bookCount: items.length,
      realisticCount: items.filter(el => el.querySelector('.realistic-book')).length,
      shelfHasRealisticClass: !!document.querySelector('.mixed-realistic .shelf-base-bar'),
      firstTitle: items[0]?.querySelector('.rb-title')?.textContent || '',
      decoTypes: items.map((el, i) => {
        const rb = el.querySelector('.realistic-book');
        if (!rb) return null;
        return {
          hasWallShadow: !!rb.querySelector('.rb-wall-shadow'),
          hasTopEdge: !!rb.querySelector('.rb-top-edge'),
          hasTexture: !!rb.querySelector('.rb-texture'),
          hasShield: !!rb.querySelector('.rb-shield'),
          hasBandBottom: !!rb.querySelector('.rb-band-bottom'),
          hasLines: !!rb.querySelector('.rb-lines'),
          hasVersion: !!rb.querySelector('.rb-version'),
          spineBg: rb.querySelector('.rb-spine')?.style.background || ''
        };
      })
    };
  });
  console.log(JSON.stringify(info, null, 2));

  await page.screenshot({ path: 'F:/WorkBuddy/MyFiles/_shot_mixed_realistic.png' });

  // hover a book to ensure hover transform still works
  const books = await page.$$('.book-item');
  await books[4].hover();
  await page.waitForTimeout(600);
  await page.screenshot({ path: 'F:/WorkBuddy/MyFiles/_shot_mixed_hover.png' });

  // click to ensure cover stage opens
  await books[4].click();
  await page.waitForTimeout(800);
  const coverVisible = await page.evaluate(() => !document.getElementById('coverStage').classList.contains('hidden'));
  console.log('cover visible after click:', coverVisible);
  await page.screenshot({ path: 'F:/WorkBuddy/MyFiles/_shot_mixed_click.png' });

  console.log('errors:', errors);
  await browser.close();
})();
