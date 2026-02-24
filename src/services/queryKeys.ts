export const queryKeys = {
  products: {
    all: ['products'],
    detail: (id?: string | number) => ['product', id],
    categories: ['categories'],
  },
  orders: {
    byUser: (userId?: string | number) => ['orders', userId],
  },
};
