import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(new URL('../.cache/package.json', import.meta.url));
const browser = await require('puppeteer-core').launch({
  headless: true,
  executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
});
const base = 'http://localhost:5173';
try {
  const page = await browser.newPage();
  const problems = [];
  page.setDefaultTimeout(12000);
  page.on('pageerror', (e) => problems.push(e.message));
  const active = (slug) => page.waitForSelector('.atlas-guide[href="/destinations/' + slug + '"]');
  const center = () => page.$eval('.atlas-canvas', (el) => el.scrollIntoView());
  const count = (n) =>
    page.waitForFunction((n) => document.querySelectorAll('.atlas-marker').length === n, {}, n);
  await page.setViewport({ width: 1360, height: 880 });
  await page.goto(base + '/#destination-map');
  await page.waitForSelector('.map-tour[data-playing="true"]');
  await page.$eval('.map-wrap', (panel) => Promise.allSettled(panel.getAnimations().map((a) => a.finished)));
  await page.click('.map-pin[data-place="ella"] button');
  await page.waitForSelector('.map-links a[href="/destinations/ella"]');
  await page.click('.map-gps');
  await active('ella');
  assert.equal(page.url(), base + '/map');
  await page.reload();
  await count(12);
  await active('ella');
  console.log('Homepage selection, clean URL and refresh passed');
  await center();
  for (const [index, domain] of [
    'tile.openstreetmap.org',
    'gibs.earthdata.nasa.gov',
    'a.tile.opentopomap.org',
  ].entries()) {
    await page.click('.atlas-layers button:nth-child(' + (index + 1) + ')');
    await page.waitForFunction(
      (host) =>
        Array.from(document.querySelectorAll('img.leaflet-tile-loaded')).some(
          (tile) => new URL(tile.src).hostname === host && tile.naturalWidth > 0,
        ),
      {},
      domain,
    );
    console.log('Loaded', domain);
  }
  await page.click('.atlas-layers button:first-child');
  await page.click('.atlas-frame button:first-child');
  await active('sigiriya');
  const pins = await page.$$eval('.atlas-marker', (els) => els.map((el) => el.title));
  for (const name of pins) {
    await page.click('.atlas-marker[title="' + name + '"]');
    await page.waitForFunction(
      (name) => document.querySelector('.atlas-cover h2')?.textContent === name,
      {},
      name,
    );
    assert.equal(await page.$eval('.atlas-marker[aria-pressed=true]', (el) => el.title), name);
    const [guide, plan] = await page.$$eval('.atlas-details>a', (els) => els.map((el) => el.href));
    assert.equal(new URL(plan).searchParams.get('destination'), new URL(guide).pathname.split('/').pop());
  }
  await page.focus('.atlas-marker[title="Galle"]');
  await page.keyboard.press('Enter');
  await active('galle');
  await page.focus('.atlas-marker[title="Kandy"]');
  await page.keyboard.press('Space');
  await active('kandy');
  await page.click('.atlas-details summary');
  assert(await page.$('.atlas-details details[open] a[href^="/packages/"]'));
  console.log('All 12 map pins, destination previews, related tours and keyboard activation passed');
  await page.type('.atlas-filters input', 'wildlife');
  await count(2);
  await page.select('.atlas-filters select:first-of-type', 'South East');
  await count(1);
  await active('yala');
  await page.click('.atlas-frame button:last-child');
  await page.select('.atlas-filters select:last-of-type', 'Beach');
  await count(0);
  assert(await page.$('.atlas-frame button:disabled'));
  await page.click('.atlas-empty button');
  await count(12);
  await page.click('.atlas-frame button:first-child');
  await page.select('.atlas-filters select:last-of-type', 'Beach');
  await count(3);
  await page.click('.atlas-frame button:last-child');
  await page.click('.atlas-frame button:first-child');
  await count(12);
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await page.$eval('.atlas-list button:last-child', (el) => el.scrollIntoView({ block: 'center' }));
  await page.click('.atlas-list button:last-child');
  await active('colombo');
  await page.click('.atlas-enquire');
  await page.waitForSelector('.plan');
  assert.match(await page.$eval('.plan', (el) => el.textContent), /Including Colombo/);
  console.log('Search, region, category, empty state, fit, reset, list and enquiry passed');
  await page.setViewport({ width: 375, height: 812, hasTouch: true });
  await page.goto(base + '/map');
  await count(12);
  await center();
  await page.tap('.atlas-marker[title="Kandy"]');
  await active('kandy');
  await page.tap('.atlas-guide');
  await page.waitForSelector('.mast h1');
  assert.equal(new URL(page.url()).pathname, '/destinations/kandy');
  assert.deepEqual(problems, []);
  console.log('Mobile pin and guide navigation passed');
} finally {
  await browser.close();
}
