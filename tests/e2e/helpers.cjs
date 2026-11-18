const {expect} = require('@playwright/test');

const products = [
  {id: 1, title: 'Test Backpack', category: 'accessories', price: 25, image: '/product-placeholder.svg', description: 'A deterministic browser-test product.', rating: {rate: 4, count: 10}},
  {id: 2, title: 'Test Jacket', category: 'clothing', price: 55.99, image: '/product-placeholder.svg', description: 'A deterministic browser-test product.', rating: {rate: 5, count: 20}},
  {id: 3, title: 'Test Shirt', category: 'clothing', price: 15, image: '/product-placeholder.svg', description: 'A deterministic browser-test product.', rating: {rate: 3, count: 5}},
];

async function mockCatalog(page) {
  await page.route('**/catalog/*.json', async route => {
    const path = new URL(route.request().url()).pathname;
    const data = path.endsWith('/categories.json') ? ['accessories', 'clothing']
      : path.endsWith('/products.json') ? products : products.find(product => String(product.id) === path.split('/').pop()) ?? null;
    await route.fulfill({json: data});
  });
}

async function login(page, returnPath = '/products') {
  await page.goto('/login?from=' + encodeURIComponent(returnPath));
  await page.getByRole('button', {name: 'Login', exact: true}).click();
  await expect(page).toHaveURL(new RegExp(returnPath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$'));
}

async function shipping(page) {
  const fields = {fullName: 'Demo Customer', email: 'demo@example.com', address: '123 Example Street', city: 'Demo City', postalCode: '12345', country: 'Demo Country'};
  for (const [id, value] of Object.entries(fields)) await page.locator('#' + id).fill(value);
}

async function stored(page) {
  return page.evaluate(() => ({cart: JSON.parse(localStorage.getItem('cart_1') || '[]'), orders: JSON.parse(localStorage.getItem('orders_1') || '[]')}));
}

module.exports = {products, mockCatalog, login, shipping, stored};
