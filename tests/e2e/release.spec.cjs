const {test, expect} = require('@playwright/test');
const fs = require('node:fs/promises');
const path = require('node:path');
const {login, shipping, stored} = require('./helpers.cjs');

test('bundled catalog production journey and current responsive screenshots', async ({page}) => {
  test.skip(process.env.RUN_LIVE_QA !== '1', 'Explicit release check uses the bundled FORME catalog.');
  test.setTimeout(240000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => {if (message.type() === 'error') errors.push(message.text());});
  const screenshotDir = path.resolve('screenshots/release');
  await fs.mkdir(screenshotDir, {recursive: true});
  await login(page, '/products/forme-003');
  await expect(page.getByRole('heading', {name: 'The City Coat', exact: true})).toBeVisible();
  await page.getByRole('button', {name: 'Add to Cart', exact: true}).click();
  await page.goto('/checkout');
  await shipping(page);
  await page.getByRole('button', {name: 'Place demo order'}).dblclick();
  await expect(page).toHaveURL(/\/orders$/);
  await expect.poll(async () => (await stored(page)).orders.length).toBe(1);
  const saved = await stored(page);
  expect(saved.cart).toEqual([]);
  expect(saved.orders[0].total).toBe(240);
  await page.reload();
  await expect(page.getByRole('heading', {name: 'Orders', exact: true})).toBeVisible();
  expect(await stored(page)).toEqual(saved);
  await page.goto('/products/forme-003');
  await page.getByRole('button', {name: 'Add to Cart', exact: true}).click();
  await expect.poll(async () => (await stored(page)).cart.length).toBe(1);
  const routes = [
    ['home', '/', () => page.getByRole('link', {name: /The City Coat/}).first()],
    ['products', '/products', () => page.getByRole('searchbox', {name: 'Search products'})],
    ['details', '/products/forme-003', () => page.getByRole('button', {name: 'Add to Cart', exact: true})],
    ['login', '/login', () => page.getByRole('button', {name: 'Login', exact: true})],
    ['cart', '/cart', () => page.getByRole('button', {name: 'Checkout', exact: true})],
    ['checkout', '/checkout', () => page.getByRole('button', {name: 'Place demo order'})],
    ['orders', '/orders', () => page.getByRole('heading', {name: 'Orders', exact: true})],
  ];
  const matrix = [];
  for (const width of [375, 768, 1440]) {
    await page.setViewportSize({width, height: 1000});
    for (const [name, route, ready] of routes) {
      await page.goto(route);
      await expect(ready()).toBeVisible();
      await page.evaluate(() => document.fonts.ready);
      await page.waitForFunction(() => Array.from(document.images).filter(img => img.getBoundingClientRect().top < innerHeight).every(img => img.complete && img.naturalWidth > 0));
      await expect(page.locator('main')).toHaveCount(1);
      const measurement = await page.evaluate(() => ({width: innerWidth, scrollWidth: document.documentElement.scrollWidth, muted: getComputedStyle(document.documentElement).getPropertyValue('--app-muted').trim()}));
      expect(measurement.scrollWidth, `${name} at ${width}px must not overflow`).toBeLessThanOrEqual(width);
      expect(measurement.muted).toBe('#626262');
      matrix.push({page: name, ...measurement});
      await page.screenshot({path: path.join(screenshotDir, `${name}-${width}.jpg`), type: 'jpeg', quality: 85});
    }
  }
  await fs.writeFile('test-results/responsive-matrix.json', JSON.stringify(matrix, null, 2));
  expect(errors).toEqual([]);
});
