import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(new URL('../.cache/package.json', import.meta.url));
const browser = await require('puppeteer-core').launch({
  headless: true,
  executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
});
try {
  const p = await browser.newPage();
  const errors = [];
  p.on('pageerror', (err) => errors.push(err.message));
  p.setDefaultTimeout(10000);
  const intro = () => p.waitForSelector('#arrival[open]');
  const entered = () => p.waitForSelector('#arrival:not([open])');
  const current = (scene) => p.waitForSelector('[aria-label="Show ' + scene + '"][aria-pressed="true"]');
  const state = () => p.$eval('.scene-clock', (el) => getComputedStyle(el).animationPlayState);
  await p.setViewport({ width: 390, height: 844 });
  await p.goto('http://localhost:5173/');
  await intro();
  assert.equal(await state(), 'paused');
  await p.click('.skip-flight');
  await entered();
  await current('Ella');
  await p.click('.playback');
  assert.equal(await state(), 'paused');
  await p.click('[aria-label="Previous scene"]');
  await current('Sigiriya');
  await p.click('.playback');
  assert.equal(await state(), 'running');
  await p.reload();
  await entered();
  await p.evaluate(() => document.fonts.ready);
  await p.$eval('.island-totals', (el) => el.scrollIntoView({ block: 'center' }));
  await p.waitForSelector('.hero.stopped');
  await p.waitForFunction(() => document.querySelector('.tally>span').getAnimations().length > 0);
  const center = async (selector) => p.$eval(selector, (el) => el.scrollIntoView({ block: 'center' }));
  await center('.theme-list');
  await p.waitForSelector('.island-explorer[data-running=true]');
  await p.waitForSelector('.island-caption[href="/destinations/yala"]');
  await p.click('.theme-list button:nth-child(3)');
  await p.waitForSelector('.island-caption[href="/destinations/mirissa"]');
  await p.waitForSelector('.island-explorer[data-running=false]');
  await center('.next-theme');
  await p.click('.next-theme');
  await p.waitForSelector('.card-0 img[src*="ella"]');
  await p.mouse.move(1, 1);
  await center('.moment-rows');
  await p.waitForSelector('.travel-moments[data-running=true]');
  const stripPosition = () =>
    p.$$eval('.moment-strip', (els) => els.map((el) => el.getBoundingClientRect().x));
  const start = await stripPosition();
  await p.waitForFunction(
    ([a, b]) => {
      const [top, bottom] = document.querySelectorAll('.moment-strip');
      return top.getBoundingClientRect().x < a - 4 && bottom.getBoundingClientRect().x > b + 4;
    },
    {},
    start,
  );
  await p.click('.travel-moments .motion-switch');
  await p.waitForSelector('.travel-moments[data-running=false]');
  await p.waitForFunction(() =>
    [...document.querySelectorAll('.moment-strip')].every(
      (el) => getComputedStyle(el).animationPlayState === 'paused',
    ),
  );
  await p.click('.moment-window:first-child .print:nth-child(2)');
  await p.waitForSelector('dialog.lightbox[open]');
  await p.keyboard.press('ArrowRight');
  await p.waitForSelector('dialog.lightbox img[src*="sigiriya"]');
  await p.keyboard.press('Escape');
  await p.waitForSelector('dialog.lightbox:not([open])');
  await p.click('.replay');
  await intro();
  await p.keyboard.press('Escape');
  await entered();
  await p.click('.replay');
  await intro();
  await p.hover('.land-now');
  await p.mouse.down();
  await p.waitForSelector('#arrival:not([open])', { timeout: 3700 });
  await p.mouse.up();
  console.log(
    'Welcome, skip, autoplay, pause, resume, previous, session, scroll, postcards, replay, Escape and accelerated flight passed',
  );
  await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await p.evaluate(() => sessionStorage.clear());
  await p.reload();
  await entered();
  assert.equal(await p.$eval('.playback', (el) => getComputedStyle(el).display), 'none');
  assert(
    await p.$$eval('.motion-switch', (buttons) =>
      buttons.every((el) => getComputedStyle(el).display === 'none'),
    ),
  );
  assert(
    await p.$$eval('.moment-window', (windows) =>
      windows.every((el) => getComputedStyle(el).overflowX === 'auto'),
    ),
  );
  await p.click('[aria-label="Next scene"]');
  await current('Ella');
  assert.equal(await p.evaluate(() => document.getAnimations().length), 0);
  await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'no-preference' }]);
  await p.reload();
  await intro();
  await entered();
  assert.equal(await state(), 'running');
  for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
    await p.setViewport({ width, height: width <= 390 ? 740 : 930 });
    for (const label of ['Ella', 'Mirissa', 'Yala', 'Galle', 'Sigiriya']) {
      await p.click('[aria-label="Show ' + label + '"]');
      await current(label);
      const ok = await p.evaluate(() => {
        const rect = (sel) => document.querySelector(sel).getBoundingClientRect();
        const anchor = rect('.scene-label'),
          controls = rect('.controls .playback'),
          title = rect('h1 .rise');
        return (
          title.right <= innerWidth &&
          (anchor.right <= controls.left ||
            anchor.left >= rect('.controls').right ||
            anchor.bottom <= controls.top)
        );
      });
      assert(ok, 'Scene control collision at ' + width + ' for ' + label);
    }
  }
  assert.deepEqual(errors, []);
  console.log('Reduced motion, automatic arrival and all five scene labels at seven widths passed');
} finally {
  await browser.close();
}
