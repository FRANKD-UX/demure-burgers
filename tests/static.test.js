import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const site = new URL('../', import.meta.url);
const html = await readFile(new URL('index.html', site), 'utf8');
const css = await readFile(new URL('styles.css', site), 'utf8');
const readme = await readFile(new URL('README.md', site), 'utf8');
const js = await readFile(new URL('script.js', site), 'utf8');
test('all local HTML and CSS assets exist', async () => {
  const links = [...html.matchAll(/(?:src|href)="(\.\/[^"]+)"/g)].map(m=>m[1]);
  const cssUrls = [...css.matchAll(/url\("(\.\/[^"]+)"\)/g)].map(m=>m[1]);
  const responsiveImages = [...html.matchAll(/srcset="([^"]+)"/g)]
    .flatMap(([, value]) => value.split(',').map((source) => source.trim().split(' ')[0]));
  const scriptImports = [...js.matchAll(/new URL\('(\.\/[^']+)', import.meta.url\)/g)].map(m=>m[1]);
  for (const path of [...links, ...responsiveImages, ...cssUrls, ...scriptImports]) {
    assert((await stat(fileURLToPath(new URL(path,site)))).size > 0, path);
  }
});
test('all same-page anchor targets exist', () => {
  for (const [,id] of html.matchAll(/href="#([^"]+)"/g)) assert(html.includes('id="'+id+'"'), '#'+id);
});
test('ordering destinations are authentic and do not invite walk-ins', () => {
  assert(html.includes('https://wa.me/27723337752'));
  assert(html.includes('https://www.mrd.com/delivery/restaurant/demure-burgers-northmead/36413'));
  assert(html.includes('Virtual kitchen — strictly no walk-ins.'));
  assert(!html.includes('Kitchen hours'));
});
test('the gallery excludes held photographs and project attribution stays in the README', () => {
  const ids = [...html.matchAll(/\.\/assets\/photography\/(?:collection\/)?(\d\d)-/g)].map(m => m[1]);
  assert.deepEqual([...new Set(ids)].sort(), ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '16', '17']);
  assert(!html.includes('hero-burger.webp'));
  assert(!/Independent 100 Websites Challenge concept/i.test(html));
  assert(/independent 100 Websites Challenge concept/i.test(readme));
});
test('menu categories correspond to local data and no backend is required', () => {
  const categories = [...html.matchAll(/data-category="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(categories.length,7);
  for(const category of categories) assert(js.includes('  '+category+': ['));
  assert(!js.includes('fetch('));
});
