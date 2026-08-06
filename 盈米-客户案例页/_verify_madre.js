const { chromium } = require('playwright');
const path = 'F:/WorkBuddy/MyFiles/madrepunk-replica.html';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', e => errors.push('PAGEERR: ' + e.message));
  await page.goto('file://' + path);
  await page.waitForTimeout(1200);

  // Ring state
  await page.screenshot({ path: 'F:/WorkBuddy/MyFiles/_shot_ring.png' });
  const ringTransform = await page.evaluate(() => getComputedStyle(document.getElementById('ring')).transform);

  // Open via toggle button
  await page.click('#toggleBtn');
  await page.waitForTimeout(1400);
  await page.screenshot({ path: 'F:/WorkBuddy/MyFiles/_shot_open.png' });

  const bodyOpen = await page.evaluate(() => document.body.classList.contains('open'));
  const firstCard = await page.evaluate(() => {
    const c = document.querySelector('.card');
    const r = c.getBoundingClientRect();
    return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) };
  });
  const ringAfter = await page.evaluate(() => getComputedStyle(document.getElementById('ring')).transform);

  // Check all 8 cards laid out horizontally (distinct x)
  const xs = await page.evaluate(() => [...document.querySelectorAll('.card')].map(c => Math.round(c.getBoundingClientRect().x)));
  console.log('BODY_OPEN:', bodyOpen);
  console.log('RING_TRANSFORM_INITIAL:', ringTransform);
  console.log('RING_TRANSFORM_AFTER_OPEN:', ringAfter);
  console.log('FIRST_CARD:', JSON.stringify(firstCard));
  console.log('CARD_XS:', JSON.stringify(xs));
  console.log('ERRORS:', errors.length ? errors.join(' | ') : 'none');

  await browser.close();
})();
