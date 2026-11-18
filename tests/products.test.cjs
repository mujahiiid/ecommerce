const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');

test('bundled catalog has unique stable IDs, matching categories and local image assets', () => {
  const products = JSON.parse(fs.readFileSync('public/catalog/products.json', 'utf8'));
  const categories = JSON.parse(fs.readFileSync('public/catalog/categories.json', 'utf8'));
  assert.ok(products.length > 0);
  assert.equal(new Set(products.map(item => item.id)).size, products.length);
  assert.deepEqual([...new Set(products.map(item => item.category))].sort(), [...categories].sort());
  for (const item of products) {
    assert.match(item.id, /^forme-\d+$/);
    assert.ok(item.title.trim() && item.description.trim());
    assert.ok(Number.isFinite(item.price) && item.price > 0);
    assert.match(item.image, /^\/catalog\/[a-z]+\.jpg$/);
    assert.ok(fs.existsSync('public' + item.image));
    assert.equal(item.rating, undefined, 'fictional products must not invent reviews');
  }
});

function api(get) {
  const exports = {};
  const code = ts.transpileModule(fs.readFileSync('src/features/products/api/productsApi.ts','utf8'), {
    compilerOptions: {module: ts.ModuleKind.CommonJS},
  }).outputText;
  vm.runInNewContext(code, {exports, require: () => ({__esModule: true, default: {get}})});
  return exports;
}

test('product API propagates unavailable network responses for query error handling', async () => {
  const products = api(async () => { throw new Error('Network unavailable'); });
  for (const request of [() => products.getAllProducts(), () => products.getProductById('1'), () => products.getCategories()]) {
    await assert.rejects(request, /Network unavailable/);
  }
});

test('product API rejects malformed payloads instead of rendering invalid catalog data', async () => {
  for (const data of [null, {}, [{id: 1, title: 'Item', category: 'Demo', price: -1}]]) {
    await assert.rejects(() => api(async () => ({data})).getAllProducts());
  }
  await assert.rejects(() => api(async () => ({data: []})).getProductById('missing'), /Product not found/);
  await assert.rejects(() => api(async () => ({data: ['valid', 3]})).getCategories(), /Unexpected categories/);
});

test('product API resolves a stable product ID from the catalog', async () => {
  const item = {id: 'a/b', title: 'Item', category: 'Demo', price: 12.5};
  let requested;
  const products = api(async path => {requested = path; return {data: [item]};});
  assert.equal((await products.getProductById('a/b')).data, item);
  assert.equal(requested, '/products.json');
});
