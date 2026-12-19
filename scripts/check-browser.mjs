// Run against the local production build, including lazy routes and real browser downloads.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import axe from 'axe-core';
import { chromium, firefox, webkit } from 'playwright';
import { preview } from 'vite';
import { contrastRatio } from '../src/components/Footer/footerContrast.js';
import { opticalSensor } from '../src/data/opticalSensor.mjs';

const engine = process.argv[2] || 'chromium';
const engines = { chromium, firefox, webkit };
assert(Object.hasOwn(engines, engine), 'Choose chromium, firefox or webkit');
const server = await preview({ preview: { host: '127.0.0.1', port: 0, open: false } });
const origin = 'http://127.0.0.1:' + server.httpServer.address().port;
const errors = [];
let browser;

async function openPage(width) {
  const page = await browser.newPage({
    viewport: { width, height: 812 }, reducedMotion: 'reduce', serviceWorkers: 'block',
  });
  page.setDefaultTimeout(10000);
  page.on('pageerror', error => errors.push(page.url() + ' ' + error.message));
  page.on('response', response => {
    if (response.status() >= 400) errors.push(response.status() + ' ' + response.url());
  });
  await page.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.origin !== origin || url.pathname.startsWith('/_vercel/')) return route.fulfill({ status: 204 });
    return route.continue();
  });
  return page;
}

async function visit(page, path) {
  await page.goto(origin + path, { waitUntil: 'domcontentloaded' });
  // A static search snapshot can appear before the interactive route is ready.
  await page.locator('[data-route-motion-root] h1').first().waitFor({ state: 'attached' });
  await page.evaluate(() => document.fonts.ready.then(() => true));
}

async function audit(page) {
  await page.addScriptTag({ content: axe.source });
  const violations = await page.evaluate(async () => {
    const { violations } = await window.axe.run({
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] },
      resultTypes: ['violations'],
    });
    return violations.map(rule => [rule.id, rule.nodes.map(node => node.target)]);
  });
  assert.deepEqual(violations, [], 'Accessibility violations on ' + page.url());
}

async function checkDialog(page, trigger, inspect) {
  await trigger.press('Enter');
  const dialog = page.getByRole('dialog');
  await dialog.waitFor({ state: 'attached' });
  const inside = () => dialog.evaluate(el => el.contains(document.activeElement));
  assert(await inside(), 'Focus did not enter the dialog');
  const count = await dialog.locator('button:visible, input:visible, a[href]:visible').count();
  for (const key of ['Tab', 'Shift+Tab']) {
    for (let i = 0; i < count + 2; i++) {
      await page.keyboard.press(key);
      assert(await inside(), key + ' left the dialog');
    }
  }
  await inspect?.(dialog);
  await page.keyboard.press('Escape');
  await dialog.waitFor({ state: 'hidden' });
  assert(await trigger.evaluate(el => el === document.activeElement), 'Dialog lost the original focus');
}

async function checkNavigation(page) {
  await visit(page, '/journal/');
  await audit(page);
  assert(await page.locator('#journal-title').evaluate(title =>
    title.previousElementSibling.getBoundingClientRect().right <= innerWidth
  ), 'The Journal backdrop is clipped');
  // In macOS WebKit, Option-Tab includes links in the keyboard navigation order.
  await page.keyboard.press(engine === 'webkit' && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab');
  assert(await page.locator('.header-skip:focus').count());
  await page.keyboard.press('Enter');
  assert(await page.locator('#portfolio-content:focus').count());
  await checkDialog(page, page.locator('#portfolio-menu-toggle'));
  const links = page.locator('footer .footer-primary-nav').locator('button:visible, a:visible');
  const boxes = await links.evaluateAll(items => items.filter(el => !el.closest('[inert]')).map(el => {
    const { left, right } = el.getBoundingClientRect();
    return [left, right];
  }));
  assert.equal(boxes.length, 5);
  for (const [index, [left, right]] of boxes.entries()) {
    assert(left >= (boxes[index - 1]?.[1] ?? 0) && right <= 320, 'Overlapping or clipped navigation');
  }
  for (const [arrow, position] of [['ArrowUp', 'last'], ['ArrowDown', 'first']]) {
    const trigger = page.locator('.footer-articles-trigger');
    await trigger.press(arrow);
    await page.locator('#footer-article-links a:' + position + '-child:focus').waitFor({ state: 'attached' });
    await page.keyboard.press('Escape');
    assert(await trigger.evaluate(el => el === document.activeElement));
  }
}

async function checkFigures(page) {
  // Verify the curve before any animation or later render can fill in its path.
  await page.addInitScript(() => {
    if (location.pathname !== '/metrology') return;
    const firstRender = new MutationObserver(() => {
      const curve = document.querySelector('svg[aria-label^="Conceptual two-peak curve"] path');
      if (!curve) return;
      window.initialRamanCurve = curve.getAttribute('d');
      firstRender.disconnect();
    });
    firstRender.observe(document, { childList: true, subtree: true });
  });
  for (const path of ['/nanofluids', '/simulate-atoms', '/metrology']) {
    await visit(page, path);
    await audit(page);
    if (path === '/metrology') {
      const initial = await page.evaluate(() => window.initialRamanCurve);
      assert.match(initial, /^M/, 'The initial Raman curve is missing');
      const samples = page.getByRole('group', { name: 'Inspect MoS₂ centrifuge fraction' });
      await samples.getByRole('button').first().press('Enter');
      await page.waitForFunction(original => {
        const curve = document.querySelector('svg[aria-label^="Conceptual two-peak curve"] path');
        const d = curve.getAttribute('d');
        return d && d.startsWith('M') && d !== original;
      }, initial);
    }
    const trigger = page.locator('main button[aria-label^="Inspect"]').first();
    await checkDialog(page, trigger, async dialog => {
      await dialog.locator('img').evaluate(img => img.decode());
      await dialog.getByRole('button', { name: '3×' }).click();
      const stage = dialog.locator('[data-zoomed="true"]');
      const initial = await stage.evaluate(el => el.firstElementChild.style.transform);
      await stage.press('ArrowRight');
      assert.notEqual(await stage.evaluate(el => el.firstElementChild.style.transform), initial);
      await dialog.getByRole('button', { name: 'Reset' }).press('Enter');
      assert(await dialog.locator('button[aria-pressed="true"]:focus').count());
    });
  }
}

async function checkLinks(page) {
  for (const path of ['/venture#market', '/work-story?from=article#evidence', '/nanofluids#%73ynthesis']) {
    await visit(page, path);
    await page.waitForFunction(() => {
      const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (!target) return false;
      const top = target.getBoundingClientRect().top;
      return top >= -1 && top < innerHeight;
    });
    if (path.startsWith('/work-story')) assert(page.url().endsWith('/R&D-Portfolio?from=article#evidence'));
    if (path.startsWith('/venture')) {
      await audit(page);
      const labels = page.locator('main small').filter({ hasText: /^(ENTREPRENEURIAL LEAD|TECHNICAL LEAD|THE JOURNEY)$/ });
      const colors = await labels.evaluateAll(items => items.map(label => {
        const rgb = value => value.match(/\d+/g).slice(0, 3).map(Number);
        const paper = label.closest('[data-footer-surface="light"]');
        return [rgb(getComputedStyle(label).color), rgb(getComputedStyle(paper).backgroundColor)];
      }));
      assert.equal(colors.length, 3);
      for (const [ink, background] of colors) assert(contrastRatio(ink, background) >= 4.5);
    }
  }
  // Simulate late web fonts shifting the final chapter without a network dependency.
  const target = page.locator('#synthesis');
  const offset = await target.evaluate(el => parseFloat(getComputedStyle(el).scrollMarginTop));
  const shift = margin => target.evaluate((section, margin) => {
    section.style.marginTop = margin + 'px';
    const before = section.getBoundingClientRect().top;
    document.fonts.dispatchEvent(new Event('loadingdone'));
    return [before, section.getBoundingClientRect().top];
  }, margin);
  const [shifted, corrected] = await shift(1200);
  assert(shifted > offset + 500, 'The simulated font swap did not move the chapter');
  assert(Math.abs(corrected - offset) < 2, 'Font swap left the chapter at ' + corrected + ' instead of ' + offset);
  await page.keyboard.press('PageUp');
  const [before, after] = await shift(1800);
  assert.equal(after, before, 'Late fonts overrode user navigation');
  await visit(page, '/AcademicCV');
  await page.waitForFunction(() => {
    const links = [...document.querySelectorAll('footer nav :is(button, a)')]
      .filter(el => el.clientWidth && !el.closest('[inert]'));
    return links.length === 5 && links.every(el => el.dataset.footerInkMode === 'dark'
      && Number(el.dataset.footerContrastRatio) >= 4.5);
  });
  await visit(page, '/simulate-atoms/');
  assert.equal(await page.locator('.header-section-label span:last-child').textContent(), 'Atomic simulation');
  await visit(page, '/missing-' + 'very-long-path-'.repeat(5));
  const menu = page.locator('#portfolio-menu-toggle');
  const box = await menu.boundingBox();
  assert(box.x >= 0 && box.x + box.width <= page.viewportSize().width, '404 menu is off screen');
  await checkDialog(page, menu);
  await visit(page, '/Graphene#bad%');
  await visit(page, '/nanofluids#3D%20example');
}

async function checkInteractions(page) {
  await visit(page, '/');
  await checkDialog(page, page.locator('main button[aria-label^="Explore "]').first(), () => audit(page));
  await visit(page, '/Mafia');
  await checkDialog(page, page.locator('.toolbar-pill-btn').first(), async dialog => {
    await dialog.locator('input').first().fill('Test player');
    await audit(page);
  });
  await visit(page, opticalSensor.path);
  await audit(page);
  await page.locator('#btnLoopOpen').press('Enter');
  assert.equal(await page.locator('#btnLoopOpen').getAttribute('aria-pressed'), 'true');
  assert.equal(await page.locator('#btnLoopClosed').getAttribute('aria-pressed'), 'false');
  await page.locator('[data-expand]').first().press('Enter');
  await page.locator('dialog[open] img').evaluate(img => img.decode());
  await page.keyboard.press('Escape');
  await page.locator('dialog[open]').waitFor({ state: 'hidden' });
}

async function checkWebGLFallback(page) {
  const assets = [];
  page.on('request', req => {
    if (/grapheneNew1|GrapheneExplorer-|three-(core|renderer)-/.test(req.url())) assets.push(req.url());
  });
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      return type === 'webgl2' ? null : getContext.call(this, type, ...args);
    };
  });
  await visit(page, '/Graphene#graphene-explorer');
  const stage = page.getByRole('group', { name: 'Carbon structure explorer' });
  const layers = stage.locator('svg[role="img"] use');
  await layers.first().waitFor({ state: 'attached' });
  assert.equal(await layers.count(), 3);
  const spacing = await layers.first().getAttribute('y');
  await page.locator('#layer-separation').press('End');
  assert.notEqual(await layers.first().getAttribute('y'), spacing);
  await page.locator('#graphene-explorer').getByRole('button', { name: 'Graphene', exact: true }).click();
  assert.equal(await layers.count(), 1);
  assert.equal(await stage.getAttribute('aria-busy'), 'false');
  assert.deepEqual(assets, [], '3D assets were requested without WebGL');
}

async function checkOptionalScripts(page) {
  // Simulate a lost connection after the main route and navigation load.
  const effect = '**/assets/FooterLiquidGlass-*.js';
  await page.route(effect, route => route.abort());
  await Promise.all([page.waitForEvent('requestfailed', req => req.url().includes('FooterLiquidGlass')), visit(page, '/journal/')]);
  await page.route('**/assets/*.js', route => route.abort());
  const book = page.getByRole('button', { name: 'Book a call' });
  await book.press('Enter');
  const dialog = page.getByRole('dialog', { name: 'Book a call' });
  await dialog.getByRole('status').filter({ hasText: /couldn’t load/ }).waitFor();
  assert(await dialog.locator('a[href^="https://calendly.com/"]').isVisible());
  await page.keyboard.press('Escape');
  assert(await page.locator('#journal-title').isVisible());
}

async function checkDownloads(page) {
  await visit(page, '/AcademicCV?from=test#academic-record');
  await page.getByRole('tab', { name: 'Education', selected: true }).press('ArrowRight');
  await page.waitForURL('**/AcademicCV?from=test#overview');
  for (const filename of ['materials-rd-resume.pdf', 'academic-cv.pdf']) {
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.locator('a[download][href="/' + filename + '"]').click(),
    ]);
    const contents = await readFile(await download.path());
    assert.equal(contents.subarray(0, 5).toString(), '%PDF-');
    assert(contents.equals(await readFile('dist/' + filename)));
  }
}

try {
  browser = await engines[engine].launch();
  const narrow = await openPage(320);
  await checkNavigation(narrow);
  await checkLinks(narrow);
  await checkFigures(narrow);
  await checkInteractions(narrow);
  await checkWebGLFallback(narrow);
  const desktop = await openPage(1360);
  await checkDownloads(desktop);
  // Use a fresh context so the footer is not already cached by the CV page.
  await checkOptionalScripts(await openPage(1360));
  assert.deepEqual(errors, [], 'Unexpected browser errors');
  console.log(engine + ' checks passed for navigation, accessibility, figures, downloads and offline fallbacks.');
} finally {
  await browser?.close();
  await server.close();
}
