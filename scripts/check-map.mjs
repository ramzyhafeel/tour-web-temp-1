import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(new URL('../.cache/package.json', import.meta.url));
const browser = await require('puppeteer-core').launch({
  headless: true,
  executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
});
try {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (err) => errors.push(err.message));
  page.on('response', (res) => {
    if (res.status() >= 400) errors.push(res.url());
  });
  page.setDefaultTimeout(12500);
  await page.setViewport({ width: 1440, height: 990 });
  await page.goto('http://localhost:5173/#destination-map');
  const active = (slug) => page.waitForSelector('.map-links a[href="/destinations/' + slug + '"]');
  await active('udawalawe');
  assert.equal(await page.$eval('.map-count b', (el) => el.textContent), '07');
  assert.equal(await page.$eval('.map-gps', (el) => el.getAttribute('href')), '/map');
  await page.waitForSelector('.map-tour[data-playing=true]');
  await page.hover('.map-art');
  await page.waitForSelector('.map-tour[data-playing=false]');
  await page.mouse.move(1, 1);
  await active('yala');
  await page.click('.map-play');
  await page.waitForSelector('.map-play[aria-label="Play island tour"]');
  await page.click('[aria-label="Previous destination"]');
  await active('udawalawe');
  await page.click('[aria-label="Next destination"]');
  await active('yala');
  await page.click('.map-strip button:nth-child(2)');
  await active('kandy');
  const slugs = await page.$$eval('.map-pin', (els) => els.map((el) => el.dataset.place));
  assert.equal(slugs.length, 12);
  for (const width of [320, 375, 390, 768, 820, 1024, 1440, 1920]) {
    await page.setViewport({ width, height: 1300 });
    for (const [i, slug] of slugs.entries()) {
      await page.click('.map-pin[data-place="' + slug + '"] button');
      await active(slug);
      const problems = await page.evaluate((i) => {
        const issues = [];
        const scene = document.querySelector('.map-scene');
        const pin = document.querySelectorAll('.map-pin')[i];
        const label = pin.querySelector('span').getBoundingClientRect();
        const chip = document.querySelectorAll('.map-strip button')[i];
        const heading = scene.querySelector('h3');
        if (
          chip.getAttribute('aria-pressed') !== 'true' ||
          !chip.innerText.includes(heading.innerText.replace(' National Park', ''))
        )
          issues.push('selection mismatch');
        for (const sibling of document.querySelectorAll('.map-pin')) {
          if (sibling === pin) continue;
          const r = sibling.querySelector('button').getBoundingClientRect();
          if (r.left < label.right && r.right > label.left && r.top < label.bottom && r.bottom > label.top)
            issues.push('pin overlap ' + sibling.dataset.place);
        }
        for (const el of scene.querySelectorAll('h3,dt,dd,a,.map-tools,.map-links')) {
          if (el.scrollWidth > el.clientWidth + 2) issues.push('overflow ' + el.innerText);
        }
        if (document.documentElement.scrollWidth > innerWidth) issues.push('overflow');
        return issues;
      }, i);
      if (problems.length) errors.push({ width, slug, problems });
    }
    console.log('Map controls checked at', width);
  }
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  assert.equal(await page.$eval('.map-play', (el) => getComputedStyle(el).display), 'none');
  await page.click('[aria-label="Next destination"]');
  await active('sigiriya');
  await page.click('.map-links a');
  await page.waitForSelector('.mast h1');
  assert.equal(new URL(page.url()).pathname, '/destinations/sigiriya');
  await page.setViewport({ width: 390, height: 844, hasTouch: true });
  await page.goto('http://localhost:5173/#destination-map');
  await active('udawalawe');
  await page.$eval('.map-scene', (el) => el.scrollIntoView({ block: 'center' }));
  await page.waitForSelector('.map-tour[data-playing=true]');
  await page.touchscreen.touchStart(295, 410);
  await page.touchscreen.touchMove(115, 410);
  await page.touchscreen.touchEnd();
  await active('yala');
  await page.touchscreen.touchStart(115, 410);
  await page.touchscreen.touchMove(295, 410);
  await page.touchscreen.touchEnd();
  await active('udawalawe');
  assert.deepEqual(errors, []);
  console.log('Map autoplay, hover, manual controls, 12 locations, layout, reduced motion and links passed');
} finally {
  await browser.close();
}
