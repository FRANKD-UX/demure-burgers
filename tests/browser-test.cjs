const { chromium } = require(process.env.PLAYWRIGHT_PACKAGE || 'playwright');
const { createServer } = require('node:http');
const { readFile, mkdir } = require('node:fs/promises');
const { resolve, extname, sep } = require('node:path');
const assert = require('node:assert/strict');
const root = resolve(__dirname, '..', 'dist');
const types = {'.html':'text/html','.css':'text/css','.js':'text/javascript','.webp':'image/webp','.woff2':'font/woff2'};
const server = createServer(async (req,res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const stem = '/demure-burgers/';
    if (!pathname.startsWith(stem)) { res.writeHead(404);res.end();return; }
    const local = resolve(root, pathname.slice(stem.length) || 'index.html');
    if (!local.startsWith(root+sep)) { res.writeHead(403);res.end();return; }
    const content = await readFile(local);
    res.writeHead(200,{'content-type': types[extname(local)] || 'application/octet-stream'});
    res.end(content);
  } catch(e) { if (!res.headersSent) res.writeHead(404);res.end(); }
});
(async()=>{
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  let browser;
  try{
    browser=await chromium.launch({headless:true,executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE||undefined,args:['--no-sandbox']});
    const url='http://127.0.0.1:'+server.address().port+'/demure-burgers/';
    await mkdir(resolve(__dirname,'../test-results'),{recursive:true});
    await mkdir(resolve(__dirname,'../docs/review'),{recursive:true});
    for(const width of [1920,1440,1024,768,375,320]){
      const page=await browser.newPage({viewport:{width,height:width<761?844:900},reducedMotion:'reduce'});
      const errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text())});
      page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});
      await page.goto(url);
      await page.evaluate(()=>document.fonts.ready);
      await page.locator('#menu-list .menu-entry').first().waitFor();
      for(const img of await page.locator('img').all()) {await img.scrollIntoViewIfNeeded();await img.evaluate(i=>i.decode());}
      await page.evaluate(()=>window.scrollTo(0,0));
      const dimensions=await page.evaluate(()=>{
        const lines = [...document.querySelectorAll('h1 span')].map(line => {
          const range = document.createRange();
          range.selectNodeContents(line);
          return range.getBoundingClientRect().toJSON();
        });
        return {scroll:document.documentElement.scrollWidth, lines};
      });
      assert(dimensions.scroll<=width, 'horizontal overflow at '+width+': '+dimensions.scroll);
      assert(dimensions.lines.every(line => line.right <= width && line.left >= 0), 'heading clipped at '+width);
      assert.equal(await page.locator('#menu-list .menu-entry').count(),8);
      for(const [category,count] of [['combos',8],['fries',5],['wings',2],['extras',2],['breakfast',1],['drinks',5],['burgers',8]]){
        await page.locator('[data-category="'+category+'"]').click();
        assert.equal(await page.locator('#menu-list .menu-entry').count(),count, category);
        assert.equal(await page.locator('[data-category="'+category+'"]').getAttribute('aria-pressed'),'true');
      }
      for (const category of ['burgers', 'fries', 'wings', 'combos', 'extras']) {
        await page.locator('.category-strip [data-select-category="'+category+'"]').click();
        assert.equal(await page.locator('[data-category="'+category+'"]').getAttribute('aria-pressed'),'true');
        assert.equal(new URL(page.url()).hash, '#menu');
      }
      await page.locator('.feast-copy [data-select-category="combos"]').click();
      assert(await page.getByRole('heading', { name: 'The Feast Fest Combo' }).isVisible());
      await page.locator('[data-category="burgers"]').click();
      assert(await page.getByRole('heading', { name: 'Tripple Cheese Burger' }).isVisible());
      assert.equal(await page.locator('.menu-price').first().textContent(), 'From R94.99');
      if(width<=760){
        assert(await page.locator('.mobile-order').isVisible());
        assert.equal(await page.locator('.mobile-order').getAttribute('href'),'#order');
        await page.locator('.mobile-toggle').click();
        assert.equal(await page.locator('.mobile-toggle').getAttribute('aria-expanded'),'true');
        assert(await page.getByRole('navigation',{name:'Main navigation'}).isVisible());
        await page.keyboard.press('Escape');
        assert.equal(await page.locator('.mobile-toggle').getAttribute('aria-expanded'),'false');
        assert(await page.locator('.mobile-toggle').evaluate(button => button === document.activeElement));
        await page.locator('.mobile-toggle').click();
        await page.locator('.navigation a[href="#order"]').first().click();
        assert.equal(await page.locator('.mobile-toggle').getAttribute('aria-expanded'),'false');
      }
      const socials = [
        ['Instagram', 'https://www.instagram.com/demureburgers/'],
        ['Facebook', 'https://web.facebook.com/profile.php?id=61572398680024'],
        ['TikTok', 'https://www.tiktok.com/@demureburgersptyltd'],
      ];
      for (const [name, href] of socials) {
        const featured = page.getByRole('navigation', { name: 'Follow Demure' }).getByRole('link', {name});
        const footer = page.locator('.footer-socials').getByRole('link', {name});
        assert.equal(await featured.getAttribute('href'), href);
        assert.equal(await footer.getAttribute('href'), href);
        assert.equal((await featured.locator('img').boundingBox()).width, 40);
        assert.equal((await footer.locator('img').boundingBox()).width, 28);
        const target = await footer.boundingBox();
        assert(target.width >= 44 && target.height >= 44, name);
      }
      const orderTiles = page.locator('.order-tile');
      assert.equal(await orderTiles.nth(0).getAttribute('href'), 'https://wa.me/27723337752');
      assert.equal(await orderTiles.nth(1).getAttribute('href'), 'https://www.mrd.com/delivery/restaurant/demure-burgers-northmead/36413');
      const [direct, delivery] = await Promise.all([orderTiles.nth(0).boundingBox(), orderTiles.nth(1).boundingBox()]);
      assert(Math.abs(direct.width - delivery.width) < 1);
      if (width <= 520) assert(delivery.y >= direct.y + direct.height);
      else assert.equal(direct.y, delivery.y);

      const photos = page.locator('.collection-grid a');
      assert.equal(await photos.count(), 10);
      const photoSizes = await photos.locator('img').evaluateAll(images => images.map(img => ({
        actual: img.clientWidth / img.clientHeight,
        natural: img.naturalWidth / img.naturalHeight,
        right: img.getBoundingClientRect().right,
      })));
      assert(photoSizes.every(photo => Math.abs(photo.actual - photo.natural) < .015 && photo.right <= width));
      assert(new Set(photoSizes.map(photo => photo.natural.toFixed(2))).size >= 3);

      const viewer = page.getByRole('dialog', { name: 'Demure Collection photo viewer' });
      const closePhoto = viewer.getByRole('button', { name: 'Close' });
      const firstPhoto = photos.first();
      await firstPhoto.focus();
      await page.keyboard.press('Enter');
      assert(await viewer.isVisible());
      assert(await closePhoto.evaluate(button => document.activeElement === button));
      const fullSize = viewer.locator('img');
      await fullSize.evaluate(img => img.decode());
      assert.equal(await fullSize.evaluate(img => img.naturalWidth), 1440);
      await page.keyboard.press('Tab');
      assert(await viewer.getByRole('button', { name: 'Previous photo' }).evaluate(button => document.activeElement === button));
      await page.keyboard.press('ArrowLeft');
      assert.equal(await fullSize.getAttribute('src'), await photos.last().evaluate(link => link.href));
      await viewer.getByRole('button', { name: 'Next photo' }).click();
      assert.equal(await fullSize.getAttribute('src'), await firstPhoto.evaluate(link => link.href));
      if (width === 1440 || width === 375) {
        const label = width === 1440 ? 'desktop' : 'mobile';
        await fullSize.evaluate(img => img.decode());
        await closePhoto.focus();
        await page.screenshot({path:resolve(__dirname,`../docs/review/${label}-lightbox.png`)});
      }
      await page.keyboard.press('Escape');
      await viewer.waitFor({state:'hidden'});
      assert(await firstPhoto.evaluate(link => document.activeElement === link));
      await photos.nth(1).click();
      await closePhoto.click();
      await viewer.waitFor({state:'hidden'});
      assert(await photos.nth(1).evaluate(link => document.activeElement === link));
      assert.equal(await page.locator('img').evaluateAll(imgs=>imgs.filter(i=>!i.complete||!i.naturalWidth).length),0);
      assert.equal(await page.evaluate(() => typeof window.gsap), 'undefined');
      await page.evaluate(()=>{ document.activeElement.blur(); window.scrollTo(0,0); });
      await page.screenshot({path:resolve(__dirname,'../test-results',width+'.png'),fullPage:true});
      if (width === 1440 || width === 375) {
        const label = width === 1440 ? 'desktop' : 'mobile';
        await page.screenshot({path:resolve(__dirname,`../docs/review/${label}-homepage.png`),fullPage:true});
        const heroBottom = await page.locator('.hero').evaluate(hero => hero.getBoundingClientRect().bottom);
        await page.screenshot({path:resolve(__dirname,`../docs/review/${label}-hero.png`),clip:{x:0,y:0,width,height:Math.ceil(heroBottom)}});
      }
      assert.deepEqual(errors,[]);
      console.log('PASS',width+'px', 'no overflow, 7 filters, category links, gallery, keyboard lightbox, ordering and socials, no console errors'+(width<=760?', mobile navigation':''));
      await page.close();
    }
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
    const motionErrors = [];
    page.on('pageerror', error => motionErrors.push(error.message));
    page.on('console', message => { if (message.type() === 'error') motionErrors.push(message.text()); });
    await page.goto(url);
    await page.waitForFunction(() => Boolean(window.gsap));
    await page.evaluate(() => window.scrollTo({ top: 300, behavior: 'instant' }));
    await page.waitForFunction(() => document.querySelector('.hero-photo').style.transform.includes('8.4px'));
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.waitForFunction(() => !document.querySelector('.hero-photo').style.transform);
    await page.locator('.category-strip [data-select-category="wings"]').click();
    assert.equal(await page.locator('[data-category="wings"]').getAttribute('aria-pressed'), 'true');
    assert.deepEqual(motionErrors, []);
    await page.close();
    console.log('PASS GSAP loaded locally, parallax, reduced-motion cleanup, menu still usable');
  } finally { if(browser) await browser.close(); server.close(); }
})().catch(error=>{console.error(error);process.exitCode=1;});
