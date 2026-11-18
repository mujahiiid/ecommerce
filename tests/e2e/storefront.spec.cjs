const {test, expect} = require('@playwright/test');
const {mockCatalog, login, shipping, stored} = require('./helpers.cjs');

test('browser checkout save failure preserves cart, stays on checkout, then retries exactly once', async ({page}) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await mockCatalog(page);
  // Browser-only fault injection. No application imports, environment switches or UI controls.
  await page.addInitScript(() => {
    const original = Storage.prototype.setItem;
    let failed = false;
    Storage.prototype.setItem = function(key, value) {
      if (this === localStorage && key === 'orders_1' && !failed) {
        failed = true;
        throw new DOMException('Test quota failure', 'QuotaExceededError');
      }
      return original.call(this, key, value);
    };
  });
  await login(page, '/products/1');
  await page.getByRole('button', {name: 'Add to Cart', exact: true}).click();
  await page.goto('/cart');
  await page.getByRole('button', {name: 'Increase quantity'}).click();
  await expect.poll(async () => (await stored(page)).cart[0]?.quantity).toBe(2);
  await page.reload();
  await page.getByRole('button', {name: 'Checkout', exact: true}).click();
  await shipping(page);
  const before = await stored(page);
  await page.getByRole('button', {name: 'Place demo order'}).click();
  await expect(page.getByRole('alert').filter({hasText: 'Could not save your order'})).toBeVisible();
  await expect(page).toHaveURL(/\/checkout$/);
  expect(await stored(page)).toEqual(before);
  await expect(page.getByRole('button', {name: 'Place demo order'})).toBeEnabled();
  await page.screenshot({path: 'test-results/checkout-save-failure.png', fullPage: true});
  await page.getByRole('button', {name: 'Place demo order'}).dblclick();
  await expect(page).toHaveURL(/\/orders$/);
  const after = await stored(page);
  expect(after.cart).toEqual([]);
  expect(after.orders).toHaveLength(1);
  expect(after.orders[0]).toMatchObject({total: 50, customerEmail: 'demo@example.com', shippingDetails: {fullName: 'Demo Customer', city: 'Demo City'}, items: [{title: 'Test Backpack', price: 25, quantity: 2}]});
  await page.reload();
  await expect(page.getByRole('heading', {name: 'Orders', exact: true})).toBeVisible();
  expect(await stored(page)).toEqual(after);
  await page.goto('/cart');
  await expect(page.getByRole('heading', {name: 'Your cart is empty'})).toBeVisible();
  expect(errors).toEqual([]);
});

test('catalog search, filter, sort, cart edits and logout work in the browser', async ({page}) => {
  await mockCatalog(page);
  await login(page);
  const cards = page.getByRole('region', {name: 'Products list'}).getByRole('article');
  await expect(cards).toHaveCount(3);
  await page.getByRole('searchbox', {name: 'Search products'}).fill('jacket');
  await expect(cards).toHaveCount(1);
  await expect(cards.first()).toContainText('Test Jacket');
  await page.getByRole('searchbox').fill('no match');
  await expect(page.getByText('No products match. Try a different search or category.')).toBeVisible();
  await page.getByRole('searchbox').fill('');
  await page.getByLabel('Filter by category').selectOption('clothing');
  await expect(cards).toHaveCount(2);
  await page.getByLabel('Sort products').selectOption('Price: Low to High');
  await expect(cards.first()).toContainText('Test Shirt');
  await page.getByLabel('Sort products').selectOption('Price: High to Low');
  await expect(cards.first()).toContainText('Test Jacket');
  await cards.first().getByRole('button', {name: 'Add to Cart'}).click();
  await page.goto('/cart');
  await page.getByRole('button', {name: 'Increase quantity'}).click();
  await expect.poll(async () => (await stored(page)).cart[0]?.quantity).toBe(2);
  await page.getByRole('button', {name: 'Decrease quantity'}).click();
  await expect.poll(async () => (await stored(page)).cart[0]?.quantity).toBe(1);
  await page.getByRole('button', {name: 'Remove', exact: true}).click();
  await expect(page.getByRole('heading', {name: 'Your cart is empty'})).toBeVisible();
  await page.getByRole('button', {name: /Ahmed/}).click();
  await page.getByRole('button', {name: /Logout/}).click();
  await page.goto('/checkout');
  await expect(page).toHaveURL(/\/login\?from=%2Fcheckout$/);
  await page.reload();
  await expect(page.getByRole('button', {name: 'Login', exact: true})).toBeVisible();
});

test('catalog network failure exposes retry and recovers', async ({page}) => {
  await page.route('**/catalog/*.json', route => route.abort('failed'));
  await page.goto('/products');
  await expect(page.getByRole('alert').filter({hasText: 'The collection is unavailable'})).toBeVisible();
  await page.unroute('**/catalog/*.json');
  await mockCatalog(page);
  await page.getByRole('button', {name: 'Try again'}).click();
  await expect(page.getByRole('region', {name: 'Products list'}).getByRole('article')).toHaveCount(3);
});

test('keyboard menus, skip link and form errors are accessible', async ({page}) => {
  await mockCatalog(page);
  await login(page, '/products/1');
  await page.getByRole('button', {name: 'Add to Cart', exact: true}).click();
  await page.goto('/checkout');
  await page.getByRole('button', {name: 'Place demo order'}).click();
  for (const id of ['fullName', 'email', 'address', 'city', 'postalCode', 'country']) {
    await expect(page.locator('#' + id)).toHaveAttribute('aria-invalid', 'true');
    await expect(page.locator('#' + id)).toHaveAttribute('aria-describedby', id + '-error');
    await expect(page.locator('#' + id + '-error')).toBeVisible();
  }
  await page.setViewportSize({width: 375, height: 900});
  const toggle = page.getByRole('button', {name: 'Toggle navigation'});
  await toggle.press('Enter');
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await page.getByRole('navigation', {name: 'Mobile navigation'}).getByRole('link', {name: 'Home', exact: true}).press('Escape');
  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await page.getByRole('link', {name: 'Skip to content'}).press('Enter');
  await expect(page.locator('main')).toBeFocused();
  await page.setViewportSize({width: 1440, height: 1000});
  const account = page.getByRole('button', {name: /Ahmed/});
  await account.press('Enter');
  await page.getByRole('link', {name: /My Orders/}).press('Escape');
  await expect(account).toBeFocused();
});
