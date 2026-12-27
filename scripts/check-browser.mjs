import { createRequire } from 'node:module';
import fs from 'node:fs';
import assert from 'node:assert/strict';
// Optional QA tools can be installed outside the application's production dependency tree.
const require = createRequire(new URL('../.cache/package.json', import.meta.url));
const puppeteer = require('puppeteer-core');
const b = await puppeteer.launch({
  headless: true,
  executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
});
const base = 'http://localhost:5173';
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
const errors = [];
try {
  const p = await b.newPage();
  p.on('pageerror', (e) => errors.push(e.message));

  const routes = [...fs.readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<loc>(.+?)<\/loc>/g)]
    .map((m) => new URL(m[1]).pathname)
    .concat(['/missing-page']);
  let checked = 0;
  p.on('response', (res) => {
    if (res.status() >= 400 && !res.url().endsWith('missing-page'))
      errors.push(res.status() + ' ' + res.url());
  });
  const widths = [320, 375, 390, 768, 1024, 1440, 1920];
  for (let path of routes) {
    await p.setViewport({ width: 320, height: 780 });
    const response = await p.goto(base + path, { waitUntil: 'load' });
    if (response.status() !== (path === '/missing-page' ? 404 : 200)) errors.push('status ' + path);
    await p.waitForSelector('main h1');
    await p.evaluate(() => document.fonts.ready);
    if (path === '/') {
      await p.evaluate(() => document.querySelector('#arrival[open] .skip-flight')?.click());
      await p.$eval('.moment-rows', (el) => el.scrollIntoView({ block: 'center' }));
      await p.waitForSelector('.moment-set .print');
      await p.evaluate(() => window.scrollTo(0, 0));
    }
    for (let w of widths) {
      await p.setViewport({ width: w, height: w < 650 ? 810 : 975 });
      let result = await p.evaluate(async () => {
        await new Promise(requestAnimationFrame);
        const issues = [];
        if (document.documentElement.scrollWidth > innerWidth)
          issues.push('overflow ' + document.documentElement.scrollWidth);
        if (document.querySelectorAll('h1').length !== 1) issues.push('h1');
        for (let el of document.querySelectorAll(
          'a,button,h1,h2,h3,.box,summary,.photo,.section-head,.header-inner,.desktop-nav,select,input,.moment-window,.island-stack,.map-strip',
        )) {
          const r = el.getBoundingClientRect();
          if (!r.width) continue;
          if (r.left < -2 || r.right > innerWidth + 2) {
            // The filmstrip and destination strip scroll within their own viewports.
            const viewport = el.closest('.moment-window, .map-strip');
            const clipped =
              el.matches('.print,.map-strip button') &&
              viewport &&
              ['clip', 'auto'].includes(getComputedStyle(viewport).overflowX);
            if (!clipped && !el.classList.contains('scenery'))
              issues.push([el.tagName, el.textContent.slice(0, 28), Math.ceil(r.right)]);
          }
          if (
            !el.classList.contains('sr-only') &&
            el.scrollWidth > el.clientWidth + 3 &&
            el.clientWidth > 0 &&
            el.matches('h1,h2,h3,.box,summary,.section-head,.header-inner,.desktop-nav,button')
          )
            issues.push('content ' + el.tagName + ' ' + el.textContent.slice(0, 30));
        }
        const nav = document.querySelector('.desktop-nav');
        if (nav.clientWidth && nav.clientHeight > 57) issues.push('wrapped header');
        return issues;
      });
      checked++;
      if (result.length) errors.push({ path, w, result });
    }
    if (checked % 70 === 0) console.log('layouts', checked);
  }
  console.log('Total render checks', checked, 'issues', errors.length, JSON.stringify(errors.slice(0, 15)));
  fs.writeFileSync('.cache/layouts.json', JSON.stringify({ checked, widths, errors }, null, 2));

  p.setDefaultTimeout(5000);
  const goto = async (path) => {
    await p.goto(base + path);
    await p.waitForSelector('main h1');
    await pause(550);
  };
  const click = async (sel) => {
    await p.waitForSelector(sel, { visible: true });
    if (await p.$eval(sel, (el) => el.closest('.topbar')?.hasAttribute('data-hidden'))) {
      await p.evaluate(() => window.scrollBy(0, -55));
      await p.waitForFunction(() => document.querySelector('.header-inner').getBoundingClientRect().top >= 0);
    }
    await p.$eval(sel, (el) => el.scrollIntoView({ block: 'center' }));
    await pause(80);
    await p.click(sel);
    await pause(170);
  };
  const read = (sel) => p.$eval(sel, (el) => el.textContent);
  const type = async (sel, value) => p.type(sel, value);
  const shot = async (name) => p.screenshot({ path: '.cache/test-' + name + '.jpg' });
  for (const width of widths) {
    await p.setViewport({ width, height: 800 });
    await goto('/');
    await p.waitForFunction(() => document.querySelector('.header-inner').getBoundingClientRect().top >= 0);
    assert(await p.$('.topbar.solid:not([data-hidden])'));
    await p.evaluate(() => window.scrollBy(0, 250));
    await p.waitForFunction(() => document.querySelector('.header-inner').getBoundingClientRect().bottom < 0);
    await p.evaluate(() => window.scrollBy(0, -35));
    await p.waitForFunction(() => document.querySelector('.header-inner').getBoundingClientRect().top >= 0);
    assert(await p.evaluate(() => window.scrollY > 100));
  }
  console.log('Floating hero navigation and scroll direction passed at all seven widths');
  await p.setViewport({ width: 390, height: 844 });
  await goto('/');
  await click('[aria-label="Next scene"]');
  assert.match(await read('.scene-label'), /Ella/);
  await click('.thumbs button:last-child');
  assert.match(await read('.scene-label'), /Galle/);
  assert(await p.$('#destination-map + #local-welcome + #featured-tours'));
  assert.equal((await p.$$('.signature-grid .trip-tile')).length, 4);
  assert(await p.$('.all-packages[href="/packages"]'));
  await click('.home-sections .filters button:nth-child(2)');
  assert.equal((await p.$$('.trip-tile h3 a[href^="/packages"]')).length, 1);
  await click('.home-sections .filters button:first-child');
  await click('.trip-tile .trip-enquire');
  await p.waitForSelector('.contact .box h2');
  assert.match(await read('.contact .box h2'), /classic island/);
  await goto('/#featured-tours');
  await click('.trip-tile:last-child .trip-arrow');
  await p.waitForSelector('.detail details');
  assert.equal(new URL(p.url()).pathname, '/packages/wild-sri-lanka');
  console.log('Welcome order, featured packages, filters, enquiry and tour links passed');
  await click('.menu-toggle');
  await click('.drawer a[href="/gallery"]');
  await p.waitForSelector('.gallery');
  await click('.filters button:last-child');
  assert.equal(await p.$$eval('.gallery button', (els) => els.length), 3);
  await click('.gallery button');
  await p.waitForSelector('dialog.lightbox[open]');
  await p.keyboard.press('ArrowRight');
  await pause(150);
  assert.match(await read('.lightbox p'), /2 \/ 3/);
  await p.keyboard.press('Escape');
  await pause(150);
  assert(!(await p.$('dialog[open]')));
  console.log('Carousel, mobile menu, gallery, keyboard passed');
  await click('.header-cta');
  await p.waitForSelector('dialog.quick[open]');
  await shot('quick');
  await type('.quick [name=Name]', 'Test');
  await type('.quick [name=Email]', 'test@example.com');
  await click('.quick form .btn');
  assert.match(await read('.quick .message'), /test@example.com/);
  await p.keyboard.press('Escape');
  await pause(200);
  await click('.header-cta');
  await click('dialog.quick a[href="/customize-tour"]');
  await p.waitForSelector('.plan');
  assert(!(await p.$('dialog[open]')));
  console.log('Quick planner, escape, detailed link passed');
  await goto('/packages');
  await type('input[type=search]', 'yala');
  await pause(200);
  assert((await p.$$('.tour')).length > 1);
  await click('.filters button:nth-child(2)');
  await p.waitForSelector('button.text-link');
  await click('button.text-link');
  assert.equal((await p.$$('.tour')).length, 16);
  await click('.tour[href="/packages/7-day-sri-lanka"]');
  await p.waitForSelector('.detail details');
  await click('main details:nth-of-type(2) summary');
  assert(await p.$('main details:nth-of-type(2)[open]'));
  await click('aside .btn');
  await p.waitForSelector('.plan');
  assert.match(await read('.plan'), /classic island/);
  console.log('Tour search, filters, itinerary and preset passed');
  const proceed = async () => {
    await click('.plan button[type=submit]');
    if (await p.evaluate(() => document.documentElement.scrollWidth > innerWidth))
      throw new Error('Overflow ' + (await read('.plan h2')));
  };
  for (const id of [
    'complete-tour',
    'custom-holiday',
    'vehicle-driver',
    'hotel-transfer',
    'airport-transfer',
  ]) {
    if (id !== 'complete-tour')
      await goto('/customize-tour?service=' + id + '&starTier=5Star&destination=Ella&vehicle=suv');
    await proceed();
    await proceed();
    assert.match(await read('.plan h2'), /Dates/);
    if (id.includes('transfer')) {
      await p.$eval('input[type=date]', (el) => {
        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(
          el,
          new Date().getFullYear() + 2 + '-06-10',
        );
        el.dispatchEvent(new Event('input', { bubbles: true }));
      });
      await p.$eval('input[type=time]', (el) => {
        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(el, '13:45');
        el.dispatchEvent(new Event('input', { bubbles: true }));
      });
      if (id === 'airport-transfer') {
        await p.select('select[name=Direction]', 'Airport to hotel');
        await type('input[name=Airport]', 'CMB');
        await type('input[name^=Hotel]', 'Test hotel');
      } else {
        await type('input[type=text][name^=Pickup]', 'Start');
        await type('input[name^=Drop]', 'Finish');
        await type('.plan textarea', 'Town');
      }
    } else {
      await click('input[name^=Flexible]');
      await type('input[name^=Preferred]', 'July');
      await type('input[name^=Approximate]', '7');
      if (id === 'vehicle-driver') {
        await type('input[type=text][name^=Pickup]', 'A');
        await type('input[name^=Drop]', 'B');
      }
    }
    await proceed();
    if (!(await read('.plan h2')).includes('Travellers'))
      console.log(
        await p.evaluate(() => [...document.querySelectorAll('input:invalid')].map((el) => el.name)),
      );
    assert.match(await read('.plan h2'), /Travellers/);
    await proceed();
    if (id === 'complete-tour' || id === 'custom-holiday') {
      assert.match(await read('.plan h2'), /Stays/);
      await proceed();
    }
    assert.match(await read('.plan h2'), /Contact/);
    await type('.plan [name=Name]', 'Test');
    await proceed();
    assert(await p.$('.plan [role=alert]'));
    await type('.plan [name=Email]', 'test@example.com');
    await proceed();
    const message = await read('.message');
    assert.match(message, /test@example.com/);
    if (id === 'complete-tour') assert.match(message, /classic island/);
    if (id === 'custom-holiday') assert.match(message, /5-star/);
    if (id.includes('transfer')) assert.match(message, /Transfer date: [0-9]{4}-06-10/);
    const link = await p.$('.draft a[href^="https://wa.me"]');
    if (link) assert.equal(new URL(await link.evaluate((a) => a.href)).searchParams.get('text'), message);
    assert.equal(
      decodeURIComponent(await p.$eval('.draft a[download]', (a) => a.href.split(',')[1])),
      message,
    );
    await click('.draft button:last-of-type');
    assert.match(await read('.plan h2'), /Contact/);
    console.log(id, 'passed');
  }
  await p.setViewport({ width: 1440, height: 900 });
  await goto('/contact?topic=feedback');
  await type('[name=Name]', 'Test');
  await type('[name=Message]', 'Demo');
  await type('[name=Email]', 'test@example.com');
  await click('form .btn');
  assert.match(await read('.message'), /feedback/);
  await click('.dropdown summary');
  await click('.dropdown a[href="/hotels"]');
  await p.waitForSelector('main .option');
  await click('.filters button:last-child');
  assert.equal((await p.$$('main .option')).length, 1);
  await click('.option a');
  await p.waitForSelector('.plan');
  await pause(200);
  assert.match(await p.$eval('[name=Accommodation]', (el) => el.value), /5-star/);
  await click('.desktop-nav a[href="/destinations"]');
  await p.waitForSelector('.destinations');
  await click('.filters button:nth-child(5)');
  assert.match(await read('.destinations'), /Yala/);
  await click('.place');
  await p.waitForSelector('aside .btn');
  await click('aside .btn');
  await p.waitForSelector('.plan');
  assert.match(await read('.plan'), /Including Yala/);
  await click('.brand');
  await p.waitForSelector('.hero');
  await pause(500);
  assert.equal(await p.$eval('link[rel=canonical]', (el) => new URL(el.href).pathname), '/');
  console.log('Contact, desktop dropdown, hotel & destination presets and homepage metadata passed');
  await goto('/#destination-map');
  await p.waitForSelector('.solid .header-search', { visible: true });
  await click('.header-search');
  await p.waitForSelector('.site-search[open]');
  assert.equal((await p.$$('.finder-cards a')).length, 4);
  assert(await p.$('.finder-shortcuts a[href="/map"]'));
  await click('.finder-tabs button:nth-child(3)');
  assert.equal((await p.$$('.finder-cards a[href^="/packages/"]')).length, 16);
  await click('.finder-tabs button:nth-child(4)');
  await click('.finder-pills button:nth-child(2)');
  assert(await p.$('.finder-list a[href="/destinations/ella#experience"]'));
  await p.keyboard.press('ArrowDown');
  assert(await p.$('.finder-list a[data-current]'));
  await p.keyboard.press('Enter');
  await p.waitForSelector('#experience');
  assert.equal(new URL(p.url()).hash, '#experience');
  await click('.header-search');
  await type('.site-search input', 'xyzabc');
  await click('.finder-empty button');
  await p.keyboard.press('ArrowUp');
  assert(await p.$('.finder-cards li:last-child a[data-current]'));
  await type('.site-search input', 'udawalawe');
  await p.waitForSelector('.site-search a[href="/destinations/udawalawe"]');
  await p.keyboard.press('Enter');
  await p.waitForSelector('.mast h1[aria-label="Udawalawe National Park"]');
  await p.keyboard.down('Control');
  await p.keyboard.press('k');
  await p.keyboard.up('Control');
  await p.waitForSelector('.site-search[open]');
  await p.keyboard.press('Escape');
  await p.waitForSelector('.site-search', { hidden: true });
  await p.setViewport({ width: 375, height: 812 });
  await click('.menu-toggle');
  await click('.drawer-search');
  await p.waitForSelector('.site-search[open]');
  await type('.site-search input', 'yala');
  await click('.site-search a[href="/destinations/yala"]');
  await p.waitForSelector('.mast h1[aria-label="Yala"]');
  console.log('Desktop, shortcut and mobile destination search passed');

  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
