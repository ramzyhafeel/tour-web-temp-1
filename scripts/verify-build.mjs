import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';

function assertStaticContent(html, route) {
  assert.doesNotMatch(
    html,
    /<template id="B:|<div hidden id="S:|<!--\$[?!]-->/,
    `Unresolved React boundary on ${route}`,
  );
  assert.doesNotMatch(
    html,
    /<script\b(?![^>]*\bsrc=|[^>]*\btype="application\/ld\+json")[^>]*>/i,
    `Unexpected inline script on ${route}`,
  );
}

const sitemap = await readFile('dist/sitemap.xml', 'utf8');
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => new URL(match[1]));
assert(urls.length > 1, 'Sitemap must include the site routes');
assert.equal(new Set(urls.map(String)).size, urls.length, 'Sitemap URLs must be unique');
const routes = new Set(urls.map((url) => url.pathname));
const titles = new Set(),
  descriptions = new Set();
for (const url of urls) {
  const route = url.pathname;
  const html = await readFile(route === '/' ? 'dist/index.html' : `dist${route}.html`, 'utf8');
  assertStaticContent(html, route);
  assert(html.includes(`data-prerendered="${route}"`), `Missing rendered content: ${route}`);
  assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, `Expected one page heading: ${route}`);
  assert(html.includes(`<link rel="canonical" href="${url.href}"`), `Wrong canonical: ${route}`);
  assert(/<meta name="description" content="[^"]+"/.test(html), `Missing description: ${route}`);
  assert(!/<meta name="robots" content="[^"]*noindex/.test(html), `Unexpected noindex: ${route}`);
  const structured = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
  assert.equal(structured.length, 1, `Expected one structured data block: ${route}`);
  const graph = JSON.parse(structured[0][1])['@graph'];
  const title = html.match(/<title>(.+?)<\/title>/)[1];
  const description = html.match(/<meta name="description" content="([^"]+)"/)[1];
  assert(!titles.has(title) && !descriptions.has(description), 'Duplicate metadata on ' + route);
  titles.add(title);
  descriptions.add(description);
  if (route !== '/')
    assert(
      graph.some((n) => n['@type'] === 'BreadcrumbList'),
      'Missing breadcrumbs on ' + route,
    );
  for (const [, href] of html.matchAll(/<a [^>]*?href="(\/[^"]*)"/g)) {
    assert(routes.has(new URL(href, url).pathname), 'Broken link on ' + route + ' to ' + href);
  }
  const image = new URL(html.match(/<meta property="og:image" content="([^"]+)"/)[1]);
  assert.equal(image.origin, url.origin);
  await access('dist' + image.pathname);
  for (const [, asset] of html.matchAll(/(\/images\/[a-z0-9-]+\.(?:avif|webp|jpg))/g))
    await access('dist' + asset);

  for (const [, asset] of html.matchAll(/(?:src|href)="(\/[^"#?]*\.[^"#?]+)"/g)) {
    await access(`dist${asset}`).catch(() => {
      throw new Error(`Missing asset ${asset} on ${route}`);
    });
  }
}
const notFound = await readFile('dist/404.html', 'utf8');
assertStaticContent(notFound, '/404');
assert(/<meta name="robots" content="noindex, follow"/.test(notFound), '404 must not be indexed');
const robots = await readFile('dist/robots.txt', 'utf8');
assert(!/^Agentmap:/m.test(robots), 'Nonstandard robots directive');
const hosting = JSON.parse(await readFile('vercel.json', 'utf8'));
assert.equal(hosting.cleanUrls, true, 'Static route URLs require cleanUrls');
assert(!hosting.rewrites?.length, 'Do not rewrite static pages or missing routes to the homepage');
console.log(
  `Passed: ${urls.length} static routes, metadata, structured data, local assets, sitemap, robots and 404.`,
);
