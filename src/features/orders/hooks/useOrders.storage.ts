import type { Order } from '../types/order';

export const getOrdersStorageKey = (userId?: string): string => {
  return `orders_${userId || 'guest'}`;
};

export const readOrdersFromStorage = (userId?: string): Order[] => {
  const storageKey = getOrdersStorageKey(userId);
  const savedOrders = localStorage.getItem(storageKey);
  if (!savedOrders) return [];
 let data: unknown;
 try { data = JSON.parse(savedOrders); } catch { throw new Error('Saved orders are damaged. Clear this site’s storage to reset them.'); }
 if (!Array.isArray(data) || !data.every(order => order && typeof order.id === 'string' && Number.isFinite(order.total) && order.total >= 0 && typeof order.date === 'string' && Number.isFinite(Date.parse(order.date)) && Array.isArray(order.items) && order.items.every((item: Order['items'][number]) => item && typeof item.title === 'string' && Number.isFinite(item.price) && item.price >= 0 && Number.isSafeInteger(item.quantity) && item.quantity > 0))) throw new Error('Saved orders are invalid.');
 return data;
};

export const writeOrdersToStorage = (userId?: string, orders: Order[] = []) => {
  const storageKey = getOrdersStorageKey(userId);
  localStorage.setItem(storageKey, JSON.stringify(orders));
};
