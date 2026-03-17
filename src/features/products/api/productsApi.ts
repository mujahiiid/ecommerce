import httpClient from '../../../api/httpClient';
import type { Product } from '../types/product';
function product(value: unknown): Product {
 if (!value || typeof value !== 'object') throw new Error('Product not found');
 const item = value as Product;
 if (!['string','number'].includes(typeof item.id) || typeof item.title !== 'string' || typeof item.category !== 'string' || !Number.isFinite(item.price) || item.price < 0) throw new Error('Unexpected product data');
 return item;
}
export async function getAllProducts() {
 const response = await httpClient.get<unknown>('/products.json');
 if (!Array.isArray(response.data)) throw new Error('Unexpected catalog data');
 return {...response, data: response.data.map(product)};
}
export async function getProductById(id: string) {
 const response = await getAllProducts();
 const item = response.data.find(item => String(item.id) === id);
 if (!item) throw new Error('Product not found');
 return {...response, data: item};
}
export async function getCategories() {
 const response = await httpClient.get<unknown>('/categories.json');
 if (!Array.isArray(response.data) || !response.data.every(value => typeof value === 'string')) throw new Error('Unexpected categories');
 return {...response, data: response.data as string[]};
}
