import type { CartItem } from '../../products/types/product';
export function readCartFromStorage(key: string): CartItem[] {
 const raw = localStorage.getItem(key);
 if (!raw) return [];
 let data: unknown;
 try { data = JSON.parse(raw); } catch { throw new Error('Saved cart is damaged. Clear this site’s storage to reset it.'); }
 if (!Array.isArray(data) || !data.every(item => item && typeof item.title === 'string' && ['string','number'].includes(typeof item.id) && Number.isFinite(item.price) && item.price >= 0 && Number.isSafeInteger(item.quantity) && item.quantity > 0)) throw new Error('Saved cart is invalid. Clear this site’s storage to reset it.');
 return data;
}
export function writeCartToStorage(key: string, items: CartItem[]) { localStorage.setItem(key, JSON.stringify(items)); }
