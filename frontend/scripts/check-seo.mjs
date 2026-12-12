import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { SITE_URL, routeMeta, structuredData } from '../src/data/seo.js';

const dist = new URL('../dist/', import.meta.url);
for (const [path, meta] of Object.entries(routeMeta)) {
  const html = await readFile(new URL(path === '/' ? 'index.html' : 'about/index.html', dist), 'utf8');
  assert.equal((html.match(/<h1\b/g) || []).length, 1, `${path}: exactly one main heading`);
  assert.equal((html.match(/rel="canonical"/g) || []).length, 1);
  assert.ok(html.includes(`href="${SITE_URL}${path}"`), `${path}: production canonical`);
  assert.ok(html.includes(`<title>${meta.title.replaceAll('&', '&amp;')}</title>`));
  assert.ok(html.includes('id="main-content"'));
  assert.ok(!html.includes('LOADING PROJECTS'));
  assert.ok(!html.includes('hassaanmughal.com'));
  const json = html.match(/<script id="structured-data" type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.deepEqual(JSON.parse(json[1]), structuredData(path));
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(new Set(ids).size, ids.length, `${path}: unique element IDs`);
  for (const match of html.matchAll(/(?:src|href)="(\/[^"#?]*)(?:[?#][^"]*)?"/g)) {
    const asset = decodeURIComponent(match[1]);
    if (asset === '/' || asset === '/about/') continue;
    await access(new URL(`.${asset}`, dist));
  }
  if (path === '/') {
    for (const title of ['FINDMYPET', 'PACMAN', 'HALAL SCAN', 'QUEUEFREE', 'BATTLE CITY AI']) assert.ok(html.includes(title), `${title}: present without JavaScript`);
    assert.ok(!html.includes('opacity:0;transform:translateY'), 'Content is visible without JavaScript');
  } else {
    assert.ok(html.includes('FAST NUCES'));
    assert.ok(html.includes('Computer Science'));
  }
  console.log(`SEO checks passed: ${path}`);
}
const robots = await readFile(new URL('robots.txt', dist), 'utf8');
assert.ok(robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`));
const sitemap = await readFile(new URL('sitemap.xml', dist), 'utf8');
assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]), Object.keys(routeMeta).map((path) => `${SITE_URL}${path}`));
const notFound = await readFile(new URL('404.html', dist), 'utf8');
assert.ok(notFound.includes('noindex, follow'));
assert.ok(!notFound.includes('rel="canonical"'));
assert.ok(!notFound.includes('type="module"'));
console.log('Sitemap, robots, local assets, structured data, and 404 checks passed.');
